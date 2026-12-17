import type { Metadata } from "next";
import Link from "next/link";
import { PageBanner } from "../_components/page-banner";
import { PageIntro } from "../_components/page-intro";
import { SectionHeading } from "../_components/section-heading";
import { IncludesList, NoteBox, StayOptions } from "../_components/service-blocks";
import { prices, usd } from "../_components/pricing";
import { INQUIRY_HREF, planningFeeFacts, reviews, services } from "../_components/site-info";
import luxuryVilla from "../../public/luxury-villa.jpg";

export const metadata: Metadata = {
  title: "Services",
  description: `Three ways to work together: The Concierge Journey from ${usd(prices.concierge)}, The Stay, and The Itinerary, plus group trips and family reunions.`,
};

const { concierge, stay, itinerary, groups } = services;

const textLink =
  "inline-block border-b border-teal/40 pb-1 text-xs font-light tracking-luxe uppercase transition-colors hover:border-teal hover:text-teal";

export default function ServicesPage() {
  return (
    <main className="flex-1 pb-24">
      <PageBanner image={luxuryVilla} focus="60% center" />
      <PageIntro eyebrow="Services" title="How We Work Together">
        <p>
          Three ways to work together. The only question is how much of the work you want me to carry.
        </p>
      </PageIntro>

      {/* The Concierge Journey: the signature service, so it leads and gets the widest card. */}
      <section aria-labelledby="concierge-heading" className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 border border-espresso/15 bg-white/60 px-6 py-12 sm:px-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
          <div className="text-center md:text-left">
            <p className="text-[11px] font-light tracking-luxe text-teal uppercase">
              {concierge.label} · {concierge.fee}
            </p>
            <h2 id="concierge-heading" className="mt-4 font-display text-3xl tracking-wide sm:text-4xl">
              {concierge.name}
            </h2>
            <span aria-hidden className="mx-auto my-8 block h-px w-16 bg-teal md:mx-0" />
            <p className="leading-8 font-light text-espresso/80 sm:text-lg">{concierge.summary}</p>
            <p className="mt-6 leading-7 font-light text-espresso/75">
              <span className="font-normal text-espresso">Best for:</span> {concierge.bestFor}
            </p>
            <p className="mt-8">
              <Link href={`/services/${concierge.slug}`} className={textLink}>
                More About {concierge.name} <span aria-hidden>→</span>
              </Link>
            </p>
          </div>
          <IncludesList items={concierge.includes} />
        </div>
      </section>

      <section aria-labelledby="stay-heading" className="mx-auto mt-24 max-w-6xl px-6">
        <SectionHeading id="stay-heading" title={stay.name} />
        <p className="mx-auto mt-8 max-w-2xl text-center leading-8 font-light text-espresso/80 sm:text-lg">
          {stay.summary}
        </p>
        <div className="mt-12">
          <StayOptions />
        </div>
        <div className="mx-auto mt-10 grid max-w-3xl gap-8">
          <IncludesList items={stay.includes} />
          <NoteBox label="Not included:">{stay.notIncluded}</NoteBox>
        </div>
        <p className="mt-8 text-center">
          <Link href={`/services/${stay.slug}`} className={textLink}>
            More About {stay.name} <span aria-hidden>→</span>
          </Link>
        </p>
      </section>

      <section aria-labelledby="itinerary-heading" className="mx-auto mt-24 max-w-6xl px-6">
        <div className="grid gap-12 border border-espresso/15 bg-white/40 px-6 py-12 sm:px-12 md:grid-cols-[1fr_1.15fr] md:gap-16">
          <div className="text-center md:text-left">
            <p className="text-[11px] font-light tracking-luxe text-teal uppercase">
              {itinerary.label} · {itinerary.fee}
            </p>
            <h2 id="itinerary-heading" className="mt-4 font-display text-3xl tracking-wide sm:text-4xl">
              {itinerary.name}
            </h2>
            <span aria-hidden className="mx-auto my-8 block h-px w-16 bg-teal md:mx-0" />
            <p className="leading-8 font-light text-espresso/80 sm:text-lg">{itinerary.summary}</p>
            <p className="mt-8">
              <Link href={`/services/${itinerary.slug}`} className={textLink}>
                More About {itinerary.name} <span aria-hidden>→</span>
              </Link>
            </p>
          </div>
          <div className="grid content-start gap-8">
            <IncludesList items={itinerary.includes} />
            <NoteBox>{itinerary.note}</NoteBox>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-6xl gap-6 px-6 md:grid-cols-2">
        <article aria-labelledby="groups-heading" className="border border-espresso/15 bg-white/40 p-10 text-center">
          <p className="text-[11px] font-light tracking-luxe text-teal uppercase">{groups.label}</p>
          <h2 id="groups-heading" className="mt-4 font-display text-2xl tracking-wide">
            {groups.name}
          </h2>
          <span aria-hidden className="mx-auto my-6 block h-px w-10 bg-teal" />
          <p className="leading-7 font-light text-espresso/75">{groups.summary}</p>
        </article>
        <article aria-labelledby="booked-heading" className="border border-espresso/15 bg-white/40 p-10 text-center">
          <h2 id="booked-heading" className="font-display text-2xl tracking-wide">
            Already booked?
          </h2>
          <span aria-hidden className="mx-auto my-6 block h-px w-10 bg-teal" />
          <p className="leading-7 font-light text-espresso/75">
            Send me your confirmation. Within a limited window, I can often step in as your advisor on hotel
            and cruise bookings, at no cost to you.
          </p>
        </article>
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
          Tell me about your trip. I&apos;ll recommend the right service on a complimentary 15-minute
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
