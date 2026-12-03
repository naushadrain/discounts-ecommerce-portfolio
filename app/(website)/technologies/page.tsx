import { StackLanding } from "@/components/sections/engineering/catalog";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/engineering.css";

export const metadata = pageMetadata(routes.technologies);
export default function Page() { return <StackLanding/>; }
