import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("catering-insurance");
export const metadata = page.metadata;
export default page.default;
