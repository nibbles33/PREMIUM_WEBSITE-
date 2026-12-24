import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("insulation-contractors-insurance");
export const metadata = page.metadata;
export default page.default;
