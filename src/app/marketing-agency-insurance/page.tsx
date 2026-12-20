import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("marketing-agency-insurance");
export const metadata = page.metadata;
export default page.default;
