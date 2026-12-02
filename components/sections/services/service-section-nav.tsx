"use client";

import { useEffect, useState } from "react";
import { Container } from "@/components/shared/container";

const sections = ["Overview", "Capabilities", "Technologies", "Industries", "Process", "Benefits", "FAQs"];

export function ServiceSectionNav() {
  const [active, setActive] = useState("");
  useEffect(() => {
    const targets = sections.flatMap(label => {
      const element = document.getElementById(label.toLowerCase());
      return element ? [element] : [];
    });
    // Track the reading line below the header and section navigation.
    const update = () => {
      const boundary = Number.parseFloat(getComputedStyle(targets[0]).scrollMarginTop) + 4;
      setActive(targets.filter(el => el.getBoundingClientRect().top <= boundary).at(-1)?.id ?? "");
    };
    if (!targets.length) return;
    let frame = 0;
    const schedule = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => { frame = 0; update(); });
    };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);
  return <nav className="service-jumps" aria-label="On this page"><Container><ul>
    {sections.map(label => <li key={label}><a href={"#" + label.toLowerCase()} aria-current={active === label.toLowerCase() ? "location" : undefined}>{label}</a></li>)}
  </ul></Container></nav>;
}
