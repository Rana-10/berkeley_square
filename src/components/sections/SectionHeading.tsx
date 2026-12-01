import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
};

export function SectionHeading({ as: Heading = "h2", eyebrow, title, description, className }: SectionHeadingProps) {
  return (
    <div className={cn("office-heading mb-10", className)}>
      {eyebrow ? <p className="eyebrow mb-3">{eyebrow}</p> : null}
      <Heading className="display text-2xl sm:text-3xl md:text-4xl leading-tight text-white [html.light_&]:text-[#121316]">
        {title}
      </Heading>
      {description ? (
        <p className="mt-3 text-sm leading-relaxed text-legacy-muted md:text-base [html.light_&]:text-[#555d6b]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
