/**
 * Node smoke tests for quote engine + validation (no DB required).
 * Run: npx tsx scripts/quote-flow-smoke.ts
 */
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { POST, pushLeadToCrm } from "../src/app/api/quote-submit/route";
import { fastLaneCopy } from "../src/lib/quote/concept-d";
import { getCategorySteps } from "../src/lib/quote/configs";
import {
  buildFastLaneAnswers,
  crmNotesForLead,
  FAST_LANE_CALL_LABEL,
  FAST_LANE_NOTE_LEAD,
  fastLaneLeadCategory,
  fastLaneLiveEnabled,
  fastLanePosts,
  renewalDocumentsPrivacyVisible,
  renewalUploadsEnabled,
  resolveFastLaneMode,
} from "../src/lib/quote/fastLane";
import {
  quoteNotificationSubject,
  quoteReplyTo,
} from "../src/lib/quote/notify";
import {
  answersForLead,
  firstUnansweredIndex,
  getVisibleSteps,
  seedAnswersFromParams,
} from "../src/lib/quote/engine";
import { resolveQuoteEntry, SPECIALIST_PRODUCT_HREFS } from "../src/lib/quote/entry";
import { quoteProgressLabel } from "../src/lib/quote/progress";
import {
  createSubmissionAttempt,
  postQuoteSubmission,
  QUOTE_HELP_PHONE_DISPLAY,
  submissionKeepsAnswers,
} from "../src/lib/quote/submit";
import { completeQuoteSubmission } from "../src/lib/quote/submitLead";
import {
  RENEWAL_CONSENT_BLOCK,
  RENEWAL_GENERIC_ERROR,
  RENEWAL_PARTIAL_MESSAGE,
  RENEWAL_UPLOAD_TIMEOUT_MS,
  renewalConfirmation,
  renewalConsentError,
  renewalFileSelectionError,
  uploadRenewalFiles,
} from "../src/lib/quote/renewalUpload";
import {
  handleRenewalUploadComplete,
  handleRenewalUploadUrl,
} from "../src/lib/quote/renewalUploadServer";
import type { QuoteAnswers, QuoteCategory, QuoteUrlParams } from "../src/lib/quote/types";
import type { NormalizedLead } from "../src/lib/quote/validate";
import {
  isHoneypotTriggered,
  readRequestId,
  validateLeadPayload,
} from "../src/lib/quote/validate";
import { assertMigrationTarget } from "./quote-request-id-migration";

function testBusinessPrefill() {
  const steps = getCategorySteps("business");
  const params = {
    type: "business",
    businessType: "restaurant",
    size: "2-5",
  };
  const seeded = seedAnswersFromParams(steps, params);
  assert.equal(seeded.businessType, "restaurant");
  assert.equal(seeded.size, "2-5");
  const visible = getVisibleSteps(steps, seeded, params);
  const ids = visible.map((s) => s.id);
  assert.ok(!ids.includes("businessType"), "businessType step should skip");
  assert.ok(!ids.includes("size"), "size step should skip");
  assert.equal(ids[0], "yearsOperating");
  const start = firstUnansweredIndex(visible, seeded);
  assert.equal(visible[start].id, "yearsOperating");
  console.log("✓ business prefill skips to yearsOperating");
}

function testAutoMotorcycleSkip() {
  const steps = getCategorySteps("auto");
  const params = {
    type: "vehicle",
    vehicleType: "motorcycle",
  };
  const seeded = seedAnswersFromParams(steps, params);
  assert.equal(seeded.vehicleType, "motorcycle");
  const visible = getVisibleSteps(steps, seeded, params);
  const ids = visible.map((s) => s.id);
  assert.ok(!ids.includes("vehicleBodyType"));
  assert.ok(!ids.includes("vehicleCount"));
  assert.equal(ids[0], "currentlyInsured");
  console.log("✓ motorcycle skips body type + count → currentlyInsured");
}

function testHomeOccupancySkip() {
  const steps = getCategorySteps("home");
  const params = { type: "home", homeType: "tenant" };
  const seeded = seedAnswersFromParams(steps, params);
  const visible = getVisibleSteps(steps, seeded, params);
  const ids = visible.map((s) => s.id);
  assert.ok(!ids.includes("homeType"));
  assert.ok(!ids.includes("occupancy"));
  assert.equal(ids[0], "currentlyInsured");
  console.log("✓ tenant skips homeType + occupancy");
}

function testValidationAndHoneypot() {
  assert.equal(isHoneypotTriggered(""), false);
  assert.equal(isHoneypotTriggered("http://spam"), true);

  const bad = validateLeadPayload({
    category: "auto",
    name: "A",
    phone: "123",
    email: "nope",
    preferredContactMethod: "carrier-pigeon",
    answers: {},
  });
  assert.equal(bad.ok, false);
  if (!bad.ok) {
    assert.ok(bad.fieldErrors.name);
    assert.ok(bad.fieldErrors.phone);
    assert.ok(bad.fieldErrors.email);
    assert.ok(bad.fieldErrors.preferredContactMethod);
  }

  const good = validateLeadPayload({
    category: "home",
    name: "Jane Broker",
    phone: "226-782-6000",
    email: "jane@example.com",
    preferredContactMethod: "phone",
    answers: { homeType: "condo", currentlyInsured: "switching" },
  });
  assert.equal(good.ok, true);
  console.log("✓ validation + honeypot helpers");
}

function paramsFrom(query: string): QuoteUrlParams & { product?: string | null } {
  const sp = new URLSearchParams(query);
  return {
    type: sp.get("type"),
    product: sp.get("product"),
    businessType: sp.get("businessType"),
    vehicleType: sp.get("vehicleType"),
    homeType: sp.get("homeType"),
    size: sp.get("size"),
    vehicleBodyType: sp.get("vehicleBodyType"),
  };
}

function fillLine(category: QuoteCategory, query: string): QuoteAnswers {
  const steps = getCategorySteps(category);
  const params = paramsFrom(query);
  const answers: QuoteAnswers = { ...seedAnswersFromParams(steps, params) };
  for (let guard = 0; guard < 40; guard += 1) {
    const visible = getVisibleSteps(steps, answers, params);
    const next = visible.find(
      (step) => step.mandatory && !(answers[step.id]?.trim()),
    );
    if (!next) return answersForLead(steps, answers, params);
    if (next.type === "select") {
      answers[next.id] = next.options?.[0]?.id ?? "";
    } else if (next.id === "name") {
      answers.name = "Test User";
    } else if (next.id === "phone") {
      answers.phone = "519-555-0100";
    } else if (next.id === "email") {
      answers.email = "test@example.com";
    } else {
      answers[next.id] = "Note";
    }
  }
  throw new Error(`Could not complete ${category}`);
}

