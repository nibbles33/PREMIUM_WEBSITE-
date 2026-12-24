import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("cleaning-janitorial-insurance");
export const metadata = page.metadata;
export default page.default;
