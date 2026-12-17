import type { Metadata } from "next";
import { ServiceDetail } from "../../_components/service-detail";
import { services } from "../../_components/site-info";
// The earlier photo showed Minnie Mouse ears, and the brief rules out Disney characters and logos.
import brochuresBedside from "../../../public/brochures-bedside.jpg";

export const metadata: Metadata = {
  title: services.itinerary.name,
  description: `${services.itinerary.summary} ${services.itinerary.label}, ${services.itinerary.fee}.`,
};

export default function TheItineraryPage() {
  return <ServiceDetail slug="the-itinerary" image={brochuresBedside} focus="50% 30%" />;
}
