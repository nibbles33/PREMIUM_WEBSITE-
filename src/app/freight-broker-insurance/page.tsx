import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("freight-broker-insurance");
export const metadata = page.metadata;
export default page.default;
