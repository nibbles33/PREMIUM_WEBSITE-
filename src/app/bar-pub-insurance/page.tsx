import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("bar-pub-insurance");
export const metadata = page.metadata;
export default page.default;
