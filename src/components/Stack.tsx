import { stack } from "@/data/portfolio";

export default function Stack() {
  return (
    <div className="grid gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline sm:grid-cols-2">
      {stack.map((group) => (
        <div key={group.label} className="bg-bg p-6 sm:p-7">
          <h3 className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted">{group.label}</h3>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-2">
            {group.items.map((item) => (
              <li key={item} className="text-[15px] text-ink-2 transition-colors hover:text-ink">
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
