import { Bot, Building2, Search, ShieldCheck, type LucideIcon } from "lucide-react";
import { capabilities, type Capability } from "@/data/portfolio";

const icons: Record<Capability["icon"], LucideIcon> = {
  agents: Bot,
  search: Search,
  shield: ShieldCheck,
  enterprise: Building2,
};

export default function Capabilities() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {capabilities.map((c) => {
        const Icon = icons[c.icon];
        return (
          <li
            key={c.title}
            className="group flex flex-col rounded-2xl border border-hairline bg-surface/60 p-6 transition-colors duration-300 hover:border-white/15 hover:bg-surface"
          >
            <span className="flex size-10 items-center justify-center rounded-xl border border-white/10 bg-bg text-ink-2 transition-colors group-hover:text-ink">
              <Icon className="size-5" aria-hidden />
            </span>
            <h3 className="mt-5 font-semibold tracking-tight text-ink">{c.title}</h3>
            <p className="mt-2 flex-1 text-[15px] leading-relaxed">{c.description}</p>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5" aria-label={`${c.title} tools`}>
              {c.tools.map((t) => (
                <li key={t} className="font-mono text-[11px] text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
