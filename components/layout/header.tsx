import { Suspense } from "react";
import Link from "next/link";
import { startProject } from "@/config/navigation";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/shared/logo";
import { DesktopNavigation } from "@/components/layout/desktop-navigation";
import { MobileMenu } from "@/components/layout/mobile-menu";
import { Navigation } from "@/components/layout/navigation";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { TopBar } from "@/components/layout/top-bar";
import { ContactDetails } from "@/components/layout/footer-contact";
import { SocialLinks } from "@/components/shared/social-links";

export function Header() {
  return (
    <>
      <TopBar />
      <Navigation>
        <Container wide>
          <div className="flex h-18 items-center justify-between gap-3">
            <Logo />
            <Suspense><DesktopNavigation /></Suspense>
            <div className="flex shrink-0 items-center gap-2">
              <ThemeToggle />
              <Link href={startProject.href} className="brand-button hidden xl:inline-flex">{startProject.label}</Link>
              <Suspense>
                <MobileMenu>
                  <ContactDetails />
                  <SocialLinks />
                </MobileMenu>
              </Suspense>
            </div>
          </div>
        </Container>
      </Navigation>
    </>
  );
}
