import { handleRenewalUploadUrl } from "@/lib/quote/renewalUploadServer";

export const runtime = "nodejs";

export async function POST(request: Request) {
  return handleRenewalUploadUrl(request);
}
