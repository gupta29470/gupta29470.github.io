import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { CaseStudyContent } from "@/components/case-study";
import { Masthead } from "@/components/masthead";
import { SiteFooter } from "@/components/site-footer";
import { work } from "@/content/work";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return work.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = work.find((entry) => entry.slug === slug);
  if (!item) return {};

  const path = `/systems/${item.slug}/`;
  const description = `${item.summary} Outcome: ${item.outcome}.`;

  return {
    title: item.title,
    description,
    keywords: [item.title, item.kind, ...item.focus],
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      title: `${item.title} | Aakash Gupta`,
      description,
      url: path,
      siteName: "Aakash Gupta",
      images: [
        {
          url: `/og/${item.slug}.png`,
          width: 1200,
          height: 630,
          alt: `${item.title}: ${item.outcome}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      creator: "@fosla98",
      title: `${item.title} | Aakash Gupta`,
      description,
      images: [`/og/${item.slug}.png`],
    },
  };
}

export default async function SystemPage({ params }: Props) {
  const { slug } = await params;
  const index = work.findIndex((entry) => entry.slug === slug);
  if (index === -1) notFound();

  const item = work[index];
  const prev = work[(index - 1 + work.length) % work.length];
  const next = work[(index + 1) % work.length];

  return (
    <>
      <Masthead />

      <main id="top">
        <div className="mx-auto w-full max-w-[1600px]">
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 border-b border-ink px-4 py-3 md:px-8">
            <Link
              href="/#work"
              className="meta !text-ink transition-colors duration-300 hover:text-signal"
            >
              ← All systems
            </Link>
            <p className="meta">
              System {item.no} / {String(work.length).padStart(2, "0")} · {item.year}
            </p>
          </div>

          <article aria-labelledby="case-study-title">
            <CaseStudyContent item={item} titleAs="h1" titleId="case-study-title" />
          </article>

          <nav aria-label="Case study navigation" className="px-4 pb-12 md:px-8">
            <div className="grid grid-cols-1 gap-x-8 gap-y-5 border-t border-ink pt-5 md:grid-cols-2">
              <Link href={`/systems/${prev.slug}/`} className="group block">
                <span className="meta mb-2 block">← Previous</span>
                <span className="display text-brand text-[28px] transition-transform duration-500 ease-opslag group-hover:translate-x-1 sm:text-[34px]">
                  {prev.title}
                </span>
              </Link>
              <Link href={`/systems/${next.slug}/`} className="group block md:text-right">
                <span className="meta mb-2 block">Next →</span>
                <span className="display text-brand text-[28px] transition-transform duration-500 ease-opslag group-hover:translate-x-1 sm:text-[34px]">
                  {next.title}
                </span>
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-ink pt-5">
              <Link
                href="/#contact"
                className="border border-ink bg-ink px-5 py-2.5 font-sans text-[13px] font-extrabold uppercase tracking-tight text-paper transition-colors duration-300 ease-opslag hover:bg-paper hover:text-ink"
              >
                Email me ↗
              </Link>
              <Link
                href="/#work"
                className="meta !text-ink transition-colors duration-300 hover:text-signal"
              >
                All systems
              </Link>
            </div>
          </nav>
        </div>
      </main>

      <SiteFooter />
    </>
  );
}
