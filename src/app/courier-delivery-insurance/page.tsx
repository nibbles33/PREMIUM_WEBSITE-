import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("courier-delivery-insurance");
export const metadata = page.metadata;
export default page.default;
