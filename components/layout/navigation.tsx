"use client";

import { useEffect, useState, type ReactNode } from "react";

export function Navigation({ children }: { children: ReactNode }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function syncShadow() {
      setScrolled(window.scrollY > 8);
    }

    syncShadow();
    window.addEventListener("scroll", syncShadow, { passive: true });
    return () => window.removeEventListener("scroll", syncShadow);
  }, []);

  return (
    <header className="sticky top-0 z-30 border-b bg-card transition-shadow duration-200 data-[scrolled=true]:shadow-md motion-reduce:transition-none dark:bg-background" data-scrolled={scrolled}>
      {children}
    </header>
  );
}
