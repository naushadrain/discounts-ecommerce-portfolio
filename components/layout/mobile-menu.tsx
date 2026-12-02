"use client";

import { Dialog } from "@base-ui/react/dialog";
import { ChevronDown, Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import { primaryNavigation, startProject } from "@/config/navigation";
import type { NavigationLink } from "@/types/navigation";

export function MobileMenu({ children }: { children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, "") || "/";
  return <MobileDrawer key={pathname} pathname={pathname}>{children}</MobileDrawer>;
}

function MobileDrawer({ pathname, children }: { pathname: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 80rem)");
    function closeOnDesktop() {
      if (desktop.matches) setOpen(false);
    }
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  function renderLink(link: NavigationLink, className: string) {
    return (
      <Link
        href={link.href}
        aria-current={pathname === link.href && !link.fallback ? "page" : undefined}
        onNavigate={() => setOpen(false)}
        className={className}
      >
        {link.label}
      </Link>
    );
  }

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Open navigation" className="header-icon-button xl:hidden">
        <Menu aria-hidden="true" size={22} />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-40 bg-black/55 transition-opacity duration-200 data-ending-style:opacity-0 data-starting-style:opacity-0 motion-reduce:transition-none" />
        <Dialog.Popup className="fixed inset-y-0 right-0 z-50 flex w-full max-w-sm flex-col bg-card text-foreground shadow-xl transition-transform duration-200 data-ending-style:translate-x-full data-starting-style:translate-x-full motion-reduce:transition-none">
          <div className="flex shrink-0 items-center justify-between gap-4 border-b px-5 py-3">
            <Dialog.Title className="font-heading text-lg font-bold">Navigation</Dialog.Title>
            <Dialog.Close aria-label="Close navigation" className="header-icon-button">
              <X aria-hidden="true" size={22} />
            </Dialog.Close>
          </div>
          <div className="grow overflow-y-auto overscroll-contain px-5 py-3">
            <nav aria-label="Mobile navigation">
              <ul className="divide-y">
                {primaryNavigation.map((item) => (
                  <li key={item.label}>
                    {"href" in item ? renderLink(item, "mobile-nav-item") : (
                      <details name="mobile-navigation" className="group">
                        <summary className="mobile-nav-item cursor-pointer list-none justify-between [&::-webkit-details-marker]:hidden">
                          {item.label}
                          <ChevronDown aria-hidden="true" size={17} className="transition-transform group-open:rotate-180 motion-reduce:transition-none" />
                        </summary>
                        <div className="pb-3 pl-3">
                          {item.groups.map((group, index) => (
                            <div key={group.title ?? index} className="border-l pl-3">
                              {group.title && <p className="px-2 pt-3 text-sm font-semibold text-muted-foreground">{group.title}</p>}
                              <ul>
                                {group.links.map((link) => (
                                  <li key={link.label}>{renderLink(link, "mobile-nav-item text-sm")}</li>
                                ))}
                              </ul>
                            </div>
                          ))}
                          {item.overview && renderLink(item.overview, "mobile-nav-item mt-2 text-sm text-primary")}
                        </div>
                      </details>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
            <div className="mt-4 space-y-5">{children}</div>
          </div>
          <div className="shrink-0 border-t bg-card px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))]">
            {renderLink(startProject, "brand-button w-full justify-center")}
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
