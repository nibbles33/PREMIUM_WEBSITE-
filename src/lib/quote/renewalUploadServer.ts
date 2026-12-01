import { checkAndRecordRateLimit, findQuoteLeadForUpload } from "./saveLead";
import { sendRenewalDocumentsNotice } from "./notify";
import { readRequestId } from "./validate";
import {
  CRM_FUNCTIONS_BASE,
  RENEWAL_GENERIC_ERROR,
  RENEWAL_MAX_FILES,
  RENEWAL_UPLOAD_TIMEOUT_MS,
  clientIpFromRequest,
  confirmedFromComplete,
  isRecentFastLaneLead,
  isSafeCompleteFile,
  renewalFileSelectionError,
  renewalUploadsAllowed,
  safeUploadSlots,
  type RenewalFileMeta,
  type RenewalUploadLead,
} from "./renewalUpload";

export type RenewalHandlerDeps = {
  now?: () => number;
  timeoutMs?: number;
  env?: {
    vercelEnv?: string;
    uploadEnabled?: string;
    websiteLeadSecret?: string;
  };
  findLead?: (requestId: string) => Promise<RenewalUploadLead | null>;
  rateLimit?: (ip: string) => Promise<
    { allowed: true } | { allowed: false; retryAfterMinutes: number }
  >;
  fetchImpl?: typeof fetch;
  sendDocumentsNotice?: (name: string, count: number) => Promise<boolean>;
};

function json(body: { ok: boolean; error?: string; uploads?: unknown; confirmed?: number; failed?: number }, status: number) {
  return Response.json(body, { status });
}

function denied() {
  return json({ ok: false, error: RENEWAL_GENERIC_ERROR }, 403);
}

function genericFailure(status = 502) {
  return json({ ok: false, error: RENEWAL_GENERIC_ERROR }, status);
}

function readEnv(deps: RenewalHandlerDeps) {
  if (deps.env) {
    return {
      vercelEnv: deps.env.vercelEnv,
      uploadEnabled: deps.env.uploadEnabled,
      secret: deps.env.websiteLeadSecret ?? "",
    };
  }
  return {
    vercelEnv: process.env.VERCEL_ENV,
    uploadEnabled: process.env.FAST_LANE_UPLOAD_ENABLED,
    secret: process.env.WEBSITE_LEAD_SECRET ?? "",
  };
}

async function authorize(
  request: Request,
  deps: RenewalHandlerDeps,
): Promise<
  | { ok: false; response: Response }
  | {
      ok: true;
      requestId: string;
      lead: RenewalUploadLead;
      ip: string;
      secret: string;
      body: unknown;
    }
> {
  const env = readEnv(deps);
  if (!renewalUploadsAllowed(env)) return { ok: false, response: denied() };

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return { ok: false, response: denied() };
  }
  const requestId = readRequestId(
    body && typeof body === "object" ? { requestId: (body as { request_id?: unknown }).request_id } : null,
  );
  if (!requestId) return { ok: false, response: denied() };

  const ip = clientIpFromRequest(request);
  const rateLimit = deps.rateLimit ?? checkAndRecordRateLimit;
  let rate: { allowed: true } | { allowed: false; retryAfterMinutes: number };
  try {
    rate = await rateLimit(ip);
  } catch {
    console.error("[renewal-upload] rate limit check failed");
    return { ok: false, response: genericFailure(503) };
  }
  if (!rate.allowed) {
    return {
      ok: false,
      response: json(
        {
          ok: false,
          error: `Too many requests right now. Please wait a few minutes and try again, or call 226-782-6000.`,
        },
        429,
      ),
    };
  }

  const findLead = deps.findLead ?? findQuoteLeadForUpload;
  let lead: RenewalUploadLead | null;
  try {
    lead = await findLead(requestId);
  } catch {
    console.error("[renewal-upload] lead lookup failed");
    return { ok: false, response: genericFailure(503) };
  }
  if (!isRecentFastLaneLead(lead, (deps.now ?? Date.now)())) {
    return { ok: false, response: denied() };
  }
  return {
    ok: true,
    requestId,
    lead: lead as RenewalUploadLead,
    ip,
    secret: env.secret,
    body,
  };
}

