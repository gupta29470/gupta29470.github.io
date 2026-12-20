import { Capacities } from "@/components/capacities";
import { CountUp } from "@/components/count-up";
import { Experience } from "@/components/experience";
import { Masthead } from "@/components/masthead";
import { Reveal } from "@/components/reveal";
import { Skills } from "@/components/skills";
import { WorkIndex } from "@/components/work-index";
import { evaluationNote, experience, profile, proofPoints, work } from "@/content/work";

/** A numbered section label, set the same way everywhere. */
function SectionHead({
  no,
  title,
  note,
  id,
}: {
  no: string;
  title: string;
  note?: string;
  id?: string;
}) {
  return (
    <div
      id={id}
      className="section-head flex flex-col gap-3 md:flex-row md:items-end md:justify-between"
    >
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.12em] text-brand">
          [{no}]
        </span>
        <h2 className="section-title text-brand text-[clamp(1.55rem,3.4vw,2.7rem)]">
          {title}
        </h2>
      </div>
      {/* Hidden on small screens: at 390px a note would force the page wider
          than the viewport instead of wrapping. */}
      {note ? <p className="meta hidden text-right md:block md:mb-1">{note}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <Masthead />

      <main id="top">
        {/* ── Hero ─────────────────────────────────────────────────────────── */}
        <section className="border-b border-ink px-4 pt-8 pb-10 md:px-8 md:pt-12 md:pb-14">
          <div className="mx-auto w-full max-w-[1600px]">
            <div className="hero-head">
              <div className="hero-meta border-b border-ink pb-2">
                <p className="meta">
                  <span className="theme-only-dossier">Engineering dossier · Vol. 01 · 2026</span>
                  <span className="theme-only-specimen">Field notebook · Page 01 · 2026</span>
                </p>
                <p className="meta">Open to applied AI work · full-time or scoped</p>
              </div>

              <div className="hero-title-row mt-8 lg:mt-12">
                <h1 className="display text-brand text-[16vw] lg:text-[9.6vw]">
                  {profile.name}
                </h1>
                <p className="accent-tag">{profile.role}</p>
              </div>

              <div className="hero-sub mt-4 max-w-[56ch]">
                <p className="font-serif text-[20px] leading-[1.4] md:text-[24px]">
                  {profile.thesis}
                </p>
                <p className="mt-2 font-serif text-[16px] leading-snug text-ink/70 md:text-[17px]">
                  {profile.tagline}
                </p>
              </div>

              <nav
                aria-label="Contact and links"
                className="hero-contact mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-rule pt-4 font-mono text-[10px] uppercase tracking-[0.12em] text-cool"
              >
                <span>India</span>
                <span aria-hidden>·</span>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-signal"
                >
                  GitHub ↗
                </a>
                <span aria-hidden>·</span>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-signal"
                >
                  LinkedIn ↗
                </a>
                <span aria-hidden>·</span>
                <a
                  href={profile.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-signal"
                >
                  X ↗
                </a>
                <span aria-hidden>·</span>
                <a
                  href={profile.codewalk}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors duration-300 hover:text-signal"
                >
                  Codewalk ↗
                </a>
              </nav>

              <div className="hero-actions mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${profile.email}?subject=Applied%20AI%20engineering`}
                  className="border border-ink bg-ink px-5 py-2.5 font-sans text-[13px] font-extrabold uppercase tracking-tight text-paper transition-colors duration-300 ease-opslag hover:bg-paper hover:text-ink"
                >
                  Email me ↗
                </a>
                <a
                  href={profile.resume}
                  target="_blank"
                  rel="noreferrer"
                  className="border border-ink px-5 py-2.5 font-sans text-[13px] font-extrabold uppercase tracking-tight transition-colors duration-300 ease-opslag hover:bg-ink hover:text-paper"
                >
                  Résumé ↗
                </a>
                <a
                  href={profile.resumePdf}
                  download
                  className="meta !text-ink transition-colors duration-300 hover:text-signal"
                >
                  PDF ↓
                </a>
              </div>
            </div>

            <ul
              aria-label="Proof points"
              className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3 lg:mt-10"
            >
              {proofPoints.map((point) => (
                <li key={point.label} className="metric-card">
                  <p className="display text-[44px] normal-case md:text-[52px]">
                    <CountUp value={point.value} />
                  </p>
                  <p className="accent-tag mt-4">{point.label}</p>
                  <p className="mt-3 font-serif text-[13.5px] leading-snug text-ink/80">
                    {point.detail}
                  </p>
                </li>
              ))}
            </ul>

            <div className="mt-10 border-t border-ink pt-6">
              <p className="max-w-[72ch] font-serif text-[17px] leading-[1.65] md:text-[19px]">
                Five years building production software for other people&rsquo;s phones. Now I
                build the system around the model: retrieval, review agents, local inference, and
                real-time voice. What carries over is the production instinct: latency, failure
                states, and what happens when it is wrong.
              </p>
            </div>
          </div>
        </section>

        {/* ── 01 · Systems ──────────────────────────────────────────── */}
        <section className="relative border-t border-ink px-4 py-12 md:px-8 md:py-16">
          <Reveal className="mx-auto w-full max-w-[1600px]">
            <SectionHead
              id="work"
              no="01"
              title="Systems"
              note="Three case studies · open one for the detail"
            />
            <div className="mt-6">
              <WorkIndex items={work} />
            </div>
          </Reveal>
        </section>

        {/* ── 02 · Capabilities ───────────────────────────────────────────── */}
        <section className="border-t border-ink px-4 py-12 md:px-8 md:py-16">
          <Reveal className="mx-auto w-full max-w-[1600px]">
            <SectionHead
              id="capabilities"
              no="02"
              title="Capabilities"
              note="Each statement, with the work that proves it"
            />
            <div className="mt-4">
              <Capacities />
              <div className="mt-10 grid grid-cols-1 gap-x-10 gap-y-2 border-t border-ink pt-4 md:grid-cols-12">
                <p className="meta md:col-span-3">How I evaluate</p>
                <p className="max-w-[72ch] font-serif text-[15.5px] leading-[1.65] text-ink/85 md:col-span-9">
                  {evaluationNote}
                </p>
              </div>
              <Skills />
            </div>
          </Reveal>
        </section>

        {/* ── 03 · Experience ─────────────────────────────────────────────── */}
        <section className="border-t border-ink px-4 py-12 md:px-8 md:py-16">
          <Reveal className="mx-auto w-full max-w-[1600px]">
            <SectionHead
              id="experience"
              no="03"
              title="Experience"
              note="Newest first · expand a row"
            />
            <div className="mt-8">
              <Experience entries={experience} />
            </div>
          </Reveal>
        </section>

        {/* ── 04 · Contact ────────────────────────────────────────────────── */}
        <section className="border-t border-ink px-4 py-12 md:px-8 md:py-20">
          <Reveal className="mx-auto w-full max-w-[1600px]">
            <SectionHead id="contact" no="04" title="Contact" note="One email, read by me" />
            <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-8">
                <p className="display max-w-[24ch] text-[8vw] lg:text-[3.2vw]">
                  Tell me what the system has to do
                </p>
                <p className="mt-6 max-w-[56ch] font-serif text-[17px] leading-[1.65]">
                  I am looking for applied AI engineering work, full time or a scoped build. The
                  most useful first message says what the system has to do, who is on the other
                  end of it, and what happens when it gets it wrong. The rest can wait for the
                  second email.
                </p>

                <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
                  <a
                    href={`mailto:${profile.email}?subject=Applied%20AI%20engineering`}
                    className="border border-ink bg-ink px-6 py-3 font-sans text-[15px] font-extrabold uppercase tracking-tight text-paper transition-colors duration-300 ease-opslag hover:bg-paper hover:text-ink"
                  >
                    {profile.email}
                  </a>
                  <a
                    href={profile.resume}
                    target="_blank"
                    rel="noreferrer"
                    className="meta !text-ink transition-colors duration-300 hover:text-signal"
                  >
                    Résumé ↗
                  </a>
                </div>
              </div>

              <dl className="grid grid-cols-[7rem_1fr] gap-y-3 self-start lg:col-span-4">
                <dt className="meta pt-[3px]">Status</dt>
                <dd className="border-b border-rule pb-3 font-serif text-[15px]">
                  Open to AI engineering roles
                </dd>
                <dt className="meta pt-[3px]">Based in</dt>
                <dd className="border-b border-rule pb-3 font-serif text-[15px]">India</dd>
                <dt className="meta pt-[3px]">Codewalk</dt>
                <dd className="border-b border-rule pb-3 font-serif text-[15px]">
                  <a
                    href={profile.codewalk}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rule-link"
                  >
                    codewalk.xyz/app ↗
                  </a>
                </dd>
                <dt className="meta pt-[3px]">GitHub</dt>
                <dd className="border-b border-rule pb-3 font-serif text-[15px]">
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rule-link"
                  >
                    gupta29470 ↗
                  </a>
                </dd>
                <dt className="meta pt-[3px]">X</dt>
                <dd className="border-b border-rule pb-3 font-serif text-[15px]">
                  <a
                    href={profile.x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rule-link"
                  >
                    @fosla98 ↗
                  </a>
                </dd>
              </dl>
            </div>
          </Reveal>
        </section>
      </main>

      {/* ── Footer ────────────────────────────────────────────────────────── */}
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
    </>
  );
}
