import type { Metadata } from "next";
import { ServiceLanding, type ServiceEntry } from "@/components/sections/ServiceLanding";

export const metadata: Metadata = {
  title: "Asset Management",
  description:
    "Asset management from Berkeley Square Capital: asset and portfolio management, asset structuring, and valuation, recovery and disposals."
};

const services: ServiceEntry[] = [
  {
    id: "asset-portfolio-management",
    title: "Asset & Portfolio Management",
    text: "Ongoing oversight of your holdings to preserve, grow and optimise them, with a clear plan for each asset and regular reporting.",
    use: "a family wants one adviser overseeing assets held across several countries."
  },
  {
    id: "asset-structuring",
    title: "Asset Structuring",
    text: "Holding structures that protect value. Working alongside your legal and tax advisers, we set up how assets are owned, financed and governed.",
    use: "an investor brings assets held in several names into a single structure."
  },
  {
    id: "valuation-recovery-disposals",
    title: "Valuation, Recovery & Disposals",
    text: "Independent valuation, recovery and repatriation of assets held abroad or by third parties, and managed exits that achieve the best available price.",
    use: "a shareholder needs to value and sell a stake in an overseas business."
  }
];

const steps = [
  { title: "Initial review", text: "We take stock of the assets, how they are held and what you want to achieve." },
  { title: "Plan", text: "We agree a strategy for each holding, covering structure, risk and timing." },
  { title: "Implementation", text: "We put the plan in place with your legal, tax and banking advisers." },
  { title: "Ongoing oversight", text: "We monitor the assets, report regularly and adjust the plan as circumstances change." }
];

export default function AssetManagementPage() {
  return (
    <ServiceLanding
      eyebrow="Asset Management"
      title="Protect, grow and realise the value of your assets."
      intro="We help private clients, families and businesses look after their holdings: managing them day to day, structuring them well and, when the time comes, valuing and selling them."
      servicesHeading="Three ways we manage assets."
      services={services}
      steps={steps}
      ctaTitle="Want a view on your holdings?"
      ctaText="Tell us what you hold and what you want to achieve, and we will suggest a way forward."
      ctaLabel="Speak to the team"
      enquiryHref="/appointment?service=Asset%20management"
    />
  );
}
