import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("tool-die-mould-insurance");
export const metadata = page.metadata;
export default page.default;
