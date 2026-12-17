import type { Metadata } from "next";
import { ServiceDetail } from "../../_components/service-detail";
import { services } from "../../_components/site-info";
import familyHug from "../../../public/family-hug.jpg";

export const metadata: Metadata = {
  title: services.concierge.name,
  description: `${services.concierge.summary} ${services.concierge.fee}.`,
};

export default function ConciergeJourneyPage() {
  return <ServiceDetail slug="the-concierge-journey" image={familyHug} focus="50% 30%" />;
}
