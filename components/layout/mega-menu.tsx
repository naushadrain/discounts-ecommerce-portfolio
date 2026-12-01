import Link from "next/link";
import {
  Boxes, BriefcaseBusiness, Building, ClipboardCheck, Cloud, CodeXml, Files,
  Factory, FlaskConical, Globe, Handshake, HeartPulse, Hospital, Landmark, LayoutTemplate,
  MessagesSquare, Pill, Plane, Plug, School, Settings, ShieldCheck, ShoppingCart, Smartphone,
  Sparkles, Store, Truck, Video, type LucideIcon,
} from "lucide-react";
import type { NavigationIcon, NavigationLink, NavigationMenu } from "@/types/navigation";

const icons: Record<NavigationIcon, LucideIcon> = {
  globe: Globe, smartphone: Smartphone, code: CodeXml, cart: ShoppingCart, plug: Plug,
  design: LayoutTemplate, sparkles: Sparkles, check: ClipboardCheck, cloud: Cloud,
  shield: ShieldCheck, messages: MessagesSquare, settings: Settings, video: Video,
  hospital: Hospital, files: Files, pill: Pill, flask: FlaskConical, building: Building,
  boxes: Boxes, store: Store, truck: Truck, heart: HeartPulse, school: School,
  landmark: Landmark, plane: Plane, factory: Factory, briefcase: BriefcaseBusiness,
  handshake: Handshake,
};

function MenuLink({ link, pathname, onSelect }: {
  link: NavigationLink;
  pathname: string;
  onSelect: () => void;
}) {
  const Icon = link.icon ? icons[link.icon] : null;
  const current = pathname === link.href && !link.fallback;
  return (
    <Link
      href={link.href}
      onNavigate={onSelect}
      aria-current={current ? "page" : undefined}
      className="flex gap-3 rounded-lg p-2.5 hover:bg-muted aria-[current=page]:bg-accent"
    >
      {Icon && <span className="grid size-8 shrink-0 place-items-center rounded-md bg-accent text-accent-foreground"><Icon aria-hidden="true" size={17} /></span>}
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-snug text-foreground">{link.label}</span>
        {link.description && <span className="mt-0.5 block text-sm leading-snug text-muted-foreground">{link.description}</span>}
      </span>
    </Link>
  );
}

export function MegaMenu({ menu, pathname, onSelect }: {
  menu: NavigationMenu;
  pathname: string;
  onSelect: () => void;
}) {
  const columns = menu.groups.length + Number(Boolean(menu.featured));
  return (
    <>
      <div className={columns === 3 ? "grid grid-cols-3 gap-5 p-5" : columns === 2 ? "grid grid-cols-2 gap-5 p-5" : "p-2"}>
        {menu.groups.map((group, index) => (
          <div key={group.title ?? index}>
            {group.title && <p className="mx-2.5 mb-2 border-b pb-2 text-sm font-bold text-foreground">{group.title}</p>}
            <ul>
              {group.links.map((link) => <li key={link.label}><MenuLink link={link} pathname={pathname} onSelect={onSelect} /></li>)}
            </ul>
          </div>
        ))}
        {menu.featured && (
          <div className="brand-dark flex flex-col items-start gap-4 self-start rounded-xl bg-(--brand-navy) p-5 text-(--brand-on-dark)">
            <div className="grid size-10 place-items-center rounded-lg bg-white/10 text-(--brand-highlight)">
              <HeartPulse aria-hidden="true" size={22} />
            </div>
            <p className="text-sm leading-relaxed text-(--brand-on-dark-muted)">{menu.featured.description}</p>
            <Link href={menu.featured.href} onNavigate={onSelect} className="text-sm font-semibold underline underline-offset-4 hover:text-(--brand-highlight)">
              {menu.featured.label}
            </Link>
          </div>
        )}
      </div>
      {menu.overview && (
        <div className="border-t bg-muted/45 px-5 py-3">
          <Link href={menu.overview.href} onNavigate={onSelect} className="inline-flex min-h-9 items-center rounded text-sm font-semibold text-primary hover:underline">
            {menu.overview.label}
          </Link>
        </div>
      )}
    </>
  );
}
