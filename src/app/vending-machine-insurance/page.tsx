import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("vending-machine-insurance");
export const metadata = page.metadata;
export default page.default;
