"use client";

import { Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useId, useRef, useState, type CSSProperties } from "react";
import {
  CONFIRM_STEPS,
  FAST_LANE_CATEGORIES,
  FAST_LANE_WINDOWS,
  OPENING_IMAGES,
  QUOTE_PREVIEW_MODE,
  confirmationPhoto,
  fastLaneCopy,
  fastLaneHeadline,
  formatPhone,
  isValidPhone,
  type FastLaneCategoryId,
} from "@/lib/quote/concept-d";
import {
  QUOTE_PHONE_DISPLAY,
  QUOTE_PHONE_HREF,
  SHOWCASE_CARRIERS,
  SHOWCASE_TRUST,
} from "@/lib/quote/showcase";
import styles from "./concept-d.module.css";

const MAX_FILES = 3;
const MAX_BYTES = 15 * 1024 * 1024;
const ALLOWED = new Set([
  "application/pdf",
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/heic",
  "image/heif",
]);

type FastLaneProps = {
  preset: FastLaneCategoryId;
  onBack: () => void;
};

function acceptFile(file: File): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const typeOk =
    ALLOWED.has(file.type) ||
    ["pdf", "jpg", "jpeg", "png", "webp", "heic", "heif"].includes(ext);
  if (!typeOk) return `${file.name} needs to be a PDF or a photo.`;
  if (file.size > MAX_BYTES) return `${file.name} is larger than 15 MB.`;
  return null;
}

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
 * Renewal Fast Lane is a browser-only demonstration in every mode.
 * QUOTE_PREVIEW_MODE changes wording only. This component never calls fetch,
 * never writes storage, and never uploads the selected files.
 */
export default function FastLane({ preset, onBack }: FastLaneProps) {
  const copy = fastLaneCopy();
  const fileId = useId();
  const inputRef = useRef<HTMLInputElement>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [category, setCategory] = useState<FastLaneCategoryId>(preset);
  const [windowId, setWindowId] = useState("unsure");
  const [preference, setPreference] = useState<"phone" | "email">("phone");
  const [more, setMore] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [attempted, setAttempted] = useState(false);
  const [fileNote, setFileNote] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ first: string; category: FastLaneCategoryId } | null>(
    null,
  );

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

  function addFiles(list: FileList | File[]) {
    const incoming = Array.from(list);
    const next = [...files];
    let note: string | null = null;
    for (const file of incoming) {
      if (next.length >= MAX_FILES) {
        note = copy.fileLimit;
        break;
      }
      const problem = acceptFile(file);
      if (problem) {
        note = problem;
        continue;
      }
      if (next.some((item) => item.name === file.name && item.size === file.size)) continue;
      next.push(file);
    }
    setFiles(next);
    setFileNote(note);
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

  function showPreview() {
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
    setAttempted(true);
    setErrors(next);
    if (Object.keys(next).length) return;
    setFiles([]);
    if (inputRef.current) inputRef.current.value = "";
    setPreview({ first: name.trim().split(/\s+/)[0] || name.trim(), category });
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
                  onClick={() => setCategory(item.id)}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div
          className={styles.drop}
          onDragOver={(event) => event.preventDefault()}
          onDrop={(event) => {
            event.preventDefault();
            addFiles(event.dataTransfer.files);
          }}
        >
          <div className={styles.dropCopy}>
            <strong>Add your renewal or current policy</strong>
            <span>Optional · PDF or photos · up to 3 files</span>
            {files.length ? null : <p className={styles.fine}>{copy.uploadHelper}</p>}
          </div>
          <button type="button" className={styles.fileBtn} onClick={() => inputRef.current?.click()}>
            Choose files
          </button>
          <input
            ref={inputRef}
            id={fileId}
            type="file"
            multiple
            accept="application/pdf,image/*"
            hidden
            onChange={(event) => {
              if (event.target.files) addFiles(event.target.files);
            }}
          />
          {files.length ? (
            <ul className={styles.fileList}>
              {files.map((file) => (
                <li key={`${file.name}-${file.size}`}>
                  <span>{file.name}</span>
                  <button
                    type="button"
                    className={styles.textBtn}
                    onClick={() => setFiles((current) => current.filter((item) => item !== file))}
                  >
                    Remove
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
          {fileNote ? (
            <p className={styles.error} role="alert">
              {fileNote}
            </p>
          ) : null}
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
                    onClick={() => setWindowId(item.id)}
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
                    syncField("email", null);
                  }}
                >
                  Phone
                </button>
                <button
                  type="button"
                  className={styles.chip}
                  aria-pressed={preference === "email"}
                  onClick={() => setPreference("email")}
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
        <div className={styles.submitBar}>
          <button type="button" className={styles.submit} onClick={showPreview}>
            Request my insurance review →
          </button>
          <p className={styles.fine}>
            {QUOTE_PREVIEW_MODE ? (
              <span className={styles.previewLabel}>Preview</span>
            ) : null}
            {copy.submitNote} <Link href={SHOWCASE_TRUST.privacyHref}>Privacy Policy</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
