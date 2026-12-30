import type { Metadata } from "next";
import { PageBanner } from "../_components/page-banner";
import { PageIntro } from "../_components/page-intro";
import { InquiryForm } from "../_components/inquiry-form";
import {
  clientHours,
  INQUIRY_FORM_MODE,
  INQUIRY_FORM_URL,
} from "../_components/site-info";
import { ProcessSteps } from "../_components/process-steps";
import yachtCove from "../../public/yacht-cove.jpg";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "Begin your family trip inquiry with Catch Us on Main Street in a few simple steps.",
};

export default function StartHerePage() {
  return (
    <main className="flex-1 pb-24">
      <PageBanner image={yachtCove} focus="45% center" />
      <PageIntro eyebrow="Start Here" title="Begin Your Journey">
        <p>
          Planning starts with a simple inquiry. Share who&apos;s traveling and
          what you&apos;re dreaming of, and I reply within one business day to set
          up your complimentary 30-minute Discovery Call.
        </p>
      </PageIntro>

      {/* One switch in site-info.ts decides which form clients use. Travefy until the migration is agreed. */}
      <section id="inquiry" aria-label="Trip inquiry form" className="mx-auto mb-24 max-w-4xl scroll-mt-8 px-6">
        {INQUIRY_FORM_MODE === "onsite" ? (
          <div className="border border-espresso/10 bg-white/60 px-6 py-12 sm:px-12">
            <InquiryForm />
          </div>
        ) : (
          <div className="border border-espresso/10 bg-white/60 px-6 py-12 text-center sm:px-12">
            <p className="mx-auto max-w-xl leading-8 font-light text-espresso/80">
              The Trip Inquiry Form opens in my planning portal.
            </p>
            <a
              href={INQUIRY_FORM_URL}
              className="mt-8 inline-block bg-teal px-10 py-4 text-xs font-light tracking-luxe text-cream uppercase transition-colors duration-300 hover:bg-espresso"
            >
              Start Your Trip Inquiry
            </a>
          </div>
        )}
      </section>

      <section aria-labelledby="steps-heading" className="mx-auto max-w-7xl px-6">
        <h2 id="steps-heading" className="mb-14 text-center font-display text-3xl tracking-wide sm:text-4xl">
          From First Call to Welcome Home
        </h2>
        <ProcessSteps />
      </section>


      <section className="mx-auto mt-16 max-w-3xl px-6">
        <div className="grid gap-px bg-espresso/10 sm:grid-cols-2">
          {clientHours.map(({ label, days, time }) => (
            <div key={label} className="bg-cream px-8 py-10 text-center">
              <p className="text-[11px] font-light tracking-luxe text-teal uppercase">
                {label}
              </p>
              <p className="mt-4 font-display text-xl">{days}</p>
              <p className="mt-1 font-light text-espresso/75">{time}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
