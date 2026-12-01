"use client";

import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  CONFIRM_STEPS,
  FAST_LANE_CATEGORIES,
  FAST_LANE_WINDOWS,
  OPENING_IMAGES,
  confirmationPhoto,
  fastLaneCopy,
  fastLaneHeadline,
  formatPhone,
  isValidPhone,
  type FastLaneCategoryId,
} from "@/lib/quote/concept-d";
import {
  FAST_LANE_CALL_LABEL,
  buildFastLaneAnswers,
  fastLaneLeadCategory,
  fastLanePosts,
  type FastLaneMode,
} from "@/lib/quote/fastLane";
import {
  QUOTE_PHONE_DISPLAY,
  QUOTE_PHONE_HREF,
  SHOWCASE_CARRIERS,
  SHOWCASE_TRUST,
} from "@/lib/quote/showcase";
import {
  QUOTE_HELP_PHONE_HREF,
  createSubmissionAttempt,
  postQuoteSubmission,
} from "@/lib/quote/submit";
import {
  RENEWAL_CONSENT_TEXT,
  RENEWAL_SHARE_LINE,
  RENEWAL_UPLOAD_HEADING,
  RENEWAL_UPLOAD_HELPER,
  formatFileSize,
  renewalConfirmation,
  renewalConsentError,
  renewalFileSelectionError,
  uploadRenewalFiles,
} from "@/lib/quote/renewalUpload";
import styles from "./concept-d.module.css";

type FastLaneProps = {
  preset: FastLaneCategoryId;
  mode: FastLaneMode;
  uploadsEnabled: boolean;
  onBack: () => void;
};

type SelectedDoc = {
  key: string;
  file: File;
};

function nameError(value: string): string | null {
  return value.trim() ? null : "Enter your first name.";
}

function phoneError(value: string): string | null {
  return isValidPhone(value) ? null : "Enter a phone number with at least 10 digits.";
}

function emailError(value: string, preference: "phone" | "email"): string | null {
  if (preference !== "email") return null;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
    ? null
    : "Email is required when email is the contact preference.";
}

/**
 * The server decides the mode. Preview confirms locally. Live posts one
 * callback. Production without the live flag offers a phone call instead.
 * Uploads appear only when the server says this Fast Lane is live and
 * document upload is enabled.
 */
