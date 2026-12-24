import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("winery-brewery-distillery-insurance");
export const metadata = page.metadata;
export default page.default;
