import { SectionHeading } from "@/components/sections/SectionHeading";
import { DetailRow, TextLink } from "@/components/ui/Editorial";

const financeHighlights = [
  {
    title: "Speed & Agility",
    details: [
      { label: "Facility size", value: "£100k–£100M" },
      { label: "Indicative terms", value: "24–48 hours" },
      { label: "Completion", value: "14 days" },
      { label: "Security", value: "Second charge" }
    ]
  },
  {
    title: "LTV",
    details: [{ label: "Facility size", value: "£250k–£100M" }]
  },
  {
    title: "Unregulated Residential and Commercial Refinance",
    details: [{ label: "Facility size", value: "£100k–£100M" }]
  }
];

export function HomeFinanceHighlights() {
  return (
    <section className="relative pb-16 lining-nums [html.light_&]:bg-[#FAF8F5]">
      <div className="container">
        <SectionHeading eyebrow="Financial Services" title="Finance structured exactly to your requirements." />

        <div className="border-t border-theme-primary lg:grid lg:grid-cols-3">
          {financeHighlights.map((item, index) => (
            <article
              key={item.title}
              className={`flex flex-col gap-6 border-theme-border py-8 lg:px-8 lg:py-10 lg:first:pl-0 lg:last:pr-0 ${index > 0 ? "lg:border-l" : ""}`}
            >
              <h3 className="display text-2xl leading-tight text-theme-primary">{item.title}</h3>
              <dl className="mt-auto text-sm">
                {item.details.map((detail) => (
                  <DetailRow key={detail.label} label={detail.label} value={detail.value} />
                ))}
              </dl>
            </article>
          ))}
        </div>

        <div className="mt-6">
          <TextLink href="/loans">Explore Financial Services</TextLink>
        </div>
      </div>
    </section>
  );
}
