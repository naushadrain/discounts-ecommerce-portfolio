"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { MegaMenu } from "@/components/layout/mega-menu";
import { primaryNavigation } from "@/config/navigation";
import { routes } from "@/constants";

const navItemStyle = "flex min-h-11 shrink-0 items-center gap-1 rounded-md px-2.5 text-sm font-semibold whitespace-nowrap text-foreground hover:bg-muted data-[active=true]:bg-accent data-[active=true]:text-accent-foreground 2xl:px-3";

function matches(pathname: string, href: string) {
  return pathname === href || (href !== "/" && pathname.startsWith(href + "/"));
}

export function DesktopNavigation() {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  return <NavigationItems key={pathname} pathname={pathname} />;
}

function NavigationItems({ pathname }: { pathname: string }) {
  const [menu, setMenu] = useState<{ id: string; pinned: boolean } | null>(null);
  const nav = useRef<HTMLElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const triggers = useRef<Record<string, HTMLButtonElement | null>>({});

  const cancelTimer = useCallback(() => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }, []);

  const close = useCallback(() => {
    cancelTimer();
    setMenu(null);
  }, [cancelTimer]);

  useEffect(() => {
    if (!menu) return;

    function onOutside(event: PointerEvent) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) close();
    }

    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || !menu) return;
      if (nav.current?.contains(document.activeElement)) {
        event.preventDefault();
        triggers.current[menu.id]?.focus();
      }
      close();
    }

    document.addEventListener("pointerdown", onOutside);
    document.addEventListener("keydown", onEscape);
    return () => {
      document.removeEventListener("pointerdown", onOutside);
      document.removeEventListener("keydown", onEscape);
    };
  }, [close, menu]);

  useEffect(() => cancelTimer, [cancelTimer]);

  return (
    <nav aria-label="Main navigation" ref={nav} className="hidden xl:block">
      <ul className="flex items-center gap-0.5">
        {primaryNavigation.map((item) => {
          if ("href" in item) {
            const active = matches(pathname, item.href);
            return (
              <li key={item.href} onPointerEnter={(event) => { if (event.pointerType === "mouse" && !menu?.pinned) close(); }}>
                <Link href={item.href} className={navItemStyle} data-active={active} aria-current={pathname === item.href ? "page" : undefined} onNavigate={close}>
                  {item.label}
                </Link>
              </li>
            );
          }

          const expanded = menu?.id === item.id;
          const compact = item.groups.length === 1;
          const active = item.id === "insights"
            ? [routes.blog, routes.caseStudies, routes.technologies, routes.architecture, routes.quality].some((href) => matches(pathname, href))
            : item.groups.some(({ links }) => links.some(({ href }) => matches(pathname, href)))
              || Boolean(item.overview && matches(pathname, item.overview.href));
          const panelId = `desktop-menu-${item.id}`;

          return (
            <li
              key={item.id}
              className={compact ? "relative" : undefined}
              onPointerEnter={(event) => {
                if (event.pointerType !== "mouse") return;
                cancelTimer();
                if (!menu?.pinned) setMenu({ id: item.id, pinned: false });
              }}
              onPointerLeave={(event) => {
                if (event.pointerType !== "mouse" || !expanded || menu.pinned) return;
                const itemElement = event.currentTarget;
                timer.current = setTimeout(() => {
                  if (!itemElement.contains(document.activeElement)) setMenu(null);
                }, 160);
              }}
              onBlur={(event) => {
                if (expanded && !event.currentTarget.contains(event.relatedTarget)) close();
              }}
            >
              <button
                ref={(node) => { triggers.current[item.id] = node; }}
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                data-active={active || expanded}
                className={navItemStyle + " cursor-pointer group"}
                onClick={() => {
                  cancelTimer();
                  setMenu(expanded && menu.pinned ? null : { id: item.id, pinned: true });
                }}
              >
                {item.label}
                <ChevronDown size={15} aria-hidden="true" className="transition-transform group-aria-expanded:rotate-180 motion-reduce:transition-none" />
              </button>
              <div
                id={panelId}
                inert={!expanded}
                aria-hidden={!expanded}
                data-open={expanded}
                className={`desktop-nav-panel absolute z-20 pt-2 ${compact
                  ? "right-0 top-full w-64"
                  : "inset-x-5 top-full mx-auto max-w-6xl"}`}
              >
                <div className="max-h-[calc(100dvh-8rem)] overflow-y-auto overscroll-contain rounded-xl border bg-popover shadow-xl">
                  <MegaMenu menu={item} pathname={pathname} onSelect={close} />
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
