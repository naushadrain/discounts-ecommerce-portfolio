import { HealthcareLanding } from "@/components/sections/healthcare/healthcare-landing";
import { pageMetadata } from "@/config/seo";
import { routes } from "@/constants";
import "@/styles/services.css";
import "@/styles/healthcare.css";

export const metadata = pageMetadata(routes.healthcare);

export default function HealthcarePage() {
  return <HealthcareLanding/>;
}
