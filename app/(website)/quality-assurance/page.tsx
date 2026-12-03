import { QualityGuide } from "@/components/sections/engineering/guides";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/engineering.css";

export const metadata = pageMetadata(routes.quality);
export default function Page() { return <QualityGuide/>; }
