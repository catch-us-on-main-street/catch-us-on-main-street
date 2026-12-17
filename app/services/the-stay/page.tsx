import type { Metadata } from "next";
import { ServiceDetail } from "../../_components/service-detail";
import { services } from "../../_components/site-info";
import keyHandoff from "../../../public/key-handoff.jpg";

export const metadata: Metadata = {
  title: services.stay.name,
  description: `${services.stay.summary} ${services.stay.fee}.`,
};

export default function TheStayPage() {
  return <ServiceDetail slug="the-stay" image={keyHandoff} focus="50% 45%" />;
}
