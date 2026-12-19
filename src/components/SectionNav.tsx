"use client";

import { useEffect, useState } from "react";
import { sections, type SectionId } from "@/data/portfolio";

// Brittany-style nav: the bar beside the section in view widens.
export default function SectionNav() {
  const [active, setActive] = useState<SectionId>("about");

  useEffect(() => {
    const els = sections
      .map(({ id }) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const visible = new Set<HTMLElement>();
    let frame = 0;

    // Active = the last on-screen section whose top has passed 45% of the
    // viewport; at the very bottom of the page it is always the last section.
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
        if (atBottom) {
          setActive(els[els.length - 1].id as SectionId);
          return;
        }
        const line = window.innerHeight * 0.45;
        let current: HTMLElement | undefined;
        for (const el of els) {
          if (visible.has(el) && el.getBoundingClientRect().top <= line) current = el;
        }
        if (current) setActive(current.id as SectionId);
      });
    };

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target as HTMLElement);
        else visible.delete(entry.target as HTMLElement);
      }
      update();
    });
    for (const el of els) observer.observe(el);
    window.addEventListener("scroll", update, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <nav aria-label="Sections" className="hidden lg:block">
      <ul className="mt-16 w-max">
        {sections.map(({ id, label }) => {
          const isActive = active === id;
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "true" : undefined}
                className="group flex items-center py-3"
              >
                <span
                  className={`mr-4 h-px transition-all duration-300 ease-out motion-reduce:transition-none ${
                    isActive ? "w-16 bg-ink" : "w-8 bg-muted group-hover:w-16 group-hover:bg-ink"
                  }`}
                />
                <span
                  className={`font-mono text-xs font-medium uppercase tracking-[0.2em] transition-colors ${
                    isActive ? "text-ink" : "text-muted group-hover:text-ink"
                  }`}
                >
                  {label}
                </span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
