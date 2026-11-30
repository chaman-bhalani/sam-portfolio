import React from "react";
import Button from "./Button";
import content from "@/data/content.json";
import { SectionScheme } from "@/types/scheme";

type CTAProps = {
  align?: "center" | "left";
  scheme?: SectionScheme;
};

const CTA = ({ align = "center", scheme }: CTAProps) => {
  const isCenter = align === "center";
  const { cta } = content;
  const activeScheme: SectionScheme = scheme || (cta as any).scheme || "dark";

  return (
    <section
      id="contact"
      data-scheme={activeScheme}
      className="py-xxl sm:py-3xl bg-[var(--scheme-bg)] transition-colors duration-200 relative overflow-hidden"
    >
      <div className="container mx-auto px-md sm:px-lg lg:px-xl">
        <div className="relative bg-[var(--scheme-card-bg)] border border-[var(--scheme-border)] rounded-xxlarge p-xl sm:p-xxl shadow-large overflow-hidden transition-colors duration-200">
          {/* Glowing ambient light orbs */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary opacity-20 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent-violet opacity-20 rounded-full blur-3xl pointer-events-none" />

          <div
            className={`relative w-full max-w-3xl space-y-md ${
              isCenter ? "mx-auto text-center" : ""
            }`}
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--scheme-badge-bg)] border border-[var(--scheme-badge-border)] text-[var(--scheme-badge-text)] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_2.5px_0_0_var(--scheme-badge-shadow)] transition-colors select-none">
              <span className="w-2 h-2 rounded-full bg-[var(--scheme-brand)] animate-pulse" />
              {cta.tag}
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--scheme-text)] tracking-tight transition-colors">
              {cta.title}
            </h2>

            <p
              className={`text-[var(--scheme-text-muted)] text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl transition-colors ${
                isCenter ? "mx-auto" : ""
              }`}
            >
              {cta.description}
            </p>

            <div
              className={`flex flex-wrap items-center gap-md pt-md ${
                isCenter ? "justify-center" : ""
              }`}
            >
              <Button href={cta.primaryCta.href} size="lg" variant="primary">
                {cta.primaryCta.label}
              </Button>
              <Button href={cta.secondaryCta.href} size="lg" variant="secondary">
                {cta.secondaryCta.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