async function testHappyPaths() {
  const lines: { category: QuoteCategory; query: string }[] = [
    { category: "auto", query: "type=vehicle" },
    { category: "home", query: "type=home" },
    { category: "business", query: "type=business" },
    { category: "commercialAuto", query: "type=commercial-vehicles" },
    { category: "farm", query: "type=farm" },
  ];
  for (const line of lines) {
    const answers = fillLine(line.category, line.query);
    assert.equal(answers.name, "Test User");
    assert.equal(answers.email, "test@example.com");
    const calls: { url: string; body: Record<string, unknown> }[] = [];
    const fetchImpl: typeof fetch = async (input, init) => {
      calls.push({
        url: String(input),
        body: JSON.parse(String(init?.body)) as Record<string, unknown>,
      });
      return new Response(JSON.stringify({ ok: true, id: "synthetic" }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };
    const result = await postQuoteSubmission(
      {
        category: line.category,
        answers,
        honeypot: "",
        requestId: `attempt-${line.category}`,
      },
      { fetchImpl },
    );
    assert.equal(result.ok, true, line.category);
    assert.equal(calls.length, 1);
    assert.equal(calls[0].url, "/api/quote-submit");
    assert.equal(calls[0].body.requestId, `attempt-${line.category}`);
    assert.equal(calls[0].body.email, "test@example.com");
    const validated = validateLeadPayload(calls[0].body);
    assert.equal(validated.ok, true);
    console.log(`✓ ${line.category} happy path posts once to the mocked API`);
  }
}

function testStaleFollowUpDropped() {
  const steps = getCategorySteps("home");
  const params = { type: "home", homeType: null };
  const answers: QuoteAnswers = {
    homeType: "tenant",
    occupancy: "primary",
    currentlyInsured: "new",
  };
  const lead = answersForLead(steps, answers, params);
  assert.equal(lead.occupancy, undefined);
  assert.equal(lead.homeType, "tenant");
  assert.equal(answers.occupancy, "primary");
  console.log("✓ tenant lead omits the occupancy follow-up");
}

function testProgressCounter() {
  const shown = (current: number, total: number) => {
    const label = quoteProgressLabel(current, total);
    assert.ok(label.step <= label.total, `${label.step} of ${label.total}`);
    assert.ok(label.step >= 1);
    return label;
  };
  assert.deepEqual(shown(0, 6), { step: 1, total: 6 });
  let index = 4;
  index = Math.max(0, index - 1);
  assert.deepEqual(shown(index, 6), { step: 4, total: 6 });
  const visible = 4;
  let stepIndex = 5;
  assert.equal(shown(stepIndex, visible).step, 4);
  if (stepIndex > visible - 1) stepIndex = Math.max(visible - 1, 0);
  assert.deepEqual(shown(stepIndex, visible), { step: 4, total: 4 });
  console.log("✓ progress counter stays within the total");
}

function testDoubleSubmitOneRequest() {
  const ids = ["attempt-1", "attempt-2"];
  const attempt = createSubmissionAttempt(() => ids.shift() ?? "extra");
  const first = attempt.begin();
  const second = attempt.begin();
  assert.equal(first, "attempt-1");
  assert.equal(second, null);
  attempt.end(false);
  assert.equal(attempt.begin(), "attempt-1");
  attempt.end(false);
  attempt.noteEdit();
  assert.equal(attempt.begin(), "attempt-2");
  console.log("✓ one request id per attempt; a retry reuses it");
}

async function testFailuresKeepAnswers() {
  const answers = fillLine("auto", "type=vehicle");
  const before = JSON.stringify(answers);

  async function once(
    status: number,
    body: unknown,
    fetchImpl?: typeof fetch,
  ) {
    const impl: typeof fetch =
      fetchImpl ??
      (async () =>
        new Response(JSON.stringify(body), {
          status,
          headers: { "Content-Type": "application/json" },
        }));
    return postQuoteSubmission(
      {
        category: "auto",
        answers,
        honeypot: "",
        requestId: "attempt-fail",
      },
      { fetchImpl: impl, timeoutMs: 30 },
    );
  }

  const invalid = await once(400, {
    ok: false,
    error: "Error: stack at secret@example.com",
    fieldErrors: { email: "Enter a valid email address." },
  });
  assert.equal(invalid.ok, false);
  if (!invalid.ok) {
    assert.match(invalid.error, /try again/i);
    assert.ok(invalid.error.includes(QUOTE_HELP_PHONE_DISPLAY));
    assert.equal(invalid.error.includes("stack"), false);
    assert.equal(invalid.fieldErrors?.email, "Enter a valid email address.");
  }

  const missing = await once(0, null, async () => {
    throw new TypeError("network down");
  });
  assert.equal(missing.ok, false);
  if (!missing.ok) assert.ok(missing.error.includes(QUOTE_HELP_PHONE_DISPLAY));

  const server = await once(500, { ok: false, error: "relation quote_leads does not exist" });
  assert.equal(server.ok, false);
  if (!server.ok) {
    assert.equal(server.error.includes("quote_leads"), false);
    assert.equal(submissionKeepsAnswers(server), true);
  }

  const limited = await once(429, { ok: false, error: "ip 203.0.113.8 exceeded" });
  assert.equal(limited.ok, false);
  if (!limited.ok) assert.equal(limited.error.includes("203.0.113.8"), false);

  const timedOut = await once(0, null, (_input, init) => {
    return new Promise((_resolve, reject) => {
      init?.signal?.addEventListener("abort", () => {
        const err = new Error("aborted");
        err.name = "AbortError";
        reject(err);
      });
    });
  });
  assert.equal(timedOut.ok, false);
  if (!timedOut.ok) assert.match(timedOut.error, /try again/i);

  const unconfirmed = await once(200, { ok: false });
  assert.equal(unconfirmed.ok, false);
  assert.equal(JSON.stringify(answers), before);
  console.log("✓ failed submits keep answers and hide technical details");
}

function testDeepLinks() {
  const cases: {
    query: string;
    category: QuoteCategory;
    first: string;
    absent?: string[];
    seeded?: Record<string, string>;
  }[] = [
    { query: "type=vehicle", category: "auto", first: "vehicleBodyType" },
    { query: "type=home", category: "home", first: "homeType" },
    { query: "type=business", category: "business", first: "businessType" },
    { query: "type=commercial-vehicles", category: "commercialAuto", first: "fleetSize" },
    { query: "type=farm", category: "farm", first: "currentlyInsured" },
    {
      query: "type=vehicle&vehicleType=motorcycle",
      category: "auto",
      first: "currentlyInsured",
      absent: ["vehicleBodyType", "vehicleCount"],
      seeded: { vehicleType: "motorcycle" },
    },
    {
      query: "type=vehicle&vehicleType=boat",
      category: "auto",
      first: "currentlyInsured",
      absent: ["vehicleBodyType", "vehicleCount"],
    },
    {
      query: "type=home&homeType=condo",
      category: "home",
      first: "currentlyInsured",
      absent: ["homeType"],
      seeded: { homeType: "condo" },
    },
    {
      query: "type=home&homeType=tenant",
      category: "home",
      first: "currentlyInsured",
      absent: ["homeType", "occupancy"],
      seeded: { homeType: "tenant" },
    },
    {
      query: "type=home&homeType=landlord",
      category: "home",
      first: "currentlyInsured",
      absent: ["homeType", "occupancy"],
    },
    {
      query: "type=home&homeType=home",
      category: "home",
      first: "currentlyInsured",
      absent: ["homeType"],
    },
    {
      query: "type=business&businessType=restaurant&size=2-5",
      category: "business",
      first: "yearsOperating",
      absent: ["businessType", "size"],
      seeded: { businessType: "restaurant", size: "2-5" },
    },
    {
      query: "type=business&businessType=contractor",
      category: "business",
      first: "size",
      absent: ["businessType"],
    },
    {
      query: "type=business&businessType=professional&size=just-me",
      category: "business",
      first: "yearsOperating",
    },
    {
      query: "type=vehicle&vehicleBodyType=suv",
      category: "auto",
      first: "vehicleCount",
      seeded: { vehicleBodyType: "suv" },
    },
  ];

  for (const item of cases) {
    const input = paramsFrom(item.query);
    const entry = resolveQuoteEntry(input);
    assert.equal(entry.kind, "flow", item.query);
    if (entry.kind !== "flow") continue;
    assert.equal(entry.category, item.category);
    const steps = getCategorySteps(item.category);
    const seeded = seedAnswersFromParams(steps, entry.urlParams);
    const visible = getVisibleSteps(steps, seeded, entry.urlParams);
    const start = firstUnansweredIndex(visible, seeded);
    assert.equal(visible[start]?.id, item.first, item.query);
    for (const id of item.absent ?? []) {
      assert.equal(visible.some((step) => step.id === id), false, id);
    }
    for (const [key, value] of Object.entries(item.seeded ?? {})) {
      assert.equal(seeded[key], value);
    }
  }

  for (const [product, href] of Object.entries(SPECIALIST_PRODUCT_HREFS)) {
    const entry = resolveQuoteEntry({ product, type: null });
    assert.equal(entry.kind, "specialist");
    if (entry.kind === "specialist") assert.equal(entry.href, href);
    const withType = resolveQuoteEntry({ product, type: "home" });
    assert.equal(withType.kind, "flow");
  }
  console.log("✓ deep links open the right line or specialist page");
}

function testProductPageQuoteLinks() {
  const root = path.join(import.meta.dirname, "..", "src");
  const found: { file: string; href: string }[] = [];
  const walk = (dir: string) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(full);
        continue;
      }
      if (!/\.(ts|tsx)$/.test(entry.name)) continue;
      const text = fs.readFileSync(full, "utf8");
      const re = /["'`](\/get-a-quote\/?(?:\?[^"'`]*)?)["'`]/g;
      let match: RegExpExecArray | null;
      while ((match = re.exec(text))) {
        if (match[1].includes("${")) continue;
        found.push({
          file: path.relative(root, full),
          href: match[1],
        });
      }
    }
  };
  walk(root);
  assert.ok(found.length > 0);
  const broken: string[] = [];
  for (const item of found) {
    const href = item.href.replace(/\/$/, "");
    if (href === "/get-a-quote") continue;
    const query = href.split("?")[1] ?? "";
    const entry = resolveQuoteEntry(paramsFrom(query));
    if (entry.kind !== "flow") {
      broken.push(`${item.file} ${item.href}`);
      continue;
    }
    const steps = getCategorySteps(entry.category);
    const seeded = seedAnswersFromParams(steps, entry.urlParams);
    const visible = getVisibleSteps(steps, seeded, entry.urlParams);
    if (!visible[firstUnansweredIndex(visible, seeded)]) {
      broken.push(`${item.file} ${item.href} has no step`);
    }
  }
  assert.deepEqual(broken, []);
  const lifeFile = fs.readFileSync(
    path.join(root, "data/pilot-life-inline.ts"),
    "utf8",
  );
  assert.equal(lifeFile.includes("/get-a-quote/"), false);
  assert.equal(lifeFile.includes("SPECIALIST_PRODUCT_HREFS"), true);
  console.log(`✓ ${found.length} /get-a-quote/ links resolve; specialist pages stay off the form`);
}

function testRequestIdIdempotency() {
  assert.equal(readRequestId({}), null);
  assert.equal(readRequestId({ requestId: "not-a-uuid" }), null);
  const requestA = "11111111-1111-4111-8111-111111111111";
  const requestB = "22222222-2222-4222-8222-222222222222";
  assert.equal(readRequestId({ requestId: requestA }), requestA);

  const rows: {
    id: string;
    requestId: string | null;
    emailSent: boolean;
    phone: string;
    email: string | null;
  }[] = [];
  let notifications = 0;
  let crmPushes = 0;
  const lead = {
    category: "auto" as const,
    answers: {
      name: "Test User",
      phone: "519-555-0100",
      email: "test@example.com",
      preferredContactMethod: "phone",
    },
    name: "Test User",
    phone: "519-555-0100",
    email: "test@example.com",
    preferredContactMethod: "phone",
  };
  const store = {
    async findByRequestId(requestId: string) {
      const row = rows.find((item) => item.requestId === requestId);
      return row
        ? { id: row.id, duplicate: true, emailSent: row.emailSent }
        : null;
    },
    async save(data: NormalizedLead & { requestId: string | null }) {
      if (data.requestId) {
        const row = rows.find((item) => item.requestId === data.requestId);
        if (row) return { id: row.id, duplicate: true, emailSent: row.emailSent };
      }
      const id = `row-${rows.length + 1}`;
      rows.push({
        id,
        requestId: data.requestId,
        emailSent: false,
        phone: data.phone,
        email: data.email,
      });
      return { id, duplicate: false, emailSent: false };
    },
    async markEmailSent(id: string) {
      const row = rows.find((item) => item.id === id);
      if (row) row.emailSent = true;
    },
    async rateLimit() {
      return { allowed: true as const };
    },
  };
  const delivery = {
    async notify() {
      notifications += 1;
      return true;
    },
    async pushCrm() {
      crmPushes += 1;
    },
  };

  return (async () => {
    const first = await completeQuoteSubmission(
      { lead, requestId: requestA, ip: "203.0.113.8" },
      store,
      delivery,
    );
    const repeat = await completeQuoteSubmission(
      { lead, requestId: requestA, ip: "203.0.113.8" },
      store,
      delivery,
    );
    assert.equal(first.body.ok, true);
    assert.equal(repeat.body.ok, true);
    if (first.body.ok && repeat.body.ok) assert.equal(repeat.body.id, first.body.id);
    assert.equal(rows.length, 1);
    assert.equal(notifications, 1);
    assert.equal(crmPushes, 1);

    const second = await completeQuoteSubmission(
      { lead, requestId: requestB, ip: "203.0.113.8" },
      store,
      delivery,
    );
    assert.equal(second.body.ok, true);
    if (first.body.ok && second.body.ok) assert.notEqual(second.body.id, first.body.id);
    assert.equal(rows.length, 2);
    assert.equal(notifications, 2);
    assert.equal(crmPushes, 2);

    await completeQuoteSubmission(
      { lead, requestId: null, ip: "203.0.113.8" },
      store,
      delivery,
    );
    await completeQuoteSubmission(
      { lead, requestId: null, ip: "203.0.113.8" },
      store,
      delivery,
    );
    assert.equal(rows.length, 4);
    assert.equal(rows.filter((row) => row.requestId === null).length, 2);
    assert.equal(notifications, 4);
    assert.equal(crmPushes, 4);
    assert.throws(() =>
      assertMigrationTarget(
        "postgresql://user:secret@ep-example.old-forest-05095473.neon.tech/neondb",
      ),
    );
    console.log("✓ same request id notifies once; a new id and a missing id each save a lead");
  })();
}

function undefinedColumn(): Error {
  const err = new Error("column request_id does not exist");
  return Object.assign(err, { code: "42703" });
}

function testMissingRequestIdColumnStillSavesOnce() {
  const requestId = "33333333-3333-4333-8333-333333333333";
  const lead = {
    category: "auto" as const,
    answers: {
      name: "Test User",
      phone: "519-555-0100",
      email: "test@example.com",
      preferredContactMethod: "phone",
    },
    name: "Test User",
    phone: "519-555-0100",
    email: "test@example.com",
    preferredContactMethod: "phone",
  };

  async function run(options: {
    findFails: boolean;
    insertFails: boolean;
  }) {
    const rows: { id: string; requestId: string | null }[] = [];
    let notifications = 0;
    let crmPushes = 0;
    const warnings: unknown[][] = [];
    const store = {
      async findByRequestId() {
        if (options.findFails) throw undefinedColumn();
        return null;
      },
      async save(data: NormalizedLead & { requestId: string | null }) {
        if (options.insertFails && data.requestId) throw undefinedColumn();
        const id = `row-${rows.length + 1}`;
        rows.push({ id, requestId: data.requestId });
        return { id, duplicate: false, emailSent: false };
      },
      async markEmailSent() {},
      async rateLimit() {
        return { allowed: true as const };
      },
    };
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      warnings.push(args);
    };
    try {
      const result = await completeQuoteSubmission(
        { lead, requestId, ip: "203.0.113.9" },
        store,
        {
          async notify() {
            notifications += 1;
            return true;
          },
          async pushCrm() {
            crmPushes += 1;
          },
        },
      );
      return { result, rows, notifications, crmPushes, warnings };
    } finally {
      console.warn = originalWarn;
    }
  }

  return (async () => {
    const lookup = await run({ findFails: true, insertFails: false });
    assert.equal(lookup.result.status, 200);
    assert.equal(lookup.result.body.ok, true);
    assert.equal(lookup.rows.length, 1);
    assert.equal(lookup.rows[0]?.requestId, null);
    assert.equal(lookup.notifications, 1);
    assert.equal(lookup.crmPushes, 1);
    assert.equal(lookup.warnings.length, 1);
    assert.equal(
      lookup.warnings[0]?.join(" "),
      "[quote-submit] request_id column is missing (42703). Saving this lead with the legacy insert.",
    );

    const insert = await run({ findFails: false, insertFails: true });
    assert.equal(insert.result.status, 200);
    assert.equal(insert.rows.length, 1);
    assert.equal(insert.rows[0]?.requestId, null);
    assert.equal(insert.notifications, 1);
    assert.equal(insert.crmPushes, 1);
    assert.equal(insert.warnings.length, 1);

    const other = new Error("other database failure");
    Object.assign(other, { code: "40001" });
    await assert.rejects(
      completeQuoteSubmission(
        { lead, requestId, ip: "203.0.113.9" },
        {
          async findByRequestId() {
            throw other;
          },
          async save() {
            throw new Error("save should not run");
          },
          async markEmailSent() {},
          async rateLimit() {
            return { allowed: true as const };
          },
        },
        {
          async notify() {
            return true;
          },
          async pushCrm() {},
        },
      ),
    );
    await assert.rejects(
      completeQuoteSubmission(
        { lead, requestId, ip: "203.0.113.9" },
        {
          async findByRequestId() {
            return null;
          },
          async save(data) {
            if (data.requestId) {
              throw Object.assign(new Error("deadlock detected"), { code: "40P01" });
            }
            throw new Error("legacy save should not run");
          },
          async markEmailSent() {},
          async rateLimit() {
            return { allowed: true as const };
          },
        },
        {
          async notify() {
            return true;
          },
          async pushCrm() {},
        },
      ),
    );
    console.log("✓ a missing request_id column still saves, emails, and pushes the lead once");
  })();
}

function notNullViolation(): Error {
  const err = new Error("null value in column \"email\" of relation \"quote_leads\" violates not-null constraint");
  return Object.assign(err, { code: "23502" });
}

function testFastLaneCallback() {
  const fastLaneSource = fs.readFileSync(
    path.join(process.cwd(), "src/components/quote/concept-d/FastLane.tsx"),
    "utf8",
  );
  assert.ok(fastLaneSource.includes("uploadsEnabled ? ("));
  assert.ok(fastLaneSource.includes("RENEWAL_UPLOAD_HEADING"));
  assert.equal(fastLaneSource.includes("capture="), false);
  assert.equal(fastLaneSource.includes("QUOTE_PREVIEW_MODE"), false);
  assert.equal(fastLaneSource.includes(FAST_LANE_CALL_LABEL), false);
  assert.ok(fastLaneSource.includes("FAST_LANE_CALL_LABEL"));
  const requestButton = fastLaneSource.indexOf("Request my insurance review");
  const markets = fastLaneSource.indexOf("Markets we work with");
  assert.ok(requestButton > 0 && markets > requestButton);

  assert.equal(
    resolveFastLaneMode({ vercelEnv: "production", fastLaneLive: "true" }),
    "live",
  );
  assert.equal(fastLanePosts("live"), true);
  assert.equal(fastLaneCopy("live").confirmBadge, null);

  assert.equal(
    resolveFastLaneMode({ vercelEnv: "production", fastLaneLive: undefined }),
    "unavailable",
  );
  assert.equal(
    resolveFastLaneMode({ vercelEnv: "production", fastLaneLive: "TRUE" }),
    "unavailable",
  );
  assert.equal(fastLanePosts("unavailable"), false);
  assert.equal(fastLaneCopy("unavailable").confirmBadge, null);
  assert.equal(
    FAST_LANE_CALL_LABEL,
    "Please call us at 226-782-6000 for a review",
  );

  assert.equal(
    resolveFastLaneMode({ vercelEnv: "preview", fastLaneLive: "true" }),
    "preview",
  );
  assert.equal(
    resolveFastLaneMode({ vercelEnv: "preview", fastLaneLive: undefined }),
    "preview",
  );
  assert.equal(
    resolveFastLaneMode({ vercelEnv: "development", fastLaneLive: "true" }),
    "preview",
  );
  assert.equal(
    resolveFastLaneMode({ vercelEnv: undefined, fastLaneLive: "true" }),
    "preview",
  );
  assert.equal(fastLanePosts("preview"), false);
  assert.equal(fastLaneCopy("preview").confirmBadge, "Preview — not submitted");

  const guided = validateLeadPayload({
    category: "auto",
    name: "Test User",
    phone: "519-555-0100",
    preferredContactMethod: "email",
    answers: { entry: "fast-lane" },
  });
  assert.equal(guided.ok, false);
  if (!guided.ok) assert.ok(guided.fieldErrors.email);

  const reviewWithoutFlag = validateLeadPayload({
    category: "review",
    name: "Test User",
    phone: "519-555-0100",
    email: "test@example.com",
    preferredContactMethod: "email",
    answers: {},
  });
  assert.equal(reviewWithoutFlag.ok, false);

  const phoneOnly = validateLeadPayload({
    entry: "fast-lane",
    category: "review",
    name: "Test User",
    phone: "519-555-0100",
    preferredContactMethod: "phone",
    answers: buildFastLaneAnswers({
      name: "Test User",
      phone: "519-555-0100",
      email: "not-used@example.com",
      preference: "phone",
      lineLabel: "Not sure",
      renewalTimeframe: "Not sure",
    }),
  });
  assert.equal(phoneOnly.ok, true);
  if (phoneOnly.ok) {
    assert.equal(phoneOnly.data.email, null);
    assert.equal(phoneOnly.data.answers.entry, "fast-lane");
    assert.equal(phoneOnly.data.answers.email, undefined);
    assert.equal(phoneOnly.data.category, "review");
  }

  const emailChoice = validateLeadPayload({
    entry: "fast-lane",
    category: "auto",
    name: "Jane Smith",
    phone: "519-555-0100",
    preferredContactMethod: "email",
    answers: buildFastLaneAnswers({
      name: "Jane Smith",
      phone: "519-555-0100",
      email: "",
      preference: "email",
      lineLabel: "Auto",
      renewalTimeframe: "Within 30 days",
    }),
  });
  assert.equal(emailChoice.ok, false);
  if (!emailChoice.ok) assert.ok(emailChoice.fieldErrors.email);

  const badOptionalEmail = validateLeadPayload({
    entry: "fast-lane",
    category: "review",
    name: "Test User",
    phone: "519-555-0100",
    email: "not-an-email",
    preferredContactMethod: "phone",
    answers: { line: "Not sure", renewalTimeframe: "Not sure" },
  });
  assert.equal(badOptionalEmail.ok, false);

  assert.equal(fastLaneLeadCategory("unsure"), "review");
  assert.equal(fastLaneLeadCategory("multiple"), "review");
  assert.equal(fastLaneLeadCategory("commercialAuto"), "commercialAuto");

  const reviewLead = {
    category: "review" as const,
    answers: buildFastLaneAnswers({
      name: "Jane Smith",
      phone: "519-555-0100",
      email: "",
      preference: "phone",
      lineLabel: "Multiple policies",
      renewalTimeframe: "Not sure",
    }),
    name: "Jane Smith",
    phone: "519-555-0100",
    email: null,
    preferredContactMethod: "phone",
  };
  assert.equal(
    quoteNotificationSubject(reviewLead),
    "New Fast Lane callback request — Jane Smith",
  );
  assert.equal(quoteReplyTo(reviewLead), undefined);
  const autoLead = {
    ...reviewLead,
    category: "auto" as const,
    email: "jane@example.com",
    answers: {
      ...reviewLead.answers,
      line: "Auto",
      email: "jane@example.com",
    },
  };
  assert.equal(
    quoteNotificationSubject(autoLead),
    "New Fast Lane callback request — Jane Smith — Auto",
  );
  assert.equal(quoteReplyTo(autoLead), "jane@example.com");
  const guidedLead = {
    category: "home" as const,
    answers: {
      name: "Test User",
      phone: "519-555-0100",
      email: "test@example.com",
      preferredContactMethod: "email",
    },
    name: "Test User",
    phone: "519-555-0100",
    email: "test@example.com",
    preferredContactMethod: "email",
  };
  assert.equal(
    quoteNotificationSubject(guidedLead),
    "New Home quote request — Test User",
  );

  const note = crmNotesForLead(reviewLead);
  assert.equal(note.startsWith(FAST_LANE_NOTE_LEAD), true);
  assert.equal(note.startsWith("{"), false);
  assert.equal(note.includes("Multiple policies"), true);
  assert.equal(note.includes("Not sure"), true);
  assert.equal(note.includes("Phone"), true);
  assert.equal(crmNotesForLead(guidedLead).startsWith("{"), true);

  console.log("✓ Fast Lane callback rules stay off the guided quote");

  return (async () => {
    const savedEmails: Array<string | null> = [];
    let notifications = 0;
    let crmPushes = 0;
    const warnings: string[] = [];
    const originalWarn = console.warn;
    console.warn = (...args: unknown[]) => {
      warnings.push(args.map(String).join(" "));
    };
    try {
      const result = await completeQuoteSubmission(
        {
          lead: reviewLead,
          requestId: "44444444-4444-4444-8444-444444444444",
          ip: "203.0.113.10",
        },
        {
          async findByRequestId() {
            return null;
          },
          async save(data) {
            if (data.email === null) throw notNullViolation();
            savedEmails.push(data.email);
            return { id: "row-blank", duplicate: false, emailSent: false };
          },
          async markEmailSent() {},
          async rateLimit() {
            return { allowed: true as const };
          },
        },
        {
          async notify() {
            notifications += 1;
            return true;
          },
          async pushCrm() {
            crmPushes += 1;
          },
        },
      );
      assert.equal(result.status, 200);
      assert.equal(result.body.ok, true);
      assert.deepEqual(savedEmails, [""]);
      assert.equal(notifications, 1);
      assert.equal(crmPushes, 1);
      assert.equal(warnings.length, 1);
      assert.equal(
        warnings[0],
        "[quote-submit] quote_leads.email is still NOT NULL (23502). Saving this lead with a blank email.",
      );
      assert.equal(warnings[0]?.includes("Jane Smith"), false);
      assert.equal(warnings[0]?.includes("519"), false);
      assert.equal(warnings[0]?.includes("@"), false);

      await assert.rejects(
        completeQuoteSubmission(
          {
            lead: guidedLead,
            requestId: "55555555-5555-4555-8555-555555555555",
            ip: "203.0.113.11",
          },
          {
            async findByRequestId() {
              return null;
            },
            async save() {
              throw notNullViolation();
            },
            async markEmailSent() {},
            async rateLimit() {
              return { allowed: true as const };
            },
          },
          {
            async notify() {
              return true;
            },
            async pushCrm() {},
          },
        ),
      );

      const previousVercel = process.env.VERCEL_ENV;
      const previousFlag = process.env.QUOTE_FAST_LANE_LIVE;
      async function postFastLane() {
        return POST(
          new Request("http://localhost/api/quote-submit", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              entry: "fast-lane",
              category: "review",
              name: "Test User",
              phone: "519-555-0100",
              preferredContactMethod: "phone",
              answers: reviewLead.answers,
            }),
          }),
        );
      }
      async function expectRefused(vercelEnv: string | undefined, flag: string | undefined) {
        if (vercelEnv === undefined) delete process.env.VERCEL_ENV;
        else process.env.VERCEL_ENV = vercelEnv;
        if (flag === undefined) delete process.env.QUOTE_FAST_LANE_LIVE;
        else process.env.QUOTE_FAST_LANE_LIVE = flag;
        const refused = await postFastLane();
        assert.equal(refused.status, 503);
        const refusedBody = (await refused.json()) as { ok?: boolean };
        assert.equal(refusedBody.ok, false);
        assert.equal(fastLaneLiveEnabled(), false);
      }
      try {
        process.env.VERCEL_ENV = "production";
        process.env.QUOTE_FAST_LANE_LIVE = "true";
        assert.equal(fastLaneLiveEnabled(), true);
        assert.equal(resolveFastLaneMode(), "live");

        await expectRefused("production", undefined);
        await expectRefused("preview", "true");
        await expectRefused("preview", undefined);
        assert.equal(
          warnings.filter((line) =>
            line.includes("not accepting live callbacks"),
          ).length,
          3,
        );
        assert.equal(
          warnings.some((line) => line.includes("Test User") || line.includes("519")),
          false,
        );
      } finally {
        if (previousVercel === undefined) delete process.env.VERCEL_ENV;
        else process.env.VERCEL_ENV = previousVercel;
        if (previousFlag === undefined) delete process.env.QUOTE_FAST_LANE_LIVE;
        else process.env.QUOTE_FAST_LANE_LIVE = previousFlag;
      }
    } finally {
      console.warn = originalWarn;
    }
    console.log("✓ a phone-only Fast Lane saves once, and only production with the flag is live");
  })();
}

async function testCrmSecretHeader() {
  const lead: NormalizedLead = {
    category: "auto",
    answers: {
      name: "Test User",
      phone: "519-555-0100",
      email: "test@example.com",
      preferredContactMethod: "email",
    },
    name: "Test User",
    phone: "519-555-0100",
    email: "test@example.com",
    preferredContactMethod: "email",
  };
  const validId = "44444444-4444-4444-8444-444444444444";
  const originalFetch = globalThis.fetch;
  const originalWarn = console.warn;
  const previousAnon = process.env.SUPABASE_ANON_KEY;
  const previousSecret = process.env.WEBSITE_LEAD_SECRET;
  const calls: Array<{
    url: string;
    headers: Record<string, string>;
    body: Record<string, unknown>;
  }> = [];
  const warnings: string[] = [];

  globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
    const headers = new Headers(init?.headers);
    const recorded: Record<string, string> = {};
    headers.forEach((value, key) => {
      recorded[key] = value;
    });
    calls.push({
      url: String(input),
      headers: recorded,
      body: JSON.parse(String(init?.body)) as Record<string, unknown>,
    });
    return new Response("{}", { status: 200 });
  }) as typeof fetch;
  console.warn = (...args: unknown[]) => {
    warnings.push(args.map(String).join(" "));
  };

  try {
    process.env.SUPABASE_ANON_KEY = "test-anon-key";
    process.env.WEBSITE_LEAD_SECRET = "test-website-secret";
    await pushLeadToCrm(lead, "lead-1", validId);
    assert.equal(calls.length, 1);
    assert.equal(
      calls[0].url,
      "https://ecoravqvdqtzzdmukweh.supabase.co/functions/v1/website-lead",
    );
    assert.equal(calls[0].headers["x-website-secret"], "test-website-secret");
    assert.equal(calls[0].headers.authorization, "Bearer test-anon-key");
    assert.equal(calls[0].body.request_id, validId);
    assert.equal(calls[0].body.name, "Test User");
    assert.equal(calls[0].body.email, "test@example.com");
    assert.equal(calls[0].body.phone, "519-555-0100");
    assert.equal(calls[0].body.lead_type, "auto");
    assert.equal(calls[0].body.source, "Website");
    assert.equal(typeof calls[0].body.notes, "string");
    assert.equal(warnings.length, 0);

    calls.length = 0;
    delete process.env.WEBSITE_LEAD_SECRET;
    await pushLeadToCrm(lead, "lead-2", validId);
    assert.equal(calls.length, 1);
    assert.equal(Object.hasOwn(calls[0].headers, "x-website-secret"), false);
    assert.equal(calls[0].body.request_id, validId);
    assert.equal(warnings.length, 1);
    assert.match(warnings[0], /WEBSITE_LEAD_SECRET is not set/);
    assert.equal(warnings[0].includes("test-website-secret"), false);
    assert.equal(warnings[0].includes("test-anon-key"), false);

    calls.length = 0;
    warnings.length = 0;
    process.env.WEBSITE_LEAD_SECRET = "";
    await pushLeadToCrm(lead, "lead-3", validId);
    assert.equal(Object.hasOwn(calls[0].headers, "x-website-secret"), false);
    assert.equal(warnings.length, 1);

    process.env.WEBSITE_LEAD_SECRET = "test-website-secret";
    calls.length = 0;
    warnings.length = 0;
    await pushLeadToCrm(lead, "lead-4", "not-a-uuid");
    await pushLeadToCrm(lead, "lead-5", null);
    await pushLeadToCrm(lead, "lead-6", validId);
    assert.equal(Object.hasOwn(calls[0].body, "request_id"), false);
    assert.equal(Object.hasOwn(calls[1].body, "request_id"), false);
    assert.equal(calls[2].body.request_id, validId);
    assert.equal(warnings.length, 0);
  } finally {
    globalThis.fetch = originalFetch;
    console.warn = originalWarn;
    if (previousAnon === undefined) delete process.env.SUPABASE_ANON_KEY;
    else process.env.SUPABASE_ANON_KEY = previousAnon;
    if (previousSecret === undefined) delete process.env.WEBSITE_LEAD_SECRET;
    else process.env.WEBSITE_LEAD_SECRET = previousSecret;
  }

  console.log("✓ CRM push sends the website secret and a UUID request id");
}

async function testRenewalUploads() {
  const requestId = "44444444-4444-4444-8444-444444444444";
  const fileId = "aaaaaaaa-bbbb-4ccc-8ddd-eeeeeeeeeeee";
  const pdf = { name: "policy.pdf", size: 1200, type: "application/pdf" };
  const now = Date.now();

  assert.equal(RENEWAL_UPLOAD_TIMEOUT_MS, 20_000);
  assert.equal(
    renewalUploadsEnabled({
      vercelEnv: "preview",
      fastLaneLive: "true",
      uploadEnabled: "true",
    }),
    false,
  );
  assert.equal(
    renewalUploadsEnabled({ vercelEnv: "production", uploadEnabled: "true" }),
    false,
  );
  assert.equal(
    renewalUploadsEnabled({
      vercelEnv: "production",
      fastLaneLive: "true",
      uploadEnabled: "false",
    }),
    false,
  );
  assert.equal(
    renewalUploadsEnabled({ vercelEnv: "production", fastLaneLive: "true" }),
    false,
  );
  assert.equal(
    renewalUploadsEnabled({
      vercelEnv: "production",
      fastLaneLive: "TRUE",
      uploadEnabled: "true",
    }),
    false,
  );
  assert.equal(
    renewalUploadsEnabled({
      vercelEnv: "production",
      fastLaneLive: "true",
      uploadEnabled: "true",
    }),
    true,
  );
  assert.equal(
    renewalDocumentsPrivacyVisible({ vercelEnv: "preview", uploadEnabled: "true" }),
    false,
  );
  assert.equal(
    renewalDocumentsPrivacyVisible({ vercelEnv: "production", uploadEnabled: "true" }),
    true,
  );

  const privacy = fs.readFileSync(
    path.join(process.cwd(), "src/app/privacy-policy/page.tsx"),
    "utf8",
  );
  assert.ok(privacy.includes("Documents you upload"));
  assert.ok(privacy.includes("renewalDocumentsPrivacyVisible()"));
  assert.ok(privacy.includes("stored privately in Canada."));

  assert.equal(
    renewalFileSelectionError([pdf, pdf, pdf, pdf]),
    "You can upload up to 3 files.",
  );
  assert.equal(
    renewalFileSelectionError([
      { name: "big.pdf", size: 11 * 1024 * 1024, type: "application/pdf" },
    ]),
    "Each file must be 10 MB or less.",
  );
  assert.equal(
    renewalFileSelectionError([{ name: "note.txt", size: 20, type: "text/plain" }]),
    "Please upload a PDF, JPG, or PNG.",
  );
  assert.equal(renewalConsentError(1, false), RENEWAL_CONSENT_BLOCK);
  assert.equal(renewalConsentError(0, false), null);
  assert.equal(renewalConsentError(1, true), null);

  const liveLead = {
    id: "lead-1",
    name: "Test User",
    createdAt: now - 1_000,
    entry: "fast-lane",
  };
  function uploadRequest(body: unknown) {
    return new Request("http://localhost/api/renewal-upload-url", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-forwarded-for": "203.0.113.8, 10.0.0.1",
      },
      body: JSON.stringify(body),
    });
  }

  const blockedLookups: string[] = [];
  for (const env of [
    { vercelEnv: "preview", uploadEnabled: "true", websiteLeadSecret: "secret" },
    { vercelEnv: "production", uploadEnabled: "false", websiteLeadSecret: "secret" },
    { vercelEnv: "production", websiteLeadSecret: "secret" },
  ]) {
    const response = await handleRenewalUploadUrl(uploadRequest({ request_id: requestId, files: [pdf] }), {
      env,
      findLead: async () => {
        blockedLookups.push("lookup");
        return liveLead;
      },
      fetchImpl: async () => {
        throw new Error("CRM must not be called");
      },
    });
    assert.equal(response.status, 403);
    const blocked = await response.json();
    assert.equal(blocked.error, RENEWAL_GENERIC_ERROR);
  }
  assert.equal(blockedLookups.length, 0);

  async function deniedCase(lead: typeof liveLead | null) {
    let called = false;
    const response = await handleRenewalUploadUrl(
      uploadRequest({ request_id: requestId, files: [pdf] }),
      {
        now: () => now,
        env: { vercelEnv: "production", uploadEnabled: "true", websiteLeadSecret: "secret" },
        findLead: async () => lead,
        rateLimit: async () => ({ allowed: true }),
        fetchImpl: async () => {
          called = true;
          return Response.json({ ok: true });
        },
      },
    );
    assert.equal(response.status, 403);
    assert.equal(called, false);
    const body = await response.json();
    assert.equal(body.error, RENEWAL_GENERIC_ERROR);
  }
  await deniedCase(null);
  await deniedCase({ ...liveLead, createdAt: now - 31 * 60 * 1000 });
  await deniedCase({ ...liveLead, entry: "guided" });

  const originalError = console.error;
  const originalWarn = console.warn;
  const logged: unknown[][] = [];
  console.error = (...args: unknown[]) => {
    logged.push(args);
  };
  console.warn = (...args: unknown[]) => {
    logged.push(args);
  };
  try {
    let fetches = 0;
    const missingSecret = await handleRenewalUploadUrl(
      uploadRequest({ request_id: requestId, files: [pdf] }),
      {
        now: () => now,
        env: { vercelEnv: "production", uploadEnabled: "true", websiteLeadSecret: "" },
        findLead: async () => liveLead,
        rateLimit: async () => ({ allowed: true }),
        fetchImpl: async () => {
          fetches += 1;
          return Response.json({ ok: true });
        },
      },
    );
    assert.equal(fetches, 0);
    assert.equal(missingSecret.status, 502);
    const missingBody = await missingSecret.json();
    assert.equal(missingBody.error, RENEWAL_GENERIC_ERROR);
    assert.equal(
      logged.filter((line) =>
        String(line[0]).includes("WEBSITE_LEAD_SECRET is not set"),
      ).length,
      1,
    );

    const leak = "PDF contains JavaScript SECRET-LEAK";
    const leaked = await handleRenewalUploadUrl(
      uploadRequest({ request_id: requestId, files: [pdf] }),
      {
        now: () => now,
        env: { vercelEnv: "production", uploadEnabled: "true", websiteLeadSecret: "secret" },
        findLead: async () => liveLead,
        rateLimit: async () => ({ allowed: true }),
        fetchImpl: async () =>
          new Response(JSON.stringify({ ok: false, error: leak }), { status: 400 }),
      },
    );
    const leakedText = await leaked.text();
    assert.equal(leakedText.includes(leak), false);
    assert.equal(leakedText.includes("SECRET-LEAK"), false);
    assert.equal(leaked.status, 502);

    const html = await handleRenewalUploadUrl(
      uploadRequest({ request_id: requestId, files: [pdf] }),
      {
        now: () => now,
        env: { vercelEnv: "production", uploadEnabled: "true", websiteLeadSecret: "secret" },
        findLead: async () => liveLead,
        rateLimit: async () => ({ allowed: true }),
        fetchImpl: async () => new Response("<html>secret stack</html>", { status: 502 }),
      },
    );
    const htmlText = await html.text();
    assert.equal(htmlText.includes("secret stack"), false);

    const timed = await handleRenewalUploadUrl(
      uploadRequest({ request_id: requestId, files: [pdf] }),
      {
        now: () => now,
        timeoutMs: 30,
        env: { vercelEnv: "production", uploadEnabled: "true", websiteLeadSecret: "secret" },
        findLead: async () => liveLead,
        rateLimit: async () => ({ allowed: true }),
        fetchImpl: (_input, init) =>
          new Promise((_resolve, reject) => {
            init?.signal?.addEventListener("abort", () => {
              const err = new Error("aborted");
              err.name = "AbortError";
              reject(err);
            });
          }),
      },
    );
    const timedText = await timed.text();
    assert.equal(timed.status, 502);
    assert.equal(timedText.includes("AbortError"), false);
  } finally {
    console.error = originalError;
    console.warn = originalWarn;
  }

  const order: string[] = [];
  const emails: Array<{ name: string; count: number }> = [];
  const quote = await postQuoteSubmission(
    {
      category: "review",
      answers: buildFastLaneAnswers({
        name: "Test User",
        phone: "519-555-0100",
        email: "",
        preference: "phone",
        lineLabel: "Not sure",
        renewalTimeframe: "Not sure",
      }),
      honeypot: "",
      requestId,
      entry: "fast-lane",
    },
    {
      fetchImpl: async () => {
        order.push("callback");
        return Response.json({ ok: true });
      },
    },
  );
  assert.equal(quote.ok, true);

  const crmCalls: Array<{ url: string; secret: string | null; ip: string | null; body: unknown }> = [];
  const handlerDeps = {
    now: () => now,
    env: {
      vercelEnv: "production",
      uploadEnabled: "true",
      websiteLeadSecret: "test-website-secret",
    },
    findLead: async () => liveLead,
    rateLimit: async () => ({ allowed: true as const }),
    sendDocumentsNotice: async (name: string, count: number) => {
      emails.push({ name, count });
      return true;
    },
    fetchImpl: async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = String(input);
      crmCalls.push({
        url,
        secret: new Headers(init?.headers).get("x-website-secret"),
        ip: new Headers(init?.headers).get("x-client-ip"),
        body: JSON.parse(String(init?.body)),
      });
      if (url.endsWith("/renewal-upload-url")) {
        return Response.json({
          ok: true,
          request_id: requestId,
          uploads: [
            {
              fileId,
              name: "policy.pdf",
              uploadUrl: "https://signed.example/policy",
            },
          ],
        });
      }
      return Response.json({
        ok: true,
        lead_id: "lead-secret",
        results: [
          {
            fileId,
            name: "policy.pdf",
            success: true,
            error: "SHOULD-NOT-LEAK",
          },
        ],
      });
    },
  };

  const uploaded = await uploadRenewalFiles({
    requestId,
    files: [
      {
        key: "doc-1",
        name: "policy.pdf",
        size: 1200,
        type: "application/pdf",
        body: new Blob(["%PDF"]),
      },
    ],
    putFile: async ({ uploadUrl, onProgress }) => {
      order.push(`put:${uploadUrl}`);
      onProgress(100);
    },
    fetchImpl: async (input, init) => {
      const url = String(input);
      order.push(url);
      const headers = new Headers(init?.headers);
      headers.set("x-forwarded-for", "203.0.113.8, 10.0.0.1");
      const request = new Request(`http://localhost${url}`, { ...init, headers });
      if (url === "/api/renewal-upload-url") {
        return handleRenewalUploadUrl(request, handlerDeps);
      }
      const response = await handleRenewalUploadComplete(request, handlerDeps);
      const text = await response.clone().text();
      assert.equal(text.includes("SHOULD-NOT-LEAK"), false);
      assert.equal(text.includes("lead-secret"), false);
      assert.equal(text.includes("lead_id"), false);
      return response;
    },
  });
  const note = renewalConfirmation({ confirmed: uploaded.confirmed, attempted: 1 });
  assert.equal(note.received, "Documents received: 1");
  assert.equal(note.partial, null);
  assert.deepEqual(order, [
    "callback",
    "/api/renewal-upload-url",
    "put:https://signed.example/policy",
    "/api/renewal-upload-complete",
  ]);
  assert.equal(emails.length, 1);
  assert.deepEqual(emails[0], { name: "Test User", count: 1 });
  assert.equal(crmCalls[0]?.secret, "test-website-secret");
  assert.equal(crmCalls[0]?.ip, "203.0.113.8");
  assert.equal(crmCalls.length, 2);

  const failedEmails: unknown[] = [];
  const failedOrder: string[] = [];
  const failedQuote = await postQuoteSubmission(
    {
      category: "review",
      answers: buildFastLaneAnswers({
        name: "Test User",
        phone: "519-555-0100",
        email: "",
        preference: "phone",
        lineLabel: "Not sure",
        renewalTimeframe: "Not sure",
      }),
      honeypot: "",
      requestId,
      entry: "fast-lane",
    },
    {
      fetchImpl: async () => Response.json({ ok: true }),
    },
  );
  assert.equal(failedQuote.ok, true);
  const failedUpload = await uploadRenewalFiles({
    requestId,
    files: [
      {
        key: "doc-2",
        name: "policy.pdf",
        size: 1200,
        type: "application/pdf",
        body: new Blob(["%PDF"]),
      },
    ],
    putFile: async () => {
      throw new Error("upload failed");
    },
    onFailed: async () => "skip",
    fetchImpl: async (input, init) => {
      const url = String(input);
      failedOrder.push(url);
      const request = new Request(`http://localhost${url}`, init);
      if (url === "/api/renewal-upload-complete") {
        return handleRenewalUploadComplete(request, {
          ...handlerDeps,
          sendDocumentsNotice: async () => {
            failedEmails.push("sent");
            return true;
          },
        });
      }
      return handleRenewalUploadUrl(request, handlerDeps);
    },
  });
  const failedNote = renewalConfirmation({
    confirmed: failedUpload.confirmed,
    attempted: 1,
  });
  assert.equal(failedQuote.ok, true);
  assert.equal(failedNote.received, null);
  assert.equal(failedNote.partial, RENEWAL_PARTIAL_MESSAGE);
  assert.equal(failedOrder.includes("/api/renewal-upload-complete"), false);
  assert.equal(failedEmails.length, 0);

  console.log("✓ renewal uploads stay behind the live flag and the CRM boundary");
}

async function main() {
  testBusinessPrefill();
  testAutoMotorcycleSkip();
  testHomeOccupancySkip();
  testValidationAndHoneypot();
  testStaleFollowUpDropped();
  testProgressCounter();
  testDoubleSubmitOneRequest();
  testDeepLinks();
  testProductPageQuoteLinks();
  await testHappyPaths();
  await testFailuresKeepAnswers();
  await testRequestIdIdempotency();
  await testMissingRequestIdColumnStillSavesOnce();
  await testFastLaneCallback();
  await testCrmSecretHeader();
  await testRenewalUploads();
  console.log("\nAll quote engine smoke tests passed.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
