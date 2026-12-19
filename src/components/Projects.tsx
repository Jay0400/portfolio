"use client";

import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useCallback, useState, type PointerEvent } from "react";
import { projects, type Project } from "@/data/portfolio";
import { useCanHover } from "@/lib/useCanHover";
import CaseStudyDrawer from "./CaseStudyDrawer";
import ProjectPreview from "./ProjectPreview";

const CARD_W = 440;
const CARD_H = 267;
const GAP = 48;

function statusText(project: Project) {
  return project.statusNote ? `${project.status} · ${project.statusNote}` : project.status;
}

export default function Projects() {
  const canHover = useCanHover();
  const reduce = useReducedMotion();
  const [hovered, setHovered] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const spring = { stiffness: 260, damping: 28, mass: 0.6 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  // Card hangs below the pointer so the hovered title stays readable; it moves
  // above the pointer near the bottom of the screen and stays inside the width.
  const left = useTransform(sx, (x) => {
    if (typeof window === "undefined") return x;
    return Math.min(Math.max(x - CARD_W / 3, 16), window.innerWidth - CARD_W - 24);
  });
  const top = useTransform(sy, (y) => {
    if (typeof window === "undefined") return y;
    return y + GAP + CARD_H > window.innerHeight - 16 ? y - GAP - CARD_H : y + GAP;
  });

  const onMove = (e: PointerEvent<HTMLUListElement>) => {
    if (e.pointerType !== "mouse") return;
    if (hovered === null) {
      // Start at the pointer instead of flying in from the corner.
      mx.jump(e.clientX);
      my.jump(e.clientY);
      sx.jump(e.clientX);
      sy.jump(e.clientY);
    }
    mx.set(e.clientX);
    my.set(e.clientY);
  };

  const close = useCallback(() => setOpenIndex(null), []);
  const showPreview = canHover && !reduce && hovered !== null && openIndex === null;

  return (
    <>
      <ul
        className="group/list border-t border-hairline"
        onPointerMove={canHover ? onMove : undefined}
        onPointerLeave={() => setHovered(null)}
      >
        {projects.map((project, i) => (
          <li key={project.slug} className="border-b border-hairline">
            <button
              type="button"
              aria-haspopup="dialog"
              onClick={() => setOpenIndex(i)}
              onPointerEnter={() => setHovered(i)}
              onFocus={() => setHovered(null)}
              className="group/row flex w-full flex-col gap-2 py-7 text-left transition-opacity duration-300 sm:flex-row sm:items-center sm:justify-between sm:gap-6 sm:py-9 lg:group-hover/list:opacity-55 lg:hover:opacity-100!"
            >
              <span className="min-w-0">
                <span className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-ink transition-transform duration-500 ease-out sm:text-3xl lg:group-hover/row:translate-x-3 xl:text-4xl">
                  {project.name}
                  <ArrowUpRight
                    className="size-5 shrink-0 text-ink-2 opacity-0 transition-all duration-300 group-hover/row:opacity-100 group-focus-visible/row:opacity-100 max-lg:opacity-100"
                    aria-hidden
                  />
                </span>
                <span className="mt-1.5 block text-sm text-ink-2 transition-transform duration-500 ease-out lg:group-hover/row:translate-x-3">
                  {project.tagline}
                </span>
              </span>
              <span className="flex shrink-0 flex-col gap-1 font-mono text-[11px] uppercase tracking-wide sm:items-end sm:text-right">
                <span className="text-ink-2">{project.category}</span>
                <span className="flex items-center gap-2 text-muted">
                  <span
                    aria-hidden
                    className={`size-1.5 rounded-full ${project.status === "Live Repo" ? "bg-ice" : "bg-muted"}`}
                  />
                  {statusText(project)}
                </span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {canHover && (
        <motion.div
          aria-hidden
          className="pointer-events-none fixed left-0 top-0 z-40 overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/60"
          style={{ x: left, y: top, width: CARD_W, height: CARD_H }}
          initial={false}
          animate={{ scale: showPreview ? 1 : 0, opacity: showPreview ? 1 : 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 26 }}
        >
          <motion.div
            className="flex flex-col"
            animate={{ y: -(hovered ?? 0) * CARD_H }}
            transition={{ type: "spring", stiffness: 220, damping: 30 }}
          >
            {projects.map((project) => (
              <div key={project.slug} style={{ height: CARD_H }} className="shrink-0">
                <ProjectPreview project={project} compact />
              </div>
            ))}
          </motion.div>
        </motion.div>
      )}

      <CaseStudyDrawer
        project={openIndex === null ? null : projects[openIndex]}
        kicker={`Project · ${String((openIndex ?? 0) + 1).padStart(2, "0")}`}
        meta={openIndex === null ? undefined : statusText(projects[openIndex])}
        onClose={close}
      />
    </>
  );
}