export default function FastLane({ preset, mode, uploadsEnabled, onBack }: FastLaneProps) {
  const copy = fastLaneCopy(mode);
  const attemptRef = useRef(createSubmissionAttempt());
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [category, setCategory] = useState<FastLaneCategoryId>(preset);
  const [windowId, setWindowId] = useState("unsure");
  const [preference, setPreference] = useState<"phone" | "email">("phone");
  const [more, setMore] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [sending, setSending] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ first: string; category: FastLaneCategoryId } | null>(
    null,
  );
  const [docs, setDocs] = useState<SelectedDoc[]>([]);
  const [docError, setDocError] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [progress, setProgress] = useState<Record<string, number>>({});
  const [failedKeys, setFailedKeys] = useState<string[]>([]);
  const [docResult, setDocResult] = useState<{ received: string | null; partial: string | null } | null>(
    null,
  );
  const fileInputRef = useRef<HTMLInputElement>(null);
  const decisions = useRef(new Map<string, (choice: "retry" | "skip") => void>());

  useEffect(() => {
    if (!preview) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reduce ? "auto" : "smooth" });
    const heading = document.querySelector("[data-concept='fast-lane'] h1");
    if (heading instanceof HTMLElement) {
      heading.dataset.scriptFocus = "true";
      heading.focus({ preventScroll: true, focusVisible: false } as FocusOptions);
    }
  }, [preview]);

  function markEdited() {
    attemptRef.current.noteEdit();
  }

  function chooseFiles(list: FileList | null) {
    if (!list || sending) return;
    const incoming = Array.from(list).map((file) => ({
      key: crypto.randomUUID(),
      file,
    }));
    const next = [...docs, ...incoming];
    const problem = renewalFileSelectionError(
      next.map((item) => ({
        name: item.file.name,
        size: item.file.size,
        type: item.file.type,
      })),
    );
    if (problem) {
      setDocError(problem);
    } else {
      setDocs(next);
      setDocError(null);
    }
    if (fileInputRef.current) fileInputRef.current.value = "";
  }

  function removeDoc(key: string) {
    if (sending) return;
    const next = docs.filter((item) => item.key !== key);
    setDocs(next);
    if (next.length === 0) setConsent(false);
    setDocError(
      renewalFileSelectionError(
        next.map((item) => ({
          name: item.file.name,
          size: item.file.size,
          type: item.file.type,
        })),
      ),
    );
  }

  function retryDoc(key: string) {
    setFailedKeys((current) => current.filter((item) => item !== key));
    decisions.current.get(key)?.("retry");
    decisions.current.delete(key);
  }

  function skipFailedDocs() {
    for (const resolve of decisions.current.values()) resolve("skip");
    decisions.current.clear();
    setFailedKeys([]);
  }

  function syncField(field: "name" | "phone" | "email", message: string | null) {
    setErrors((current) => {
      if (!attempted && !current[field]) return current;
      if (message) return { ...current, [field]: message };
      if (!current[field]) return current;
      const next = { ...current };
      delete next[field];
      return next;
    });
  }

  async function showPreview() {
    if (sending) return;
    const next: Record<string, string> = {};
    const nameProblem = nameError(name);
    const phoneProblem = phoneError(phone);
    const emailProblem = emailError(email, preference);
    if (nameProblem) next.name = nameProblem;
    if (phoneProblem) next.phone = phoneProblem;
    if (emailProblem) {
      next.email = emailProblem;
      setMore(true);
    }
    const fileProblem = uploadsEnabled
      ? renewalFileSelectionError(
          docs.map((item) => ({
            name: item.file.name,
            size: item.file.size,
            type: item.file.type,
          })),
        )
      : null;
    const consentProblem = uploadsEnabled
      ? renewalConsentError(docs.length, consent)
      : null;
    if (uploadsEnabled) setDocError(fileProblem);
    if (consentProblem) next.consent = consentProblem;
    setAttempted(true);
    setErrors(next);
    setSubmitError(null);
    if (fileProblem || Object.keys(next).length) return;
    const first = name.trim().split(/\s+/)[0] || name.trim();
    if (!fastLanePosts(mode)) {
      if (mode === "preview") setPreview({ first, category });
      return;
    }
    const line = FAST_LANE_CATEGORIES.find((item) => item.id === category);
    const renewal = FAST_LANE_WINDOWS.find((item) => item.id === windowId);
    const requestId = attemptRef.current.begin();
    if (!requestId) return;
    setSending(true);
    const result = await postQuoteSubmission({
      category: fastLaneLeadCategory(category),
      answers: buildFastLaneAnswers({
        name,
        phone,
        email,
        preference,
        lineLabel: line?.label ?? "Not sure",
        renewalTimeframe: renewal?.label ?? "Not sure",
      }),
      honeypot: website,
      requestId,
      entry: "fast-lane",
    });
    attemptRef.current.end(result.ok);
    if (!result.ok) {
      setSending(false);
      setSubmitError(result.error);
      return;
    }
    let received: string | null = null;
    let partial: string | null = null;
    if (uploadsEnabled && docs.length > 0) {
      try {
        const uploaded = await uploadRenewalFiles({
          requestId,
          files: docs.map((item) => ({
            key: item.key,
            name: item.file.name,
            size: item.file.size,
            type: item.file.type || "application/octet-stream",
            body: item.file,
          })),
          onProgress: (key, pct) => {
            setProgress((current) => ({ ...current, [key]: pct }));
          },
          onFailed: (key) => {
            setFailedKeys((current) => (current.includes(key) ? current : [...current, key]));
            return new Promise((resolve) => {
              decisions.current.set(key, resolve);
            });
          },
        });
        const note = renewalConfirmation({
          confirmed: uploaded.confirmed,
          attempted: docs.length,
        });
        received = note.received;
        partial = note.partial;
      } catch {
        partial = renewalConfirmation({ confirmed: 0, attempted: docs.length }).partial;
      }
    }
    setFailedKeys([]);
    setDocResult(received || partial ? { received, partial } : null);
    setSending(false);
    setPreview({ first, category });
  }

  const photo = preview ? confirmationPhoto(preview.category) : null;

  if (preview && photo) {
    return (
      <div className={styles.fastGrid}>
        <div
          className={styles.fastPhoto}
          style={
            {
              "--pos-d": photo.desktop,
              "--pos-m": photo.mobile,
            } as CSSProperties
          }
        >
          <Image src={photo.src} alt={photo.alt} fill priority sizes="(max-width: 799px) 100vw, 46vw" />
          <div className={styles.scrim} />
          <div className={styles.visualCopy}>
            {copy.confirmBadge ? <p className={styles.badge}>{copy.confirmBadge}</p> : null}
            <h1 tabIndex={-1} className={`${styles.display} ${styles.displayWide}`}>
              {fastLaneHeadline(preview.first)}
            </h1>
            <p className={styles.secondary}>{copy.confirmSecondary}</p>
          </div>
        </div>
        <div className={styles.fastForm} data-scroll-panel>
          <p className={styles.kicker} style={{ color: "#8a6d12" }}>
            What happens next
          </p>
          {docResult?.received ? <p className={styles.received}>{docResult.received}</p> : null}
          {docResult?.partial ? (
            <p className={styles.error} role="alert">
              {docResult.partial}
            </p>
          ) : null}
          <ol className={styles.steps}>
            {CONFIRM_STEPS.map((step, index) => (
              <li key={step.title}>
                <span className={styles.num}>0{index + 1}</span>
                <div>
                  <strong>{step.title}</strong>
                  <span>{step.detail}</span>
                </div>
              </li>
            ))}
          </ol>
          <a className={styles.callout} href={QUOTE_PHONE_HREF}>
            <Phone aria-hidden className={styles.phoneIcon} />
            <span>
              <span className={styles.kicker}>Questions in the meantime?</span>
              <span className={styles.phoneNumber}>{QUOTE_PHONE_DISPLAY}</span>
            </span>
          </a>
          <div className={styles.actions}>
            <button type="button" onClick={onBack}>
              Another quote
            </button>
            <Link href="/">Homepage</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.fastGrid} ${styles.fastEntry}`}>
      <div
        className={styles.fastPhoto}
        style={
          {
            "--pos-d": OPENING_IMAGES.renewal.desktopPosition,
            "--pos-m": OPENING_IMAGES.renewal.mobilePosition,
          } as CSSProperties
        }
      >
        <Image
          src={OPENING_IMAGES.renewal.src}
          alt={OPENING_IMAGES.renewal.alt}
          fill
          priority
          sizes="(max-width: 799px) 100vw, 46vw"
        />
        <div className={styles.scrim} />
        <button type="button" className={styles.back} onClick={onBack}>
          ← Back
        </button>
        <div className={styles.visualCopy}>
          <p className={styles.kicker}>Renewal Fast Lane</p>
          <h1 tabIndex={-1} className={`${styles.display} ${styles.displayWide}`}>
            Already insured? Let&apos;s make this easier.
          </h1>
          <p className={styles.lede}>{copy.lede}</p>
          {copy.ledeNotice ? (
            <p className={styles.previewNote}>
              <span className={styles.previewLabel}>Preview</span>
              {copy.ledeNotice}
            </p>
          ) : null}
        </div>
      </div>
      <div className={styles.fastForm}>
        <div className={styles.fastScroll} data-scroll-panel>
        <div className={styles.formTop}>
          <span>Only name and phone are required</span>
          <a href={QUOTE_PHONE_HREF}>Rather talk? {QUOTE_PHONE_DISPLAY}</a>
        </div>
        <div className={styles.fields}>
          <label className={styles.field}>
            First name *
            <input
              value={name}
              autoComplete="given-name"
              onChange={(event) => {
                const value = event.target.value;
                setName(value);
                markEdited();
                syncField("name", nameError(value));
              }}
              onBlur={() => syncField("name", nameError(name))}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? (
              <span className={styles.error} role="alert">
                {errors.name}
              </span>
            ) : null}
          </label>
          <label className={styles.field}>
            Phone *
            <input
              value={phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              onChange={(event) => {
                const value = formatPhone(event.target.value);
                setPhone(value);
                markEdited();
                syncField("phone", phoneError(value));
              }}
              onBlur={() => syncField("phone", phoneError(phone))}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? (
              <span className={styles.error} role="alert">
                {errors.phone}
              </span>
            ) : null}
          </label>
          <div className={`${styles.field} ${styles.full}`}>
            <span>What is it about? Optional</span>
            <div className={styles.chips} role="group" aria-label="Insurance category">
              {FAST_LANE_CATEGORIES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={styles.chip}
                  aria-pressed={category === item.id}
                  onClick={() => {
                    setCategory(item.id);
                    markEdited();
                  }}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
        >
          <label htmlFor="fast-lane-website">Website</label>
          <input
            id="fast-lane-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(event) => setWebsite(event.target.value)}
          />
        </div>
        <button
          type="button"
          className={styles.more}
          aria-expanded={more}
          onClick={() => setMore((open) => !open)}
        >
          {more ? "− Hide extra details" : "+ Add renewal date, email or contact preference"}
        </button>
        {more ? (
          <div className={styles.fields} style={{ marginTop: "0.8rem" }}>
            <div className={`${styles.field} ${styles.full}`}>
              <span>Renewal timeframe</span>
              <div className={styles.chips} role="group" aria-label="Renewal timeframe">
                {FAST_LANE_WINDOWS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={styles.chip}
                    aria-pressed={windowId === item.id}
                    onClick={() => {
                      setWindowId(item.id);
                      markEdited();
                    }}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className={`${styles.field} ${styles.full}`}>
              <span>Contact preference</span>
              <div className={styles.chips} role="group" aria-label="Contact preference">
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={preference === "phone"}
                  onClick={() => {
                    setPreference("phone");
                    markEdited();
                    syncField("email", null);
                  }}
                >
                  Phone
                </button>
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={preference === "email"}
                  onClick={() => {
                    setPreference("email");
                    markEdited();
                  }}
                >
                  Email
                </button>
              </div>
            </div>
            {preference === "email" ? (
              <label className={`${styles.field} ${styles.full}`}>
                Email *
                <input
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => {
                    const value = event.target.value;
                    setEmail(value);
                    markEdited();
                    syncField("email", emailError(value, "email"));
                  }}
                  onBlur={() => syncField("email", emailError(email, "email"))}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? (
                  <span className={styles.error} role="alert">
                    {errors.email}
                  </span>
                ) : null}
              </label>
            ) : null}
          </div>
        ) : null}
        {uploadsEnabled ? (
          <div className={styles.drop}>
            <div className={styles.dropCopy}>
              <strong>{RENEWAL_UPLOAD_HEADING}</strong>
              <span>{RENEWAL_UPLOAD_HELPER}</span>
            </div>
            <label className={styles.fileBtn}>
              Choose files
              <input
                ref={fileInputRef}
                className={styles.fileInput}
                type="file"
                accept="application/pdf,image/jpeg,image/png"
                multiple
                disabled={sending}
                onChange={(event) => chooseFiles(event.target.files)}
              />
            </label>
            {docs.length > 0 ? (
              <ul className={styles.fileList}>
                {docs.map((item) => (
                  <li key={item.key}>
                    <span>
                      {item.file.name}{" "}
                      <span className={styles.fileMeta}>{formatFileSize(item.file.size)}</span>
                      {sending ? (
                        <span className={styles.progress} aria-hidden="true">
                          <span style={{ width: `${progress[item.key] ?? 0}%` }} />
                        </span>
                      ) : null}
                      {sending ? (
                        <span className={styles.fileMeta}>
                          {failedKeys.includes(item.key)
                            ? "Couldn't upload"
                            : `${progress[item.key] ?? 0}%`}
                        </span>
                      ) : null}
                    </span>
                    {failedKeys.includes(item.key) ? (
                      <button type="button" className={styles.textBtn} onClick={() => retryDoc(item.key)}>
                        Retry
                      </button>
                    ) : (
                      <button
                        type="button"
                        className={styles.textBtn}
                        onClick={() => removeDoc(item.key)}
                        disabled={sending}
                      >
                        Remove
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            ) : null}
            {docs.length > 0 ? (
              <label className={styles.consent}>
                <input
                  type="checkbox"
                  checked={consent}
                  disabled={sending}
                  onChange={(event) => {
                    setConsent(event.target.checked);
                    if (event.target.checked) {
                      setErrors((current) => {
                        if (!current.consent) return current;
                        const next = { ...current };
                        delete next.consent;
                        return next;
                      });
                    }
                  }}
                />
                <span>
                  {RENEWAL_CONSENT_TEXT}{" "}
                  <Link
                    href={SHOWCASE_TRUST.privacyHref}
                    onClick={(event) => event.stopPropagation()}
                  >
                    Privacy Policy
                  </Link>
                </span>
              </label>
            ) : null}
            {docError ? (
              <p className={styles.error} role="alert">
                {docError}
              </p>
            ) : null}
            {errors.consent ? (
              <p className={styles.error} role="alert">
                {errors.consent}
              </p>
            ) : null}
            {failedKeys.length > 0 ? (
              <button type="button" className={styles.textBtn} onClick={skipFailedDocs}>
                Continue without the failed files
              </button>
            ) : null}
          </div>
        ) : mode === "preview" ? null : (
          <p className={styles.shareLine}>{RENEWAL_SHARE_LINE}</p>
        )}
        <div className={styles.submitBar}>
          {mode === "unavailable" ? (
            <a className={styles.submit} href={QUOTE_HELP_PHONE_HREF}>
              {FAST_LANE_CALL_LABEL}
            </a>
          ) : (
            <button
              type="button"
              className={styles.submit}
              onClick={showPreview}
              disabled={sending}
            >
              {sending ? "Sending…" : "Request my insurance review →"}
            </button>
          )}
          {submitError ? (
            <p className={styles.error} role="alert">
              {submitError}
            </p>
          ) : null}
          {mode === "unavailable" ? null : (
            <p className={styles.fine}>
              {mode === "preview" ? (
                <span className={styles.previewLabel}>Preview</span>
              ) : null}
              {copy.submitNote}{" "}
              <Link href={SHOWCASE_TRUST.privacyHref}>Privacy Policy</Link>
            </p>
          )}
        </div>
        <div className={styles.markets}>
          <p>Markets we work with</p>
          <ul className={styles.logos}>
            {SHOWCASE_CARRIERS.map((carrier) => (
              <li key={carrier.name} className={styles.logo}>
                <Image src={carrier.src} alt={carrier.alt} width={148} height={52} />
              </li>
            ))}
          </ul>
          <p className={styles.affiliation}>{SHOWCASE_TRUST.affiliation}</p>
        </div>
        </div>
      </div>
    </div>
  );
}
