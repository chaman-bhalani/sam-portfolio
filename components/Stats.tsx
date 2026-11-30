import React from "react";
import StatsGrid from "./GridCard";
import content from "@/data/content.json";
import { SectionScheme } from "@/types/scheme";

type StatsProps = {
  align?: "center" | "left";
  scheme?: SectionScheme;
};

const Stats = ({ align = "center", scheme }: StatsProps) => {
  const isCenter = align === "center";
  const { stats } = content;
  const activeScheme: SectionScheme =
    scheme || (stats as any).scheme || "neutral";

  return (
    <section
      id="stats"
      data-scheme={activeScheme}
      className="py-xxl sm:py-3xl bg-[var(--scheme-bg)] transition-colors duration-200 relative"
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
            {stats.tag}
          </div>

          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--scheme-text)] tracking-tight transition-colors">
            {stats.title}
          </h2>

          <p
            className={`text-[var(--scheme-text-muted)] text-base sm:text-lg leading-relaxed transition-colors ${
              isCenter ? "max-w-2xl mx-auto" : ""
            }`}
          >
            {stats.description}
          </p>
        </div>

        {/* Stats Grid */}
        <StatsGrid />
      </div>
    </section>
  );
};

export default Stats;
