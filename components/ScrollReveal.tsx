"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

// Fades each section's content up into view as you scroll, matching
// AnimatedSection on the home page (0.6 s, 24 px, ease-out). The first
// section on each page (the hero) is left alone, as is anything already
// on screen when the page loads. Skipped for reduced-motion users.
export default function ScrollReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const sections = Array.from(
      document.querySelectorAll<HTMLElement>("main section"),
    ).slice(1);

    const targets = sections.flatMap((section) =>
      Array.from(section.children).filter(
        (child): child is HTMLElement =>
          child instanceof HTMLElement &&
          !child.className.includes("absolute") &&
          child.getBoundingClientRect().top > window.innerHeight,
      ),
    );

    for (const target of targets) {
      target.classList.add("reveal");
    }

    // Reveal anything whose top has come into view, including content a
    // fast scroll or a jump (End key, back button) skipped past.
    let frame = 0;
    const check = () => {
      frame = 0;
      const limit = window.innerHeight * 0.95;
      for (const target of targets) {
        if (
          !target.classList.contains("reveal-visible") &&
          target.getBoundingClientRect().top < limit
        ) {
          target.classList.add("reveal-visible");
        }
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      for (const target of targets) {
        target.classList.remove("reveal", "reveal-visible");
      }
    };
  }, [pathname]);

  return null;
}
