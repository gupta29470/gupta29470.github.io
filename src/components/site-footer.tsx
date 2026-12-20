import { profile } from "@/content/work";

/** The shared sign-off, used on the home page and every case-study page. */
export function SiteFooter() {
  return (
    <footer className="border-t border-ink px-4 pt-10 pb-6 md:px-8 md:pt-14">
      <div className="mx-auto w-full max-w-[1600px]">
        <div className="mb-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <p className="display text-[13vw] lg:col-span-6 lg:text-[5vw]">
            Aakash
            <br />
            Gupta
            <span className="text-signal">.</span>
          </p>

          <div className="lg:col-span-4">
            <p className="meta mb-4">Elsewhere</p>
            <address className="font-serif text-[15px] not-italic leading-[1.8]">
              <a href={`mailto:${profile.email}`} className="rule-link">
                {profile.email}
              </a>
              <br />
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="rule-link"
              >
                github.com/gupta29470
              </a>
              <br />
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="rule-link"
              >
                linkedin.com/in/aakash98gupta
              </a>
              <br />
              <a
                href={profile.x}
                target="_blank"
                rel="noopener noreferrer"
                className="rule-link"
              >
                x.com/fosla98
              </a>
            </address>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-2 border-t border-rule pt-4 sm:flex-row">
          <p className="meta">© {new Date().getFullYear()} Aakash Gupta</p>
          <p className="meta">Applied AI · Open to work</p>
        </div>
      </div>
    </footer>
  );
}
