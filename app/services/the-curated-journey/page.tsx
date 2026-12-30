import type { Metadata } from "next";
import { ServiceDetail } from "../../_components/service-detail";
import { services } from "../../_components/site-info";
import passportsTote from "../../../public/passports-tote.jpg";

export const metadata: Metadata = {
  title: services.curated.name,
  description: `${services.curated.summary} ${services.curated.fee}.`,
};

export default function CuratedJourneyPage() {
  return <ServiceDetail slug="the-curated-journey" image={passportsTote} focus="50% 60%" />;
}
