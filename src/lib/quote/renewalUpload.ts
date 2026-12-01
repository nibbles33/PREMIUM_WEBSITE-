import { QUOTE_HELP_PHONE_DISPLAY } from "./submit";

export const RENEWAL_MAX_FILES = 3;
export const RENEWAL_MAX_BYTES = 10 * 1024 * 1024;
export const RENEWAL_UPLOAD_WINDOW_MS = 30 * 60 * 1000;
export const RENEWAL_UPLOAD_TIMEOUT_MS = 20_000;
export const CRM_FUNCTIONS_BASE =
  "https://ecoravqvdqtzzdmukweh.supabase.co";

export const RENEWAL_ALLOWED_TYPES = [
  "application/pdf",
  "image/jpeg",
  "image/png",
] as const;

export const RENEWAL_UPLOAD_HEADING =
  "Upload your policy or renewal documents (optional)";
export const RENEWAL_UPLOAD_HELPER =
  "Your current policy or renewal notice helps us prepare accurate options for you. PDF, JPG or PNG, up to 3 files, 10 MB each.";
export const RENEWAL_CONSENT_TEXT =
  "I consent to Premium Insurance Brokers storing these documents, which may contain personal information, to review my insurance coverage.";
export const RENEWAL_CONSENT_BLOCK =
  "Please confirm your consent to upload documents, or remove the files.";
export const RENEWAL_PARTIAL_MESSAGE =
  "Some documents couldn't be uploaded. You can email them to your broker or call 226-782-6000.";
export const RENEWAL_GENERIC_ERROR = `We couldn't upload your documents. You can email them to your broker or call ${QUOTE_HELP_PHONE_DISPLAY}.`;
export const RENEWAL_SHARE_LINE =
  "To share your policy or renewal documents, call 226-782-6000 or email your broker.";

const FILE_ID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export type RenewalFileMeta = {
  name: string;
  size: number;
  type: string;
};

export type RenewalUploadSlot = {
  fileId: string;
  name: string;
  uploadUrl: string;
};

export type RenewalUploadLead = {
  id: string;
  name: string;
  createdAt: number;
  entry: string | null;
};

export function renewalFileSelectionError(
  files: RenewalFileMeta[],
): string | null {
  if (files.length > RENEWAL_MAX_FILES) return "You can upload up to 3 files.";
  for (const file of files) {
    if (!Number.isFinite(file.size) || file.size > RENEWAL_MAX_BYTES) {
      return "Each file must be 10 MB or less.";
    }
    if (
      !RENEWAL_ALLOWED_TYPES.includes(
        file.type as (typeof RENEWAL_ALLOWED_TYPES)[number],
      )
    ) {
      return "Please upload a PDF, JPG, or PNG.";
    }
  }
  return null;
}

export function renewalConsentError(
  fileCount: number,
  consented: boolean,
): string | null {
  if (fileCount > 0 && !consented) return RENEWAL_CONSENT_BLOCK;
  return null;
}

export function isRecentFastLaneLead(
  lead: RenewalUploadLead | null,
  now: number,
): boolean {
  if (!lead || lead.entry !== "fast-lane") return false;
  if (!Number.isFinite(lead.createdAt)) return false;
  const age = now - lead.createdAt;
  return age >= -60_000 && age <= RENEWAL_UPLOAD_WINDOW_MS;
}

