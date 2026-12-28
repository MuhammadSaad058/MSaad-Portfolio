import { ReactNode } from "react";

interface SectionHeadingProps {
  title: ReactNode;
  subtitle?: ReactNode;
}

const SectionHeading = ({ title, subtitle }: SectionHeadingProps) => (
  <div className="max-w-3xl">
    <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-heading text-ink tracking-tight text-balance">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-4 text-soft text-base sm:text-lg leading-relaxed text-pretty">{subtitle}</p>
    )}
  </div>
);

export default SectionHeading;
