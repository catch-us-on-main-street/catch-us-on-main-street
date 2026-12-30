import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { PageBanner } from "../_components/page-banner";
import advisorPortrait from "../../public/advisor-portrait.jpg";
import cozumelShore from "../../public/cozumel-shore.jpg";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet Jennifer: Prosper, TX family travel advisor with 15+ years in management consulting.",
};

const highlights = [
  { value: "15+", label: "Years in management consulting" },
  { value: "Prosper, TX", label: "Home base" },
  { value: "Family of Five", label: "Traveling together" },
];

const specialties = [
  {
    title: "Disney & Universal",
    body: "A credentialed Disney and Universal advisor who knows how to make the parks magical for every age, from first visits to seasoned fans.",
  },
  {
    title: "Medical Needs",
    body: "Careful planning for travelers with medical needs, so accommodations, logistics, and timing support everyone's well-being.",
  },
  {
    title: "Food Allergies",
    body: "Thoughtful coordination with resorts, restaurants, and cruise lines so families managing food allergies can travel with confidence.",
  },
];

export default function AboutPage() {
  return (
    <main className="flex-1 pb-24">
      <PageBanner image={cozumelShore} focus="50% 40%" />
      {/* Jennifer's note, from page 2 of her guide. "Dubrovnik's is on the cover" is left out: it refers to
          the guide's cover, which isn't on the site. */}
      <section
        aria-labelledby="note-heading"
        className="mx-auto grid max-w-5xl items-center gap-14 px-6 py-20 sm:py-28 md:grid-cols-[1fr_1.2fr]"
      >
        <div className="relative mx-auto w-full max-w-sm">
          <div aria-hidden className="absolute inset-0 -translate-x-4 translate-y-4 border border-teal/40" />
          <div className="relative aspect-[4/5] overflow-hidden">
            <Image
              src={advisorPortrait}
              alt="Jennifer, founder of Catch Us on Main Street Travel Co., smiling and holding a travel magazine"
              fill
              sizes="(min-width: 768px) 24rem, 100vw"
              placeholder="blur"
              style={{ objectPosition: "50% 20%" }}
              className="object-cover"
            />
          </div>
        </div>
        <div className="grid gap-5 text-center text-base leading-8 font-light text-espresso/80 sm:text-lg md:text-left">
          <p className="text-[11px] font-light tracking-airy text-teal uppercase sm:text-xs">A Note from Jennifer</p>
          <h1 id="note-heading" className="font-display text-4xl leading-[1.15] tracking-wide text-balance text-espresso sm:text-5xl">
            You&apos;re the one who plans everything for everybody.
          </h1>
          <span aria-hidden className="mx-auto my-3 block h-px w-16 bg-teal md:mx-0" />
          <p>
            I&apos;m Jennifer Covington: wife, mom of three, and the travel advisor behind Catch Us on Main
            Street Travel Co. I plan trips for people who gather: the family of five on spring break, three
            generations on one ship, milestone birthdays, anniversaries, and the reunion everyone talks about.
          </p>
          <p>
            <span className="font-normal text-espresso">Why Main Street?</span> Every great city has one, and
            so do some of the happiest, most magical places. It&apos;s where people gather, celebrate, and
            stay a while. Yours could be anywhere.
          </p>
          <p>
            Before travel, I spent 15+ years in management consulting. It taught me to ask the right
            questions, sweat the details, and stay steady when plans change.
          </p>
          <p>
            I&apos;ve navigated travel with medical needs and food allergies myself, so I know what it takes
            for every person in your group to feel looked after.
          </p>
          <p className="font-display text-2xl leading-9 text-teal">You enjoy the trip. I carry the details.</p>
          <p className="text-base leading-7">
            <span className="font-normal text-espresso">Jennifer Covington</span>
            <br />
            Owner and Travel Advisor
          </p>
        </div>
      </section>

      <section className="mx-auto mb-24 grid max-w-5xl gap-px border-y border-espresso/10 bg-espresso/10 sm:grid-cols-3">
        {highlights.map(({ value, label }) => (
          <div key={label} className="bg-cream px-6 py-10 text-center">
            <p className="font-display text-3xl text-teal">{value}</p>
            <p className="mt-3 text-[11px] font-light uppercase tracking-luxe text-espresso/70">
              {label}
            </p>
          </div>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-6">
        <h2 className="text-center font-display text-3xl tracking-wide">
          Areas of Expertise
        </h2>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {specialties.map(({ title, body }) => (
            <article
              key={title}
              className="reveal border border-espresso/15 bg-white/40 p-10 text-center"
            >
              <h3 className="font-display text-xl tracking-wide">{title}</h3>
              <span
                aria-hidden
                className="mx-auto my-6 block h-px w-10 bg-teal"
              />
              <p className="leading-7 font-light text-espresso/75">{body}</p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-16 text-center">
        <Link
          href="/start-here"
          className="inline-block bg-teal px-10 py-4 text-xs font-light uppercase tracking-luxe text-cream transition-colors duration-300 hover:bg-espresso"
        >
          Start Your Trip Inquiry
        </Link>
      </div>
    </main>
  );
}
