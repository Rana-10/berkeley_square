import type { Metadata } from "next";
import { PropertyJourneyPage } from "@/components/property/PropertyJourneyPage";
import { getPropertyJourney } from "@/data/property-journeys";

const journey = getPropertyJourney("mortgages");

export const metadata: Metadata = {
  title: journey.metaTitle,
  description: journey.metaDescription
};

export default function Page() {
  return <PropertyJourneyPage slug="mortgages" />;
}
