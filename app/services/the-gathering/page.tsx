import type { Metadata } from "next";
import { ServiceDetail } from "../../_components/service-detail";
import { services } from "../../_components/site-info";
import passportsOrganizer from "../../../public/passports-organizer.jpg";

export const metadata: Metadata = {
  title: services.gathering.name,
  description: `${services.gathering.summary} ${services.gathering.fee}.`,
};

export default function GatheringPage() {
  return <ServiceDetail slug="the-gathering" image={passportsOrganizer} focus="50% 30%" />;
}
