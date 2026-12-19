"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Mail } from "lucide-react";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { profile } from "@/data/portfolio";
import Magnetic from "./Magnetic";

// Copies the email address and shows a toast. Without clipboard access it
// behaves as a normal mailto: link.
export default function EmailButton({
  label = "Get in Touch",
  large = false,
}: {
  label?: string;
  large?: boolean;
}) {
  const [copied, setCopied] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const mailto = `mailto:${profile.email}`;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onClick = async (e: MouseEvent<HTMLAnchorElement>) => {
    if (!navigator.clipboard || !window.isSecureContext) return;
    e.preventDefault();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setCopied(false), 4000);
    } catch {
      window.location.href = mailto;
    }
  };

  return (
    <>
      <Magnetic>
        <a
          href={mailto}
          onClick={onClick}
          className={`group inline-flex items-center gap-2.5 rounded-full border border-white/12 bg-surface font-medium text-ink transition-colors duration-300 hover:border-white/25 hover:bg-[#171b22] ${
            large ? "px-8 py-4 text-base" : "px-6 py-3 text-sm"
          }`}
        >
          {copied ? (
            <Check className="size-4 text-focus" aria-hidden />
          ) : (
            <Mail className="size-4 text-ink-2 transition-colors group-hover:text-ink" aria-hidden />
          )}
          {label}
        </a>
      </Magnetic>

      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ type: "spring", stiffness: 380, damping: 30 }}
              className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/10 bg-surface/95 px-5 py-3 text-sm text-ink shadow-2xl shadow-black/50 backdrop-blur"
            >
              <Check className="size-4 text-focus" aria-hidden />
              <span>
                Copied <span className="font-mono text-ink-2">{profile.email}</span>
              </span>
              <a href={mailto} className="font-medium text-ink underline decoration-white/30 underline-offset-4 hover:decoration-white">
                Open mail app
              </a>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
