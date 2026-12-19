import { experience } from "@/data/portfolio";

export default function Experience() {
  return (
    <ol className="group/list space-y-12">
      {experience.map((role) => (
        <li key={`${role.company}-${role.period}`}>
          <article className="group relative grid gap-3 pb-1 transition-opacity duration-300 sm:grid-cols-8 sm:gap-8 md:gap-4 lg:group-hover/list:opacity-55 lg:hover:opacity-100!">
            <div
              aria-hidden
              className="absolute -inset-x-4 -inset-y-4 z-0 hidden rounded-xl border border-transparent transition duration-300 lg:-inset-x-6 lg:block lg:group-hover:border-white/10 lg:group-hover:bg-white/[0.025] lg:group-hover:shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] lg:group-hover:backdrop-blur-sm"
            />
            <p className="z-10 mt-1 font-mono text-xs uppercase tracking-wide text-muted sm:col-span-2">
              {role.period}
            </p>
            <div className="z-10 sm:col-span-6">
              <h3 className="font-medium leading-snug text-ink">
                {role.title} <span className="text-ink-2">·</span> {role.company}
              </h3>
              <ul className="mt-3 space-y-3 text-[15px] leading-relaxed">
                {role.points.map((point) => (
                  <li key={point.heading ?? point.text}>
                    {point.heading && <span className="font-medium text-ink">{point.heading}. </span>}
                    {point.text}
                  </li>
                ))}
              </ul>
              <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
                {role.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-white/8 bg-surface px-3 py-1 font-mono text-[11px] text-ink-2"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
