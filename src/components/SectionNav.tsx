"use client";

import { useEffect, useState } from "react";
import { sections, type SectionId } from "@/data/portfolio";

// Brittany-style nav: the bar beside the section in view widens.
export default function SectionNav() {
  const [active, setActive] = useState<SectionId>("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    for (const { id } of sections) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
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
