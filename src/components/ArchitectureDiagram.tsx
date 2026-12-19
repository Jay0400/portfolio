"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef } from "react";
import type { CaseStudy, Diagram, DiagramNode, NodeKind } from "@/data/portfolio";

// Grid → SVG coordinates. 5 columns × 3 rows.
const VB_W = 660;
const VB_H = 400;
const colX = (col: number) => 70 + col * 130;
const rowY = (row: number) => 84 + row * 116;
const NODE_H = 46;

// Animation timing (seconds).
const LEAD = 0.4;
const STEP = 0.85;
const HOLD = 1.6;

type Placed = DiagramNode & { x: number; y: number; w: number };

const kindStyle: Record<NodeKind, { stroke: string; fill: string; dash?: string }> = {
  process: { stroke: "rgba(255,255,255,0.14)", fill: "#0e1116" },
  input: { stroke: "rgba(255,255,255,0.24)", fill: "#0b0d10" },
  external: { stroke: "rgba(255,255,255,0.22)", fill: "#0b0d10", dash: "4 3" },
  guard: { stroke: "rgba(147,197,253,0.45)", fill: "rgba(147,197,253,0.06)" },
  store: { stroke: "rgba(255,255,255,0.14)", fill: "#0e1116" },
  human: { stroke: "rgba(251,191,36,0.45)", fill: "rgba(251,191,36,0.05)", dash: "4 3" },
  output: { stroke: "rgba(226,232,240,0.38)", fill: "#11151b" },
  block: { stroke: "rgba(248,113,113,0.45)", fill: "rgba(248,113,113,0.05)", dash: "4 3" },
};

const legendLabel: Partial<Record<NodeKind, string>> = {
  guard: "Guardrail",
  store: "Data store",
  human: "Human step",
  external: "Outside system",
  block: "Blocked path",
};

const legendColor: Partial<Record<NodeKind, string>> = {
  guard: "rgba(147,197,253,0.7)",
  store: "rgba(255,255,255,0.35)",
  human: "rgba(251,191,36,0.7)",
  external: "rgba(255,255,255,0.35)",
  block: "rgba(248,113,113,0.7)",
};

// Fallback for a case study without a hand-drawn diagram: a straight line of its flow steps.
function fromFlow(project: CaseStudy): Diagram {
  const steps = project.flow.slice(0, 5);
  const start = (4 - (steps.length - 1)) / 2;
  return {
    nodes: steps.map((s, i) => ({
      id: `s${i}`,
      label: s.label,
      col: start + i,
      row: 1,
      kind: i === 0 ? "input" : i === steps.length - 1 ? "output" : "process",
    })),
    edges: steps.slice(1).map((_, i) => ({ from: `s${i}`, to: `s${i + 1}`, step: i })),
  };
}

function nodeWidth(n: DiagramNode) {
  const est = Math.max(n.label.length * 7.4, (n.sub?.length ?? 0) * 5) + 24;
  return Math.min(Math.max(est, 86), 120);
}

function edgePath(a: Placed, b: Placed, dir?: "h" | "v") {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  if (dir ? dir === "h" : Math.abs(dx) >= Math.abs(dy) * 0.9) {
    const sx = a.x + Math.sign(dx) * (a.w / 2);
    const ex = b.x - Math.sign(dx) * (b.w / 2 + 3);
    const mx = (sx + ex) / 2;
    return { d: `M ${sx} ${a.y} C ${mx} ${a.y}, ${mx} ${b.y}, ${ex} ${b.y}`, mid: { x: mx, y: (a.y + b.y) / 2 } };
  }
  const sy = a.y + Math.sign(dy) * (NODE_H / 2);
  const ey = b.y - Math.sign(dy) * (NODE_H / 2 + 3);
  const my = (sy + ey) / 2;
  return { d: `M ${a.x} ${sy} C ${a.x} ${my}, ${b.x} ${my}, ${b.x} ${ey}`, mid: { x: (a.x + b.x) / 2, y: my } };
}

const kt = (...t: number[]) => t.map((v) => Math.min(Math.max(v, 0), 1).toFixed(4)).join(";");

