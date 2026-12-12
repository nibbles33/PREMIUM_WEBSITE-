import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import JsonLd from "@/components/seo/JsonLd";
import { GUIDES, getGuide } from "@/data/guides";
import { buildPageMetadata } from "@/lib/seo";
import { guideStructuredData } from "@/lib/seo/structured-data";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export async function generateStaticParams() {
  return GUIDES.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) return {};
  return buildPageMetadata({
    title: guide.metaTitle,
    description: guide.metaDescription,
    path: `/guides/${guide.slug}/`,
  });
}

function formatDate(iso: string): string {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-CA", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

const LINK_CLASS =
  "font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:decoration-gold-dark";

export default async function GuidePage({ params }: PageProps) {
  const { slug } = await params;
  const guide = getGuide(slug);
  if (!guide) notFound();

  return (
    <>
      <JsonLd
        data={guideStructuredData({
          slug: guide.slug,
          title: guide.title,
          description: guide.metaDescription,
          datePublished: guide.datePublished,
          dateModified: guide.dateModified,
          faqs: guide.faqs,
        })}
      />
      <Header />
      <main>
        <article>
          <header className="border-b border-border bg-offwhite">
            <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16">
              <nav aria-label="Breadcrumb" className="text-[13px] text-secondary">
                <Link href="/guides/" className="hover:text-gold-dark">
                  Guides
                </Link>
                <span aria-hidden> / </span>
                <span>{guide.category}</span>
              </nav>
              <h1 className="mt-4 text-[2rem] font-medium leading-[1.12] tracking-[-0.02em] text-charcoal sm:text-[2.6rem]">
                {guide.title}
              </h1>
              <p className="mt-5 text-[16px] leading-relaxed text-charcoal sm:text-[17px]">
                {guide.summary}
              </p>
              <p className="mt-5 text-[13px] text-secondary">
                By Premium Insurance Brokers, Windsor · Updated{" "}
                <time dateTime={guide.dateModified}>
                  {formatDate(guide.dateModified)}
                </time>
              </p>
            </div>
          </header>

          <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-14">
            {guide.sections.map((section) => (
              <section key={section.heading} className="mt-10 first:mt-0">
                <h2 className="text-[1.45rem] font-medium tracking-[-0.01em] text-charcoal">
                  {section.heading}
                </h2>
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="mt-4 text-[16px] leading-relaxed text-secondary"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.bullets?.length ? (
                  <ul className="mt-4 list-disc space-y-2 pl-5 text-[16px] leading-relaxed text-secondary marker:text-gold-dark">
                    {section.bullets.map((bullet) => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                ) : null}
              </section>
            ))}

            <aside className="mt-12 rounded-xl border border-gold/40 bg-offwhite p-6 sm:p-8">
              <h2 className="text-[1.3rem] font-medium text-charcoal">
                {guide.cta.heading}
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-secondary">
                {guide.cta.body}
              </p>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Link
                  href={guide.cta.href}
                  data-track-location="guide"
                  className="btn-primary btn-primary-gradient inline-flex h-12 items-center justify-center rounded-md px-5 text-[15px] font-medium text-charcoal"
                >
                  {guide.cta.label}
                  <span aria-hidden className="ml-2">
                    →
                  </span>
                </Link>
                <a
                  href="tel:+12267826000"
                  data-track-location="guide"
                  className="inline-flex h-12 items-center justify-center text-[15px] font-medium text-charcoal hover:text-gold-dark"
                >
                  Or call 226-782-6000
                </a>
              </div>
            </aside>

            <section className="mt-12" aria-labelledby="guide-faq-heading">
              <h2
                id="guide-faq-heading"
                className="text-[1.45rem] font-medium tracking-[-0.01em] text-charcoal"
              >
                Common questions
              </h2>
              <dl className="mt-4 divide-y divide-border">
                {guide.faqs.map((faq) => (
                  <div key={faq.question} className="py-5">
                    <dt className="text-[17px] font-medium text-charcoal">
                      {faq.question}
                    </dt>
                    <dd className="mt-2 text-[16px] leading-relaxed text-secondary">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="mt-10" aria-labelledby="guide-related-heading">
              <h2
                id="guide-related-heading"
                className="text-[1.2rem] font-medium text-charcoal"
              >
                Related coverage
              </h2>
              <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
                {guide.related.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={LINK_CLASS}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>

            {guide.sources.length > 0 ? (
              <section className="mt-10 border-t border-border pt-6">
                <h2 className="text-[13px] font-medium uppercase tracking-[0.08em] text-secondary">
                  Sources
                </h2>
                <ul className="mt-3 space-y-1 text-[14px] text-secondary">
                  {guide.sources.map((source) => (
                    <li key={source.href}>
                      <a
                        href={source.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-border underline-offset-2 hover:text-gold-dark"
                      >
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
                <p className="mt-4 text-[13px] leading-relaxed text-secondary">
                  This guide is general information, not advice for your
                  situation. Coverage depends on the wording of your policy.
                  Talk to a licensed broker about your business.
                </p>
              </section>
            ) : (
              <p className="mt-10 border-t border-border pt-6 text-[13px] leading-relaxed text-secondary">
                This guide is general information, not advice for your
                situation. Coverage depends on the wording of your policy. Talk
                to a licensed broker about your business.
              </p>
            )}
          </div>
        </article>
      </main>
    </>
  );
}
