import Capabilities from "@/components/Capabilities";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Hobbies from "@/components/Hobbies";
import Projects from "@/components/Projects";
import Section from "@/components/Section";
import Sidebar from "@/components/Sidebar";
import SmoothScroll from "@/components/SmoothScroll";
import Spotlight from "@/components/Spotlight";
import Stack from "@/components/Stack";
import { about } from "@/data/portfolio";

export default function Home() {
  return (
    <>
      <SmoothScroll />
      <Spotlight />
      <a
        href="#content"
        className="absolute left-4 top-4 z-[70] -translate-y-24 rounded-md bg-surface px-4 py-2 text-sm text-ink transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>
      <div className="mx-auto min-h-screen max-w-screen-xl px-6 md:px-12 lg:px-20">
        <div className="lg:flex lg:justify-between lg:gap-12">
          <Sidebar />
          <main id="content" className="pt-24 lg:w-[58%] lg:py-24">
            <Section id="about" label="About" index={1}>
              <div className="space-y-5 text-[17px] leading-relaxed">
                {about.map((p) => (
                  <p key={p.slice(0, 24)}>{p}</p>
                ))}
              </div>
            </Section>
            <Section id="capabilities" label="What I do" index={2}>
              <Capabilities />
            </Section>
            <Section id="experience" label="Experience" index={3}>
              <Experience />
            </Section>
            <Section id="projects" label="Projects" index={4}>
              <Projects />
            </Section>
            <Section id="stack" label="Stack" index={5}>
              <Stack />
            </Section>
            <Section id="hobbies" label="Off the keyboard" index={6}>
              <Hobbies />
            </Section>
            <Footer />
          </main>
        </div>
      </div>
    </>
  );
}