export function renewalConfirmation(input: {
  confirmed: number;
  attempted: number;
}): { received: string | null; partial: string | null } {
  const confirmed = Math.max(0, input.confirmed);
  const partial =
    input.attempted > 0 && confirmed < input.attempted
      ? RENEWAL_PARTIAL_MESSAGE
      : null;
  return {
    received: confirmed > 0 ? `Documents received: ${confirmed}` : null,
    partial,
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  const mb = bytes / (1024 * 1024);
  return `${mb >= 10 ? Math.round(mb) : mb.toFixed(1)} MB`;
}

export function renewalUploadsAllowed(env: {
  vercelEnv?: string;
  uploadEnabled?: string;
}): boolean {
  return env.vercelEnv === "production" && env.uploadEnabled === "true";
}

export function safeUploadSlots(value: unknown): RenewalUploadSlot[] | null {
  if (!value || typeof value !== "object") return null;
  const uploads = (value as { uploads?: unknown }).uploads;
  if (!Array.isArray(uploads)) return null;
  const slots: RenewalUploadSlot[] = [];
  for (const item of uploads) {
    if (!item || typeof item !== "object") return null;
    const slot = item as { fileId?: unknown; name?: unknown; uploadUrl?: unknown };
    if (typeof slot.fileId !== "string" || !FILE_ID_RE.test(slot.fileId)) return null;
    if (typeof slot.name !== "string" || !slot.name.trim()) return null;
    if (typeof slot.uploadUrl !== "string" || !slot.uploadUrl.startsWith("https://")) {
      return null;
    }
    slots.push({
      fileId: slot.fileId,
      name: slot.name,
      uploadUrl: slot.uploadUrl,
    });
  }
  return slots;
}

export function confirmedFromComplete(value: unknown): {
  confirmed: number;
  failed: number;
} | null {
  if (!value || typeof value !== "object") return null;
  const body = value as { ok?: unknown; results?: unknown };
  if (body.ok !== true || !Array.isArray(body.results)) return null;
  let confirmed = 0;
  let failed = 0;
  for (const item of body.results) {
    if (item && typeof item === "object" && (item as { success?: unknown }).success === true) {
      confirmed += 1;
    } else {
      failed += 1;
    }
  }
  return { confirmed, failed };
}

export function clientIpFromRequest(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() || "unknown";
  return request.headers.get("x-real-ip") || "unknown";
}

export function isSafeCompleteFile(file: {
  fileId?: unknown;
  name?: unknown;
}): file is { fileId: string; name: string } {
  if (typeof file.fileId !== "string" || !FILE_ID_RE.test(file.fileId)) return false;
  if (typeof file.name !== "string") return false;
  const name = file.name.trim();
  if (!name || name.length > 180) return false;
  if (name.includes("/") || name.includes("\\") || name.includes("..")) return false;
  return true;
}

export async function putRenewalFile(input: {
  uploadUrl: string;
  body: Blob;
  type: string;
  onProgress: (pct: number) => void;
}): Promise<void> {
  if (typeof XMLHttpRequest === "undefined") {
    throw new Error("upload failed");
  }
  await new Promise<void>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", input.uploadUrl);
    xhr.setRequestHeader("Content-Type", input.type);
    xhr.upload.onprogress = (event) => {
      if (!event.lengthComputable || event.total <= 0) return;
      input.onProgress(Math.min(100, Math.round((event.loaded / event.total) * 100)));
    };
    xhr.onload = () => {
      if (xhr.status >= 200 && xhr.status < 300) {
        input.onProgress(100);
        resolve();
        return;
      }
      reject(new Error("upload failed"));
    };
    xhr.onerror = () => reject(new Error("upload failed"));
    xhr.onabort = () => reject(new Error("upload failed"));
    xhr.send(input.body);
  });
}

async function readJson(response: Response): Promise<unknown> {
  try {
    return await response.json();
  } catch {
    return null;
  }
}

export async function uploadRenewalFiles(input: {
  requestId: string;
  files: Array<{ key: string; name: string; size: number; type: string; body: Blob }>;
  fetchImpl?: typeof fetch;
  putFile?: (args: {
    uploadUrl: string;
    body: Blob;
    type: string;
    onProgress: (pct: number) => void;
  }) => Promise<void>;
  onProgress?: (key: string, pct: number) => void;
  onFailed?: (key: string) => Promise<"retry" | "skip">;
}): Promise<{ confirmed: number; failed: number }> {
  const fetchImpl = input.fetchImpl ?? fetch;
  const putFile = input.putFile ?? putRenewalFile;
  const attempted = input.files.length;
  if (attempted === 0) return { confirmed: 0, failed: 0 };

  const urlResponse = await fetchImpl("/api/renewal-upload-url", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_id: input.requestId,
      files: input.files.map((file) => ({
        name: file.name,
        size: file.size,
        type: file.type,
      })),
    }),
  });
  const urlBody = await readJson(urlResponse);
  const slots = urlResponse.ok ? safeUploadSlots(urlBody) : null;
  if (!slots || slots.length !== input.files.length) {
    return { confirmed: 0, failed: attempted };
  }

  const ready: Array<{ fileId: string; name: string }> = [];
  for (let index = 0; index < input.files.length; index += 1) {
    const file = input.files[index];
    const slot = slots[index];
    let uploaded = false;
    while (!uploaded) {
      try {
        await putFile({
          uploadUrl: slot.uploadUrl,
          body: file.body,
          type: file.type,
          onProgress: (pct) => input.onProgress?.(file.key, pct),
        });
        uploaded = true;
        ready.push({ fileId: slot.fileId, name: slot.name });
      } catch {
        const choice = input.onFailed ? await input.onFailed(file.key) : "skip";
        if (choice !== "retry") break;
      }
    }
  }

  if (ready.length === 0) return { confirmed: 0, failed: attempted };

  const completeResponse = await fetchImpl("/api/renewal-upload-complete", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      request_id: input.requestId,
      files: ready.map((file) => ({ fileId: file.fileId, name: file.name })),
    }),
  });
  const completeBody = await readJson(completeResponse);
  if (!completeResponse.ok || !completeBody || typeof completeBody !== "object") {
    return { confirmed: 0, failed: attempted };
  }
  const confirmed = Number((completeBody as { confirmed?: unknown }).confirmed);
  if (!Number.isFinite(confirmed) || confirmed < 0) {
    return { confirmed: 0, failed: attempted };
  }
  return {
    confirmed,
    failed: Math.max(0, attempted - confirmed),
  };
}
