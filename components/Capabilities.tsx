import React from "react";
import Card from "./Card";
import content from "@/data/content.json";
import { SectionScheme } from "@/types/scheme";

type CapabilitiesProps = {
  align?: "center" | "left";
  scheme?: SectionScheme;
};

const Capabilities = ({
  align = "center",
  scheme,
}: CapabilitiesProps) => {
  const isCenter = align === "center";
  const { capabilities } = content;
  const activeScheme: SectionScheme =
    scheme || (capabilities as any).scheme || "blue";

  return (
    <section
      id="capabilities"
      data-scheme={activeScheme}
      className="py-xxl sm:py-3xl bg-[var(--scheme-bg)] border-y border-[var(--scheme-border)] transition-colors duration-200 relative"
    >
      <div className="container mx-auto px-md sm:px-lg lg:px-xl">
        {/* Section Header */}
        <div
          className={`w-full max-w-3xl mb-xl sm:mb-xxl space-y-sm ${
            isCenter ? "mx-auto text-center" : ""
          }`}
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--scheme-badge-bg)] border border-[var(--scheme-badge-border)] text-[var(--scheme-badge-text)] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_2.5px_0_0_var(--scheme-badge-shadow)] transition-colors select-none">
            <span className="w-2 h-2 rounded-full bg-[var(--scheme-brand)]" />
            {capabilities.tag}
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--scheme-text)] tracking-tight transition-colors">
            {capabilities.title}
          </h2>

          <p
            className={`text-[var(--scheme-text-muted)] text-base sm:text-lg leading-relaxed transition-colors ${
              isCenter ? "max-w-2xl mx-auto" : ""
            }`}
          >
            {capabilities.description}
          </p>
        </div>

        {/* 3 Columns Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg sm:gap-xl">
          {capabilities.items.map((item) => (
            <Card
              key={item.heading}
              variant="capabilities"
              heading={item.heading}
              subHeading={item.subHeading}
              content={item.content}
              link={item.link}
              image={item.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Capabilities;
