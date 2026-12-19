import Image from "next/image";
import type { CaseStudy } from "@/data/portfolio";

// Shows the real screenshot when `preview` is set in portfolio.ts,
// otherwise a clean architecture card drawn from the project's flow.
export default function ProjectPreview({ project, compact = false }: { project: CaseStudy; compact?: boolean }) {
  if (project.preview) {
    return (
      <div className="relative size-full overflow-hidden bg-surface">
        <Image
          src={project.preview}
          alt={`${project.name} screenshot`}
          fill
          sizes={compact ? "360px" : "(max-width: 640px) 100vw, 560px"}
          className="object-cover"
        />
      </div>
    );
  }

  const steps = compact ? project.flow.slice(0, 4) : project.flow;

  return (
    <div
      className="relative flex size-full flex-col overflow-hidden bg-surface p-5"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted">Architecture</span>
        <span className="flex gap-1.5" aria-hidden>
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/15" />
          <span className="size-1.5 rounded-full bg-white/15" />
        </span>
      </div>
      <p className="mt-2 text-lg font-semibold tracking-tight text-ink">{project.name}</p>

      <ol className={`relative mt-4 flex flex-1 flex-col justify-center ${compact ? "gap-1.5" : "gap-2.5"}`}>
        <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-px bg-white/10" />
        {steps.map((step, i) => (
          <li key={step.label} className="relative flex items-center gap-3">
            <span className="z-10 flex size-[23px] shrink-0 items-center justify-center rounded-full border border-white/12 bg-bg font-mono text-[10px] text-ink-2">
              {i + 1}
            </span>
            <span className="truncate rounded-md border border-white/8 bg-bg/70 px-2.5 py-1 text-xs text-ink">
              {step.label}
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
