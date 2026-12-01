"use client";

import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateVisibility() {
      const scrollRange = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(window.scrollY > Math.min(240, scrollRange / 2));
    }

    updateVisibility();
    window.addEventListener("scroll", updateVisibility, { passive: true });
    window.addEventListener("resize", updateVisibility);
    return () => {
      window.removeEventListener("scroll", updateVisibility);
      window.removeEventListener("resize", updateVisibility);
    };
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      aria-label="Back to top"
      title="Back to top"
      onClick={() => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById("skip-to-content")?.focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: reduceMotion ? "instant" : "smooth" });
      }}
      className="fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1rem,env(safe-area-inset-bottom))] z-20 grid size-12 cursor-pointer place-items-center rounded-full border border-background/35 bg-primary text-primary-foreground shadow-lg transition-colors hover:bg-primary/90 motion-reduce:transition-none sm:right-6 sm:bottom-6"
    >
      <ArrowUp aria-hidden="true" size={21} />
    </button>
  );
}
