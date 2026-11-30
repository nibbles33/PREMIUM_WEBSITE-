"use client";

import Image from "next/image";
import Link from "next/link";
import { useId, useRef, useState, type CSSProperties } from "react";
import {
  FAST_LANE_CATEGORIES,
  FAST_LANE_WINDOWS,
  OPENING_IMAGES,
  getConceptProduct,
  type FastLaneCategoryId,
} from "@/lib/quote/concept-d";
import {
  QUOTE_PHONE_DISPLAY,
  QUOTE_PHONE_HREF,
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

function productPhoto(category: FastLaneCategoryId) {
  if (
    category === "auto" ||
    category === "home" ||
    category === "business" ||
    category === "commercialAuto" ||
    category === "farm"
  ) {
    return getConceptProduct(category);
  }
  return null;
}

function acceptFile(file: File): string | null {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
  const typeOk = ALLOWED.has(file.type) || ["pdf", "jpg", "jpeg", "png", "webp", "heic", "heif"].includes(ext);
  if (!typeOk) return `${file.name} needs to be a PDF or a photo.`;
  if (file.size > MAX_BYTES) return `${file.name} is larger than 15 MB.`;
  return null;
}

/**
 * Renewal Fast Lane is a browser-only demonstration.
 * It never calls fetch, never writes storage, and never uploads the selected files.
 */
export default function FastLane({ preset, onBack }: FastLaneProps) {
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
  const [fileNote, setFileNote] = useState<string | null>(null);
  const [preview, setPreview] = useState<{ first: string; category: FastLaneCategoryId } | null>(null);

  function addFiles(list: FileList | File[]) {
    const incoming = Array.from(list);
    const next = [...files];
    let note: string | null = null;
    for (const file of incoming) {
      if (next.length >= MAX_FILES) {
        note = "You can attach up to 3 files in this preview.";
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

  function showPreview() {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = "Enter your first name.";
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) next.phone = "Enter a phone number with at least 10 digits.";
    if (preference === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
        next.email = "Email is required when email is the contact preference.";
      }
    }
    setErrors(next);
    if (Object.keys(next).length) return;
    setFiles([]);
    if (inputRef.current) inputRef.current.value = "";
    setPreview({ first: name.trim().split(/\s+/)[0] || name.trim(), category });
  }

  const photo = preview ? productPhoto(preview.category) : null;
  const image = photo
    ? {
        src: photo.image,
        alt: photo.alt,
        desktop: photo.desktopPosition,
        mobile: photo.mobilePosition,
      }
    : {
        src: "",
        alt: "",
        desktop: "50% 50%",
        mobile: "50% 50%",
      };

  if (preview) {
    return (
      <div className={styles.fastGrid}>
        <div
          className={`${styles.fastPhoto} ${photo ? "" : styles.neutral}`}
          style={
            photo
              ? ({
                  "--pos-d": image.desktop,
                  "--pos-m": image.mobile,
                } as CSSProperties)
              : undefined
          }
        >
          {photo ? (
            <Image src={image.src} alt={image.alt} fill priority sizes="(max-width: 799px) 100vw, 46vw" />
          ) : null}
          <div className={styles.scrim} />
          <div className={styles.visualCopy}>
            <p className={styles.badge}>Preview — not submitted</p>
            <h1 className={`${styles.display} ${styles.displayWide}`}>Thanks, {preview.first}.</h1>
            <p className={styles.lede}>
              This is a preview. Nothing was sent, and a broker has not received this request.
            </p>
          </div>
        </div>
        <div className={styles.fastForm}>
          <p className={styles.kicker} style={{ color: "#8a6d12" }}>
            What a real review would do
          </p>
          <ol className={styles.steps}>
            <li>
              <span className={styles.num}>01</span>
              <div>
                <strong>We would review your information.</strong>
                <span>A licensed broker would read what you chose to share.</span>
              </div>
            </li>
            <li>
              <span className={styles.num}>02</span>
              <div>
                <strong>We would explore suitable options.</strong>
                <span>That means comparing markets we already work with.</span>
              </div>
            </li>
            <li>
              <span className={styles.num}>03</span>
              <div>
                <strong>You would decide how to proceed.</strong>
                <span>Nothing is bound or changed without your approval.</span>
              </div>
            </li>
          </ol>
          <div className={styles.callout}>
            <div>
              <p className={styles.kicker}>Questions in the meantime?</p>
              <a href={QUOTE_PHONE_HREF}>{QUOTE_PHONE_DISPLAY}</a>
            </div>
          </div>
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
    <div className={styles.fastGrid}>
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
          <h1 className={`${styles.display} ${styles.displayWide}`}>Already insured? Let&apos;s make this easier.</h1>
          <p className={styles.lede}>
            Tell us how to reach you. A policy file is optional. This preview keeps everything in
            the browser and does not send it.
          </p>
        </div>
      </div>
      <div className={styles.fastForm}>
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
              onChange={(event) => setName(event.target.value)}
              aria-invalid={Boolean(errors.name)}
            />
            {errors.name ? <span className={styles.error} role="alert">{errors.name}</span> : null}
          </label>
          <label className={styles.field}>
            Phone *
            <input
              value={phone}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              onChange={(event) => setPhone(event.target.value)}
              aria-invalid={Boolean(errors.phone)}
            />
            {errors.phone ? <span className={styles.error} role="alert">{errors.phone}</span> : null}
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
          <div>
            <strong>Add your renewal or current policy</strong>
            <span>Optional · PDF or photos · up to 3 files</span>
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
          ) : (
            <p className={styles.fine}>No documents handy? You can still request a callback in a future live version.</p>
          )}
          {fileNote ? <p className={styles.error} role="alert">{fileNote}</p> : null}
        </div>
        <button type="button" className={styles.more} aria-expanded={more} onClick={() => setMore((open) => !open)}>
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
                <button type="button" className={styles.chip} aria-pressed={preference === "phone"} onClick={() => setPreference("phone")}>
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
                  onChange={(event) => setEmail(event.target.value)}
                  aria-invalid={Boolean(errors.email)}
                />
                {errors.email ? <span className={styles.error} role="alert">{errors.email}</span> : null}
              </label>
            ) : null}
          </div>
        ) : null}
        <button type="button" className={styles.submit} onClick={showPreview}>
          Request my insurance review →
        </button>
        <p className={styles.fine}>
          Preview only. Choosing this button does not send your name, phone, or files.{" "}
          <Link href={SHOWCASE_TRUST.privacyHref}>Privacy Policy</Link>
        </p>
      </div>
    </div>
  );
}
