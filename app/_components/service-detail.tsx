import Link from "next/link";
import type { StaticImageData } from "next/image";
import { PageBanner } from "./page-banner";
import { PageIntro } from "./page-intro";
import { IncludesList, NoteBox, ThemeParks } from "./service-blocks";
import { everyService, INQUIRY_HREF, servicePages, services, type ServiceSlug } from "./site-info";

// Page for one service. The words come from `services` in site-info.ts and the prices from
// pricing.ts, so the Services page and these pages never disagree.
export function ServiceDetail({
  slug,
  image,
  focus,
}: {
  slug: ServiceSlug;
  image: StaticImageData;
  focus?: string;
}) {
  const service = servicePages.find((s) => s.slug === slug)!;
  const others = servicePages.filter((s) => s.slug !== slug);

  return (
    <main className="flex-1 pb-24">
      <PageBanner image={image} focus={focus} />
      <PageIntro eyebrow="Services" title={service.name}>
        <p>{service.summary}</p>
      </PageIntro>

      <section className="mx-auto max-w-3xl px-6">
        <div className="border-y border-espresso/10 py-10 text-center">
          <p className="text-[11px] font-light tracking-luxe text-teal uppercase">Planning Fee</p>
          <p className="mt-3 font-display text-4xl text-espresso">{service.fee}</p>
          {service.feeNote && <p className="mt-4 leading-7 font-light text-espresso/75">{service.feeNote}</p>}
        </div>

        {service.designedFor && (
          <p className="mt-10 text-center leading-8 font-light text-espresso/80">
            <span className="font-normal text-espresso">Designed for:</span> {service.designedFor}
          </p>
        )}

        <h2 className="mt-16 text-center font-display text-3xl tracking-wide">{service.includesLabel}</h2>
        <span aria-hidden className="mx-auto mt-8 mb-10 block h-px w-16 bg-teal" />
        <div className="sm:text-lg">
          <IncludesList items={service.includes} />
        </div>

        <div className="mt-12 grid gap-4">
          {service.notes.map(({ label, body }) => (
            <NoteBox key={label} label={label}>
              {body}
            </NoteBox>
          ))}
          <NoteBox>{everyService}</NoteBox>
        </div>
      </section>

      {slug === services.concierge.slug && (
        <div className="mt-20">
          <ThemeParks />
        </div>
      )}

      <section aria-label="Next step" className="mx-auto max-w-3xl px-6">
        <div className="mt-14 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            href={INQUIRY_HREF}
            className="bg-teal px-10 py-4 text-xs font-light tracking-luxe text-cream uppercase transition-colors duration-300 hover:bg-espresso"
          >
            Start Your Trip Inquiry
          </Link>
          <Link
            href="/services"
            className="border border-espresso/30 px-10 py-4 text-xs font-light tracking-luxe text-espresso uppercase transition-colors duration-300 hover:border-teal hover:bg-teal hover:text-cream"
          >
            Compare Services
          </Link>
        </div>
      </section>

      <nav aria-label="Other services" className="mx-auto mt-24 max-w-3xl px-6 text-center">
        <p className="text-[11px] font-light tracking-airy text-teal uppercase sm:text-xs">
          Other Ways to Work Together
        </p>
        <ul className="mt-6 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap sm:gap-x-12">
          {others.map(({ slug: s, name }) => (
            <li key={s}>
              <Link
                href={`/services/${s}`}
                className="inline-block border-b border-teal/40 pb-1 font-display text-xl tracking-wide transition-colors hover:border-teal hover:text-teal"
              >
                {name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
