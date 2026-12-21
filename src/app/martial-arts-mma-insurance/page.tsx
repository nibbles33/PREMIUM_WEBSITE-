import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("martial-arts-mma-insurance");
export const metadata = page.metadata;
export default page.default;
