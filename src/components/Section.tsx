import type { ReactNode } from "react";

// Each right-column section. On small screens the heading sticks to the top
// while you scroll through that section; on desktop it is a quiet label.
export default function Section({
  id,
  label,
  index,
  children,
}: {
  id: string;
  label: string;
  index: number;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-label={label} className="mb-24 scroll-mt-16 md:mb-32 lg:mb-40 lg:scroll-mt-24">
      <div className="sticky top-0 z-20 -mx-6 mb-6 bg-bg/80 px-6 py-5 backdrop-blur md:-mx-12 md:px-12 lg:static lg:mx-0 lg:mb-10 lg:bg-transparent lg:px-0 lg:py-0 lg:backdrop-blur-none">
        <h2 className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-ink lg:text-muted">
          <span className="text-muted">{String(index).padStart(2, "0")}</span>
          {label}
        </h2>
      </div>
      {children}
    </section>
  );
}
