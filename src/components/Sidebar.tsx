import { profile } from "@/data/portfolio";
import EmailButton from "./EmailButton";
import { GitHubIcon, LinkedInIcon } from "./icons";
import SectionNav from "./SectionNav";

export default function Sidebar() {
  return (
    <header className="pt-16 sm:pt-24 lg:sticky lg:top-0 lg:flex lg:h-screen lg:w-[42%] lg:flex-col lg:justify-between lg:py-24">
      <div>
        <h1 className="text-5xl font-bold tracking-tight text-ink sm:text-6xl xl:text-7xl">
          {profile.name}
        </h1>
        <h2 className="mt-4 text-lg font-medium tracking-tight text-ink sm:text-xl">{profile.role}</h2>
        <p className="mt-5 max-w-sm leading-relaxed">{profile.pitch}</p>

        <div className="mt-8 inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-surface px-4 py-2">
          <span className="relative flex size-2" aria-hidden>
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-ice/60" />
            <span className="relative inline-flex size-2 rounded-full bg-ice" />
          </span>
          <span className="font-mono text-xs text-ink-2">{profile.location}</span>
        </div>

        <SectionNav />
      </div>

      <div className="mt-10 flex items-center gap-6 lg:mt-0">
        <EmailButton />
        <ul className="flex items-center gap-5" aria-label="Social links">
          <li>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="GitHub (opens in a new tab)"
              className="block text-ink-2 transition-colors hover:text-ink"
            >
              <GitHubIcon className="size-6" />
            </a>
          </li>
          <li>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              aria-label="LinkedIn (opens in a new tab)"
              className="block text-ink-2 transition-colors hover:text-ink"
            >
              <LinkedInIcon className="size-6" />
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
