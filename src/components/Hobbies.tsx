import { Crosshair, Goal, Guitar, MicVocal, type LucideIcon } from "lucide-react";
import { hobbies, type Hobby } from "@/data/portfolio";

const icons: Record<Hobby["icon"], LucideIcon> = {
  football: Goal,
  valorant: Crosshair,
  singing: MicVocal,
  guitar: Guitar,
};

export default function Hobbies() {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {hobbies.map((h) => {
        const Icon = icons[h.icon];
        return (
          <li
            key={h.title}
            className="group flex gap-4 rounded-2xl border border-hairline bg-surface/60 p-5 transition-colors duration-300 hover:border-white/15 hover:bg-surface"
          >
            <span className="flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-bg text-ink-2 transition-all duration-300 group-hover:-rotate-6 group-hover:text-ink">
              <Icon className="size-5" aria-hidden />
            </span>
            <div>
              <h3 className="font-semibold tracking-tight text-ink">{h.title}</h3>
              <p className="mt-1 text-sm leading-relaxed">{h.description}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}
