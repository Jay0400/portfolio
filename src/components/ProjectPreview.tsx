import Image from "next/image";
import type { CaseStudy } from "@/data/portfolio";
import ArchitectureDiagram from "./ArchitectureDiagram";

// Shows the real screenshot when `preview` is set in portfolio.ts,
// otherwise the project's animated architecture diagram.
export default function ProjectPreview({ project, compact = false }: { project: CaseStudy; compact?: boolean }) {
  if (project.preview) {
    return (
      <div className="relative size-full overflow-hidden bg-surface">
        <Image
          src={project.preview}
          alt={`${project.name} screenshot`}
          fill
          sizes={compact ? "440px" : "(max-width: 640px) 100vw, 640px"}
          className="object-cover"
        />
      </div>
    );
  }

  return (
    <div
      className="relative size-full overflow-hidden bg-surface"
      style={{
        backgroundImage:
          "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
        backgroundSize: "24px 24px",
      }}
    >
      <ArchitectureDiagram project={project} compact={compact} />
    </div>
  );
}
