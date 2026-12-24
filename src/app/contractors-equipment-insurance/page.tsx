import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("contractors-equipment-insurance");
export const metadata = page.metadata;
export default page.default;
