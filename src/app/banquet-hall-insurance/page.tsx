import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("banquet-hall-insurance");
export const metadata = page.metadata;
export default page.default;
