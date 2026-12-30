import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "../_components/page-banner";
import { PageIntro } from "../_components/page-intro";
import { SectionHeading } from "../_components/section-heading";
import { IncludesList, NoteBox, ThemeParks } from "../_components/service-blocks";
import { prices, usd } from "../_components/pricing";
import {
  everyService,
  INQUIRY_HREF,
  itineraryLine,
  partnerPerks,
  planningFeeFacts,
  reviews,
  servicePages,
  services,
  whichFits,
} from "../_components/site-info";
import luxuryVilla from "../../public/luxury-villa.jpg";

export const metadata: Metadata = {
  title: "Services",
  description: `Four ways to work together: The Stay ${usd(prices.stay)}, The Curated Journey ${usd(prices.curated)}, The Concierge Journey from ${usd(prices.concierge)}, and The Gathering for groups of 8 or more rooms.`,
};

const textLink =
  "inline-block border-b border-teal/40 pb-1 text-xs font-light tracking-luxe uppercase transition-colors hover:border-teal hover:text-teal";

type Service = (typeof servicePages)[number];

/** One service in full: pages 5 to 7 and 9 of the guide. */
function ServiceCard({ service }: { service: Service }) {
  const { slug, name, fee, feeNote, summary, designedFor, includesLabel, includes, notes } = service;
  return (
    <section id={slug} aria-labelledby={`${slug}-heading`} className="mx-auto max-w-6xl scroll-mt-8 px-6">
      <div className="grid gap-12 border border-espresso/15 bg-white/60 px-6 py-12 sm:px-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
        <div className="text-center md:text-left">
          <p className="text-[11px] font-light tracking-luxe text-teal uppercase">{fee}</p>
          <h2 id={`${slug}-heading`} className="mt-4 font-display text-3xl tracking-wide sm:text-4xl">
            {name}
          </h2>
          <span aria-hidden className="mx-auto my-8 block h-px w-16 bg-teal md:mx-0" />
          <p className="leading-8 font-light text-espresso/80 sm:text-lg">{summary}</p>
          {feeNote && <p className="mt-6 leading-7 font-light text-espresso/75">{feeNote}</p>}
          {designedFor && (
            <p className="mt-6 leading-7 font-light text-espresso/75">
              <span className="font-normal text-espresso">Designed for:</span> {designedFor}
            </p>
          )}
          <p className="mt-8">
            <Link href={`/services/${slug}`} className={textLink}>
              More About {name} <span aria-hidden>→</span>
            </Link>
          </p>
        </div>
        <div className="grid content-start gap-8">
          <div>
            <h3 className="mb-6 text-center text-[11px] font-light tracking-luxe text-teal uppercase md:text-left">
              {includesLabel}
            </h3>
            <IncludesList items={includes} />
          </div>
          {notes.map(({ label, body }) => (
            <NoteBox key={label} label={label}>
              {body}
            </NoteBox>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function ServicesPage() {
  return (
    <main className="flex-1 pb-24">
      <PageBanner image={luxuryVilla} focus="60% center" />
      <PageIntro eyebrow="Services" title="Four Ways to Work Together">
        <p>The only question is how much you want me to carry.</p>
      </PageIntro>

      {/* Page 4 of the guide: the four services at a glance. */}
      <section aria-label="Services at a glance" className="mx-auto max-w-6xl px-6">
        <ul className="grid gap-6 md:grid-cols-2">
          {servicePages.map(({ slug, name, fee, glance, bestFor, glanceNote }) => (
            <li key={slug} className="flex flex-col border border-espresso/15 bg-white/60 px-6 py-10 text-center sm:px-10">
              <h2 className="font-display text-2xl tracking-wide">
                <Link href={`#${slug}`} className="transition-colors hover:text-teal">
                  {name}
                </Link>
              </h2>
              <p className="mt-3 font-display text-2xl text-teal">{fee}</p>
              <p className="mt-2 text-sm leading-6 font-light text-espresso/70">{glanceNote}</p>
              <span aria-hidden className="mx-auto my-6 block h-px w-10 bg-teal" />
              <p className="leading-7 font-light text-espresso/80">{glance}</p>
              <p className="mt-4 leading-7 font-light text-espresso/75">
                <span className="font-normal text-espresso">Best for:</span> {bestFor}
              </p>
            </li>
          ))}
        </ul>
        <p className="mx-auto mt-10 max-w-2xl text-center leading-8 font-light text-espresso/80">{everyService}</p>
      </section>

      <div className="mt-24 grid gap-10">
        <ServiceCard service={services.stay} />
        <ServiceCard service={services.curated} />
        <ServiceCard service={services.concierge} />
        <ThemeParks />
        <ServiceCard service={services.gathering} />
      </div>

      {/* Page 10 of the guide. */}
      <section aria-labelledby="fits-heading" className="mx-auto mt-24 max-w-4xl px-6">
        <SectionHeading id="fits-heading" eyebrow="For Example" title="Which One Fits?" />
        <dl className="mt-12 divide-y divide-espresso/10 border-y border-espresso/10">
          {whichFits.map(({ trip, service, fee }) => (
            <div key={trip} className="grid gap-2 py-6 text-center sm:grid-cols-[1.4fr_1fr] sm:gap-10 sm:text-left">
              <dt className="leading-7 font-light text-espresso/80">{trip}</dt>
              <dd className="leading-7 sm:text-right">
                <span className="font-display text-lg">{service}</span>
                <span className="block font-light text-teal">{fee}</span>
              </dd>
            </div>
          ))}
        </dl>
        <p id="the-itinerary" className="mx-auto mt-10 max-w-3xl scroll-mt-8 text-center leading-8 font-light text-espresso/80">
          <span className="font-normal text-espresso">Already booked your trip?</span> {itineraryLine}
        </p>
      </section>

      <section aria-labelledby="perks-heading" className="mx-auto mt-24 max-w-6xl px-6">
        <SectionHeading id="perks-heading" eyebrow="When Available" title="Partner Perks" />
        <ul className="mt-12 grid gap-6 md:grid-cols-3">
          {partnerPerks.map(({ title, items }) => (
            <li key={title} className="border border-espresso/15 bg-white/40 px-8 py-10">
              <h3 className="mb-6 text-center font-display text-xl tracking-wide">{title}</h3>
              <IncludesList items={items} />
            </li>
          ))}
        </ul>
        <p className="mt-8 text-center text-sm font-light text-espresso/70">Not every booking comes with perks.</p>
      </section>

      <section aria-labelledby="fees-heading" className="mx-auto mt-24 max-w-3xl px-6">
        <SectionHeading id="fees-heading" eyebrow="Planning Fees" title="How Planning Fees Work" />
        <dl className="mt-12 divide-y divide-espresso/10 border-y border-espresso/10">
          {planningFeeFacts.map(({ term, body }) => (
            <div key={term} className="py-5 leading-7 font-light text-espresso/80">
              <dt className="inline font-normal text-espresso">{term}</dt> <dd className="inline">{body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="reviews-heading" className="mx-auto mt-24 max-w-6xl px-6">
        <SectionHeading id="reviews-heading" eyebrow="Kind Words" title="From the Families I've Served" />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {reviews.map(({ quote, trip }) => (
            <li key={trip} className="reveal">
              <figure className="flex h-full flex-col border border-espresso/10 bg-white/50 px-8 py-10 text-center sm:px-12">
                <span aria-hidden className="font-display text-5xl leading-none text-teal">
                  &ldquo;
                </span>
                <blockquote className="mt-4 flex-1 font-display text-lg leading-8 text-espresso italic">
                  {quote}
                </blockquote>
                <figcaption className="mt-8 text-[11px] font-light tracking-luxe text-teal uppercase">
                  {trip}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="cta-heading" className="mx-auto mt-24 max-w-2xl px-6 text-center">
        <h2 id="cta-heading" className="font-display text-3xl tracking-wide">
          Not sure which fits?
        </h2>
        <span aria-hidden className="mx-auto my-8 block h-px w-16 bg-teal" />
        <p className="leading-8 font-light text-espresso/80 sm:text-lg">
          Tell me about your trip. I&apos;ll recommend the right service on a complimentary 30-minute
          Discovery Call.
        </p>
        <Link
          href={INQUIRY_HREF}
          className="mt-10 inline-block bg-teal px-10 py-4 text-xs font-light tracking-luxe text-cream uppercase transition-colors duration-300 hover:bg-espresso"
        >
          Start Your Trip Inquiry
        </Link>
      </section>
    </main>
  );
}
