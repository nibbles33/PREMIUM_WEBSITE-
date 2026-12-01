import { handleRenewalUploadComplete } from "@/lib/quote/renewalUploadServer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleRenewalUploadComplete(request);
}