async function callCrm(
  path: string,
  payload: unknown,
  secret: string,
  ip: string,
  deps: RenewalHandlerDeps,
): Promise<{ status: number; body: unknown } | { timeout: true } | { invalid: true }> {
  if (!secret) {
    console.warn(
      "[renewal-upload] WEBSITE_LEAD_SECRET is not set — refusing the CRM upload call.",
    );
    return { invalid: true };
  }
  const fetchImpl = deps.fetchImpl ?? fetch;
  const timeoutMs = deps.timeoutMs ?? RENEWAL_UPLOAD_TIMEOUT_MS;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const response = await fetchImpl(`${CRM_FUNCTIONS_BASE}/functions/v1/${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-website-secret": secret,
        "x-client-ip": ip,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    let body: unknown = null;
    try {
      body = await response.json();
    } catch {
      console.error("[renewal-upload] CRM response was not JSON", response.status);
      return { invalid: true };
    }
    if (!response.ok) {
      console.error("[renewal-upload] CRM call failed", response.status);
      return { status: response.status, body: null };
    }
    return { status: response.status, body };
  } catch (err) {
    const aborted = err instanceof Error && err.name === "AbortError";
    if (aborted) {
      console.error("[renewal-upload] CRM call timed out");
      return { timeout: true };
    }
    console.error("[renewal-upload] CRM call failed");
    return { invalid: true };
  } finally {
    clearTimeout(timer);
  }
}

function filesFromBody(body: unknown): unknown[] | null {
  if (!body || typeof body !== "object" || !Array.isArray((body as { files?: unknown }).files)) {
    return null;
  }
  return (body as { files: unknown[] }).files;
}

export async function handleRenewalUploadUrl(
  request: Request,
  deps: RenewalHandlerDeps = {},
): Promise<Response> {
  const auth = await authorize(request, deps);
  if (!auth.ok) return auth.response;
  const files = filesFromBody(auth.body);
  if (!files) return json({ ok: false, error: "Choose a PDF, JPG, or PNG." }, 400);
  const meta: RenewalFileMeta[] = [];
  for (const file of files) {
    if (!file || typeof file !== "object") {
      return json({ ok: false, error: "Choose a PDF, JPG, or PNG." }, 400);
    }
    const item = file as { name?: unknown; size?: unknown; type?: unknown };
    meta.push({
      name: typeof item.name === "string" ? item.name : "",
      size: typeof item.size === "number" ? item.size : Number.NaN,
      type: typeof item.type === "string" ? item.type : "",
    });
  }
  if (meta.length > RENEWAL_MAX_FILES) {
    return json({ ok: false, error: "You can upload up to 3 files." }, 400);
  }
  const problem = renewalFileSelectionError(meta);
  if (problem) return json({ ok: false, error: problem }, 400);

  const crm = await callCrm(
    "renewal-upload-url",
    {
      request_id: auth.requestId,
      files: meta.map((file) => ({ name: file.name, size: file.size, type: file.type })),
    },
    auth.secret,
    auth.ip,
    deps,
  );
  if ("timeout" in crm || "invalid" in crm || crm.body == null) return genericFailure();
  const slots = safeUploadSlots(crm.body);
  if (!slots || slots.length !== meta.length) return genericFailure();
  return json({ ok: true, uploads: slots }, 200);
}

export async function handleRenewalUploadComplete(
  request: Request,
  deps: RenewalHandlerDeps = {},
): Promise<Response> {
  const auth = await authorize(request, deps);
  if (!auth.ok) return auth.response;
  const files = filesFromBody(auth.body);
  if (!files || files.length === 0 || files.length > RENEWAL_MAX_FILES) {
    return json({ ok: false, error: RENEWAL_GENERIC_ERROR }, 400);
  }
  const clean: Array<{ fileId: string; name: string }> = [];
  for (const file of files) {
    if (!file || typeof file !== "object" || !isSafeCompleteFile(file)) {
      return json({ ok: false, error: RENEWAL_GENERIC_ERROR }, 400);
    }
    clean.push({ fileId: file.fileId, name: file.name.trim() });
  }

  const crm = await callCrm(
    "renewal-upload-complete",
    { request_id: auth.requestId, files: clean },
    auth.secret,
    auth.ip,
    deps,
  );
  if ("timeout" in crm || "invalid" in crm || crm.body == null) return genericFailure();
  const counts = confirmedFromComplete(crm.body);
  if (!counts) return genericFailure();

  if (counts.confirmed > 0) {
    const send = deps.sendDocumentsNotice ?? sendRenewalDocumentsNotice;
    try {
      await send(auth.lead.name, counts.confirmed);
    } catch {
      console.error("[renewal-upload] document notice email failed");
    }
  }

  return json(
    { ok: true, confirmed: counts.confirmed, failed: counts.failed },
    200,
  );
}
