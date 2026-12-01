import type { ReactNode } from "react";
import Link from "next/link";
import {
  Boxes, BriefcaseBusiness, Building, ClipboardCheck, Cloud, CodeXml, Factory,
  Files, FlaskConical, Globe, Handshake, HeartPulse, Hospital, Landmark, LayoutTemplate,
  MessagesSquare, Pill, Plane, Plug, School, Settings, ShieldCheck, ShoppingCart,
  Smartphone, Sparkles, Store, Truck, Video, type LucideIcon,
} from "lucide-react";
import type { NavigationIcon } from "@/types/navigation";

const icons: Record<NavigationIcon, LucideIcon> = {
  globe: Globe, smartphone: Smartphone, code: CodeXml, cart: ShoppingCart, plug: Plug,
  design: LayoutTemplate, sparkles: Sparkles, check: ClipboardCheck, cloud: Cloud,
  shield: ShieldCheck, messages: MessagesSquare, settings: Settings, video: Video,
  hospital: Hospital, files: Files, pill: Pill, flask: FlaskConical, building: Building,
  boxes: Boxes, store: Store, truck: Truck, heart: HeartPulse, school: School,
  landmark: Landmark, plane: Plane, factory: Factory, briefcase: BriefcaseBusiness,
  handshake: Handshake,
};

export function HomeIcon({ name, size = 22 }: { name: NavigationIcon; size?: number }) {
  const Icon = icons[name];
  return <Icon aria-hidden="true" size={size} strokeWidth={1.7} />;
}

export function HomeHeading({ id, label, title, children, dark = false }: {
  id: string; label: string; title: string; children?: ReactNode; dark?: boolean;
}) {
  return (
    <div className="home-heading-reveal max-w-2xl">
      <p className={`home-eyebrow ${dark ? "text-(--brand-highlight)" : "text-primary"}`}>{label}</p>
      <h2 id={id} className={`mt-3 text-[clamp(2rem,4vw,3.375rem)] leading-[1.07] font-bold tracking-[-0.045em] ${dark ? "text-white" : ""}`}>{title}</h2>
      {children && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${dark ? "text-(--brand-on-dark-muted)" : "text-muted-foreground"}`}>{children}</p>}
    </div>
  );
}

export function HomeLink({ href, children, variant = "text", label }: {
  href: string; children: ReactNode; variant?: "text" | "primary" | "outline" | "dark"; label?: string;
}) {
  const styles = {
    text: "inline-flex min-h-11 items-center font-semibold text-primary underline decoration-current/35 underline-offset-4 hover:decoration-current",
    primary: "brand-button justify-center sm:px-5",
    outline: "inline-flex min-h-11 items-center justify-center rounded-lg border border-input px-4 text-sm font-bold text-foreground hover:bg-muted sm:px-5",
    dark: "inline-flex min-h-11 items-center justify-center rounded-lg border border-white/35 px-4 text-sm font-bold text-white hover:bg-white/10 sm:px-5",
  };
  return <Link href={href} aria-label={label} className={styles[variant]}>{children}</Link>;
}
