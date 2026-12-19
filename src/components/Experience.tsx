"use client";

import { ArrowRight } from "lucide-react";
import { useCallback, useState } from "react";
import { experience, type CaseStudy } from "@/data/portfolio";
import CaseStudyDrawer from "./CaseStudyDrawer";

export default function Experience() {
  const [open, setOpen] = useState<{ study: CaseStudy; company: string } | null>(null);
  const close = useCallback(() => setOpen(null), []);

  return (
    <>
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
                <ul className="mt-3 space-y-2 text-[15px] leading-relaxed">
                  {role.points.map((point) =>
                    point.caseStudy ? (
                      <li key={point.heading ?? point.text}>
                        <button
                          type="button"
                          aria-haspopup="dialog"
                          onClick={() => point.caseStudy && setOpen({ study: point.caseStudy, company: role.company })}
                          className="group/cs -mx-3 block w-[calc(100%+1.5rem)] rounded-lg px-3 py-2 text-left transition-colors hover:bg-white/[0.03]"
                        >
                          <span className="font-medium text-ink">{point.heading}. </span>
                          {point.text}
                          <span className="mt-1.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wide text-muted transition-colors group-hover/cs:text-ink">
                            Read case study
                            <ArrowRight
                              className="size-3 transition-transform group-hover/cs:translate-x-0.5"
                              aria-hidden
                            />
                          </span>
                        </button>
                      </li>
                    ) : (
                      <li key={point.heading ?? point.text}>
                        {point.heading && <span className="font-medium text-ink">{point.heading}. </span>}
                        {point.text}
                      </li>
                    ),
                  )}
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

      <CaseStudyDrawer
        project={open?.study ?? null}
        kicker={open ? `Work · ${open.company}` : ""}
        onClose={close}
      />
    </>
  );
}
