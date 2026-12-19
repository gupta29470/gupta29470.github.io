import { profile } from "@/content/work";
import { IstClock } from "./ist-clock";
import { ThemeToggle } from "./theme-toggle";

const sections = [
  { label: "Work", href: "#work" },
  { label: "Experience", href: "#experience" },
  { label: "Capabilities", href: "#skills" },
  { label: "Resume", href: "#resume" },
  { label: "Contact", href: "#contact" },
];

export function Masthead() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink bg-paper">
      <div className="mx-auto flex min-h-11 w-full max-w-[1600px] flex-wrap items-center gap-x-4 gap-y-1 px-4 py-1 md:px-8">
        <a
          href="#top"
          className="shrink-0 text-[15px] font-extrabold uppercase leading-none tracking-tight"
        >
          {profile.name}
          <span className="text-signal">.</span>
        </a>

        <p className="meta hidden truncate xl:block">Applied AI engineer</p>

        <nav aria-label="Sections" className="ml-auto flex items-center gap-4 md:gap-6">
          {sections.map((section) => (
            <a
              key={section.href}
              href={section.href}
              className="meta !text-ink hidden transition-all duration-300 ease-opslag hover:px-1 hover:outline hover:outline-1 hover:outline-ink sm:inline-block"
            >
              {section.label}
            </a>
          ))}
          {/* On a phone the useful action is the one that starts a conversation. */}
          <a
            href="#contact"
            className="meta !text-ink transition-all duration-300 ease-opslag hover:px-1 hover:outline hover:outline-1 hover:outline-ink sm:hidden"
          >
            Contact
          </a>
        </nav>

        <span className="meta hidden lg:inline">Theme</span>
        <ThemeToggle />

        <div className="hidden items-center gap-3 xl:flex">
          <a
            href={profile.codewalk}
            target="_blank"
            rel="noopener noreferrer"
            className="meta !text-ink transition-colors duration-300 hover:text-signal"
          >
            Codewalk
          </a>
          <span className="meta" aria-hidden>
            ·
          </span>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="meta !text-ink transition-colors duration-300 hover:text-signal"
          >
            GitHub
          </a>
          <span className="meta" aria-hidden>
            ·
          </span>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="meta !text-ink transition-colors duration-300 hover:text-signal"
          >
            LinkedIn
          </a>
          <span className="meta" aria-hidden>
            ·
          </span>
          <IstClock />
        </div>
      </div>
    </header>
  );
}
