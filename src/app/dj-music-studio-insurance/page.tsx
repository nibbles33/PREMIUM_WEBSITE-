import { createPilotCommercialPageExports } from "@/lib/createPilotCommercialPage";

const page = createPilotCommercialPageExports("dj-music-studio-insurance");
export const metadata = page.metadata;
export default page.default;
