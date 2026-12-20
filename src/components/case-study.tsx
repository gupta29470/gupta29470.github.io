import type { Work } from "@/content/work";
import { Plate } from "./plates";
import { VideoEmbed } from "./video-embed";

function MetaRow({ term, detail, href }: { term: string; detail: string; href?: string }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] gap-x-4 border-t border-rule py-3">
      <dt className="meta pt-[2px]">{term}</dt>
      <dd className="min-w-0 font-serif text-[15px] leading-snug">
        {href ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="rule-link">
            {detail} ↗
          </a>
        ) : (
          detail
        )}
      </dd>
    </div>
  );
}

function Section({
  title,
  note,
  id,
  children,
}: {
  title: string;
  note?: string;
  /** Set when something scrolls to this section by name. */
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="border-t border-ink py-8">
      <div className="mb-5 flex items-baseline justify-between gap-4">
        <h4 className="meta !text-ink">{title}</h4>
        {note ? <p className="meta hidden text-right sm:block">{note}</p> : null}
      </div>
      {children}
    </section>
  );
}

/**
 * The case-study body, shared by the quick-view bottom sheet and the canonical
 * /systems/[slug]/ page. Same data, same section order, one implementation.
 */
export function CaseStudyContent({
  item,
  titleAs = "h2",
  titleId,
}: {
  item: Work;
  /** The sheet uses h3 inside its dialog; the page uses h1. */
  titleAs?: "h1" | "h2" | "h3";
  /** Optional id on the title, for aria-labelledby on the canonical page. */
  titleId?: string;
}) {
  const Heading = titleAs;

  return (
    <>
      <div className="px-4 md:px-8">
        {/* Cover. The title and byline sit in a narrow column and the plate gets
            the full width: a wide architecture diagram squeezed into a third of
            the column is a picture of a diagram, not a diagram. */}
        <div className="border-t border-ink py-8">
          <div className="grid grid-cols-1 gap-x-8 gap-y-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="meta mb-3">{item.kind}</p>
              <Heading id={titleId} className="display text-brand text-[13vw] md:text-[4.2rem]">
                {item.title}
              </Heading>
              <p className="mt-3 max-w-[42ch] font-serif text-[17px] leading-snug text-ink/80">
                {item.outcome}
              </p>
              <ul className="mt-4 flex flex-wrap gap-x-2 gap-y-2">
                {item.focus.map((tag) => (
                  <li key={tag} className="meta border border-rule px-2 py-1 !text-ink">
                    {tag}
                  </li>
                ))}
              </ul>
            </div>

            <dl className="self-end lg:col-span-6 lg:col-start-7">
              <MetaRow term="Year" detail={item.year} />
              {item.product ? (
                <MetaRow term="Product" detail="codewalk.xyz/app" href={item.product} />
              ) : null}
              {item.repo ? (
                <MetaRow term="Code" detail="github.com/gupta29470" href={item.repo} />
              ) : null}
            </dl>
          </div>
        </div>
      </div>

      {/* The plate sits outside the padded block, so the pan surface runs the
          full width and no label is clipped by the gutter. */}
      {item.plate ? (
        <div className="bg-paper-deep py-4">
          <Plate name={item.plate} />
        </div>
      ) : null}

      <div className="px-4 md:px-8">
        {item.plate ? (
          <p className="meta pt-3">
            Drawn to show how the system works, not a screenshot. Drag the diagram sideways
            to read it.
          </p>
        ) : null}

        <Section title="Context">
          <p className="max-w-[64ch] font-serif text-[18px] leading-[1.6] md:text-[20px]">
            {item.context}
          </p>
        </Section>

        <Section title="The decision I'd defend">
          <p className="max-w-[64ch] font-serif text-[18px] leading-[1.6] md:text-[20px]">
            {item.decision}
          </p>
        </Section>

        <Section title="How it flows" note={`${item.flow.length} steps`}>
          <ol>
            {item.flow.map((step, i) => (
              <li
                key={step}
                className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-t border-rule py-5 first:border-t-0 first:pt-0"
              >
                <span className="meta pt-[5px] text-cool">{String(i + 1).padStart(2, "0")}</span>
                <p className="min-w-0 max-w-[68ch] font-serif text-[16px] leading-[1.7] text-ink/90">
                  {step}
                </p>
              </li>
            ))}
          </ol>
        </Section>

        <Section title="Evidence">
          <p className="max-w-[64ch] font-serif text-[18px] leading-[1.6] md:text-[20px]">
            {item.evidence}
          </p>
        </Section>

        {item.youtube ? (
          <Section title="Demo" id="demo">
            <VideoEmbed
              youtube={item.youtube}
              title={item.youtubeCredit ?? `${item.title} demo`}
            />
          </Section>
        ) : null}

        <Section title="Limits">
          <ul className="max-w-[68ch]">
            {item.limits.map((line) => (
              <li
                key={line}
                className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-t border-rule py-3"
              >
                <span className="meta pt-[3px] text-cool" aria-hidden>
                  ·
                </span>
                <span className="min-w-0 font-serif text-[15.5px] leading-[1.6]">{line}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section title="Tech stack and tools">
          <ul className="max-w-[68ch]">
            {item.tech.map((line) => (
              <li
                key={line}
                className="grid grid-cols-[1.5rem_1fr] gap-x-3 border-t border-rule py-3"
              >
                <span className="meta pt-[3px] text-signal" aria-hidden>
                  ▸
                </span>
                <span className="min-w-0 font-serif text-[15.5px] leading-[1.6]">{line}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}
