"use client";

import { ArrowUp } from "lucide-react";
import { profile } from "@/data/portfolio";
import { scrollToTarget } from "@/lib/scroll";
import EmailButton from "./EmailButton";

export default function Footer() {
  return (
    <footer className="border-t border-hairline pb-16 pt-16 sm:pb-0">
      <p className="max-w-md text-2xl font-semibold leading-snug tracking-tight text-ink sm:text-3xl">
        {profile.closingLine}
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-6">
        <EmailButton label={profile.email} large />
        <button
          type="button"
          onClick={() => scrollToTarget(0)}
          className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-muted transition-colors hover:text-ink"
        >
          <ArrowUp className="size-3.5 transition-transform group-hover:-translate-y-0.5" aria-hidden />
          Back to top
        </button>
      </div>
      <p className="mt-16 font-mono text-[11px] text-muted">
        Designed and built by {profile.name} · Next.js, Tailwind CSS, Framer Motion
      </p>
    </footer>
  );
}
