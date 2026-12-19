"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Lock, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import type { CaseStudy } from "@/data/portfolio";
import { lockScroll } from "@/lib/scroll";
import { GitHubIcon } from "./icons";
import ProjectPreview from "./ProjectPreview";

export default function CaseStudyDrawer({
  project,
  kicker,
  meta,
  onClose,
}: {
  project: CaseStudy | null;
  kicker: string;
  meta?: string;
  onClose: () => void;
}) {
  const reduce = useReducedMotion();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const open = project !== null;

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lockScroll(true);
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      window.removeEventListener("keydown", onKey);
      lockScroll(false);
      previous?.focus();
    };
  }, [open, onClose]);

  const slide = reduce ? { duration: 0 } : { type: "spring" as const, stiffness: 260, damping: 32 };

  return (
    <AnimatePresence>
      {project && (
        <div className="fixed inset-0 z-50">
          <motion.div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3 }}
            onClick={onClose}
            aria-hidden
          />
          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="case-study-title"
            className="absolute inset-y-0 right-0 flex w-full flex-col border-l border-white/8 bg-surface shadow-2xl shadow-black/60 sm:max-w-2xl"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={slide}
          >
            <div className="flex items-center justify-between border-b border-white/8 px-6 py-4 sm:px-8">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                {kicker}
              </span>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study"
                className="rounded-full border border-white/10 p-2 text-ink-2 transition-colors hover:border-white/25 hover:text-ink"
              >
                <X className="size-4" aria-hidden />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain px-6 py-8 [scrollbar-color:#2a2f38_transparent] [scrollbar-width:thin] sm:px-8">
              <h2 id="case-study-title" className="text-3xl font-bold tracking-tight text-ink sm:text-4xl">
                {project.name}
              </h2>
              <p className="mt-2 text-ink-2">{project.tagline}</p>
              <p className="mt-4 font-mono text-xs uppercase tracking-wide text-muted">
                {project.category}
                {meta && (
                  <>
                    <span className="mx-1.5">/</span> {meta}
                  </>
                )}
              </p>

              <div className={`mt-8 overflow-hidden rounded-xl border border-white/8 ${project.preview ? "aspect-[16/10]" : ""}`}>
                <ProjectPreview project={project} />
              </div>

              <DrawerBlock title="Problem">
                <p>{project.problem}</p>
              </DrawerBlock>

              {project.results && (
                <dl className="mt-10 grid grid-cols-3 gap-px overflow-hidden rounded-xl border border-white/8 bg-white/8">
                  {project.results.map((r) => (
                    <div key={r.label} className="bg-bg px-4 py-5">
                      <dt className="sr-only">{r.label}</dt>
                      <dd className="text-2xl font-bold tracking-tight text-ink sm:text-3xl">{r.value}</dd>
                      <dd className="mt-1 text-xs leading-snug text-ink-2">{r.label}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <DrawerBlock title="Architecture flow">
                <ol className="space-y-4">
                  {project.flow.map((step, i) => (
                    <li key={step.label} className="flex gap-4">
                      <span className="mt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                      <div>
                        <p className="font-medium text-ink">{step.label}</p>
                        <p className="text-sm">{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </DrawerBlock>

              <DrawerBlock title="What makes it work">
                <ul className="space-y-3">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex gap-3">
                      <span aria-hidden className="mt-[0.7em] h-px w-3 shrink-0 bg-muted" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </DrawerBlock>

              <DrawerBlock title="Tech stack">
                <ul className="flex flex-wrap gap-2">
                  {project.stack.map((s) => (
                    <li key={s} className="rounded-full border border-white/8 bg-bg px-3 py-1 font-mono text-xs text-ink-2">
                      {s}
                    </li>
                  ))}
                </ul>
              </DrawerBlock>

              <div className="mt-10 border-t border-white/8 pt-8">
                {project.repo ? (
                  <a
                    href={project.repo}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-bg px-6 py-3 text-sm font-medium text-ink transition-colors hover:border-white/25"
                  >
                    <GitHubIcon className="size-4" />
                    View on GitHub
                    <ArrowUpRight
                      className="size-4 text-ink-2 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden
                    />
                  </a>
                ) : (
                  <p className="inline-flex items-center gap-2 font-mono text-xs text-muted">
                    <Lock className="size-3.5" aria-hidden />
                    {project.repoNote ?? "Private repository"}
                  </p>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function DrawerBlock({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h3 className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-muted">{title}</h3>
      <div className="leading-relaxed">{children}</div>
    </section>
  );
}