export default function ArchitectureDiagram({
  project,
  compact = false,
}: {
  project: CaseStudy;
  compact?: boolean;
}) {
  const reduce = useReducedMotion();
  const svgRef = useRef<SVGSVGElement>(null);
  const diagram = project.diagram ?? fromFlow(project);

  // Restart the loop from the first step whenever a diagram is shown.
  useEffect(() => {
    svgRef.current?.setCurrentTime?.(0);
  }, [project.slug]);

  const nodes = new Map<string, Placed>(
    diagram.nodes.map((n) => [n.id, { ...n, x: colX(n.col), y: rowY(n.row), w: nodeWidth(n) }]),
  );

  const steps = diagram.edges.reduce((m, e) => (e.step === undefined ? m : Math.max(m, e.step)), -1) + 1;
  const total = LEAD + steps * STEP + HOLD;
  const t = (sec: number) => sec / total;

  // When each node lights up: at the start for nodes nothing flows into, else when the first packet arrives.
  const lightAt = new Map<string, number>();
  for (const n of diagram.nodes) {
    const incoming = diagram.edges.filter((e) => e.to === n.id && e.step !== undefined);
    const outgoing = diagram.edges.some((e) => e.from === n.id && e.step !== undefined);
    if (incoming.length) lightAt.set(n.id, LEAD + (Math.min(...incoming.map((e) => e.step!)) + 1) * STEP);
    else if (outgoing) lightAt.set(n.id, LEAD * 0.5);
  }

  const kinds = [...new Set(diagram.nodes.map((n) => n.kind ?? "process"))].filter((k) => legendLabel[k]);
  const summary = diagram.nodes.map((n) => n.label).join(", ");
  const markerId = `arrow-${project.slug}${compact ? "-c" : ""}`;

  return (
    <div className={compact ? "size-full" : "flex flex-col"}>
      <div
        className={compact ? "size-full" : "overflow-x-auto [scrollbar-color:#2a2f38_transparent] [scrollbar-width:thin]"}
        data-lenis-prevent={compact ? undefined : true}
      >
        <svg
          ref={svgRef}
          viewBox={`0 0 ${VB_W} ${VB_H}`}
          role="img"
          aria-label={`${project.name} architecture diagram: ${summary}`}
          className={compact ? "block size-full" : "block aspect-[66/40] w-full min-w-[600px]"}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <marker id={markerId} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0.5 L 7.5 4 L 0 7.5 z" fill="rgba(255,255,255,0.32)" />
            </marker>
            <radialGradient id={`${markerId}-glow`}>
              <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
            </radialGradient>
          </defs>

          {compact && (
            <text x={18} y={28} className="font-mono" fontSize={13} letterSpacing={2} fill="#64748b">
              {project.name.toUpperCase()}
            </text>
          )}

          {/* Edges */}
          {diagram.edges.map((e, i) => {
            const a = nodes.get(e.from);
            const b = nodes.get(e.to);
            if (!a || !b) return null;
            const { d, mid } = edgePath(a, b, e.dir);
            const animated = e.step !== undefined;
            return (
              <g key={`${e.from}-${e.to}-${i}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={animated ? "rgba(255,255,255,0.2)" : "rgba(255,255,255,0.14)"}
                  strokeWidth={1.2}
                  strokeDasharray={animated ? undefined : "3 4"}
                  markerEnd={`url(#${markerId})`}
                />
                {e.label && !compact && (
                  <g>
                    <rect
                      x={mid.x - e.label.length * 3.1 - 6}
                      y={mid.y - 8}
                      width={e.label.length * 6.2 + 12}
                      height={16}
                      rx={8}
                      fill="#0b0d10"
                    />
                    <text x={mid.x} y={mid.y + 3.5} textAnchor="middle" className="font-mono" fontSize={9.5} fill="#7b8494">
                      {e.label}
                    </text>
                  </g>
                )}
                {animated && !reduce && (
                  <circle r={9} fill={`url(#${markerId}-glow)`} opacity={0}>
                    <animateMotion
                      path={d}
                      dur={`${total}s`}
                      repeatCount="indefinite"
                      calcMode="linear"
                      keyPoints="0;0;1;1"
                      keyTimes={kt(0, t(LEAD + e.step! * STEP), t(LEAD + (e.step! + 1) * STEP), 1)}
                    />
                    <animate
                      attributeName="opacity"
                      dur={`${total}s`}
                      repeatCount="indefinite"
                      values="0;0;1;1;0;0"
                      keyTimes={kt(
                        0,
                        t(LEAD + e.step! * STEP),
                        t(LEAD + e.step! * STEP + 0.08),
                        t(LEAD + (e.step! + 1) * STEP - 0.08),
                        t(LEAD + (e.step! + 1) * STEP),
                        1,
                      )}
                    />
                  </circle>
                )}
              </g>
            );
          })}

          {/* Nodes */}
          {[...nodes.values()].map((n) => {
            const kind = n.kind ?? "process";
            const s = kindStyle[kind];
            const x = n.x - n.w / 2;
            const y = n.y - NODE_H / 2;
            const showSub = !compact && n.sub;
            const lit = lightAt.get(n.id);
            return (
              <g key={n.id}>
                <rect x={x} y={y} width={n.w} height={NODE_H} rx={9} fill={s.fill} stroke={s.stroke} strokeDasharray={s.dash} />
                {kind === "store" && (
                  <path d={`M ${x + 9} ${y + 6.5} H ${x + n.w - 9}`} stroke="rgba(255,255,255,0.14)" strokeWidth={1} />
                )}
                {lit !== undefined && !reduce && (
                  <rect
                    x={x}
                    y={y}
                    width={n.w}
                    height={NODE_H}
                    rx={9}
                    fill="rgba(147,197,253,0.07)"
                    stroke="rgba(191,219,254,0.75)"
                    opacity={0}
                  >
                    <animate
                      attributeName="opacity"
                      dur={`${total}s`}
                      repeatCount="indefinite"
                      values="0;0;1;1;0"
                      keyTimes={kt(0, t(lit - 0.05), t(lit + 0.2), t(total - 0.45), 1)}
                    />
                  </rect>
                )}
                <text
                  x={n.x}
                  y={showSub ? n.y - 3 : n.y + 4.5}
                  textAnchor="middle"
                  fontSize={13}
                  fontWeight={600}
                  fill="#eceef2"
                >
                  {n.label}
                </text>
                {showSub && (
                  <text x={n.x} y={n.y + 12.5} textAnchor="middle" fontSize={10} fill="#8a92a0">
                    {n.sub}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      {!compact && kinds.length > 0 && (
        <ul className="flex flex-wrap gap-x-4 gap-y-1 border-t border-white/8 px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted">
          {kinds.map((k) => (
            <li key={k} className="flex items-center gap-1.5">
              <span
                aria-hidden
                className="inline-block size-2 rounded-[3px] border"
                style={{
                  borderColor: legendColor[k],
                  borderStyle: k === "human" || k === "external" || k === "block" ? "dashed" : "solid",
                }}
              />
              {legendLabel[k]}
            </li>
          ))}
          <li className="ml-auto sm:hidden" aria-hidden>
            Swipe →
          </li>
        </ul>
      )}
    </div>
  );
}
