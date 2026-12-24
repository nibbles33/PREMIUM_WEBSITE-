import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("vacant-building-insurance");
export const metadata = page.metadata;
export default page.default;
