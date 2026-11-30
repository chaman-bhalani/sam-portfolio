import React from "react";
import Button from "./Button";
import content from "@/data/content.json";
import { SectionScheme } from "@/types/scheme";

type HeroProps = {
  scheme?: SectionScheme;
};

const Hero = ({ scheme }: HeroProps) => {
  const { hero } = content;
  const activeScheme: SectionScheme = scheme || (hero as any).scheme || "neutral";

  return (
    <section
      id="about"
      data-scheme={activeScheme}
      className="py-xxl sm:py-3xl bg-[var(--scheme-bg)] transition-colors duration-200 relative overflow-hidden"
    >
      <div className="container mx-auto px-md sm:px-lg lg:px-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-xl items-center">
          {/* Left Column: Copy & Actions */}
          <div className="lg:col-span-7 space-y-lg">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--scheme-badge-bg)] border border-[var(--scheme-badge-border)] text-[var(--scheme-badge-text)] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_2.5px_0_0_var(--scheme-badge-shadow)] transition-colors select-none">
              <span className="w-2 h-2 rounded-full bg-[var(--scheme-brand)] animate-pulse" />
              {hero.badge}
            </div>

            {/* H1 Heading */}
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-[var(--scheme-text)] leading-[1.15] tracking-tight transition-colors">
              {hero.title}
            </h1>

            {/* Subheading / Paragraph */}
            <p className="text-[var(--scheme-text-muted)] text-base sm:text-lg lg:text-xl leading-relaxed max-w-2xl transition-colors">
              {hero.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-md pt-sm">
              <Button href={hero.primaryCta.href} size="lg" variant="primary">
                {hero.primaryCta.label}
              </Button>
              <Button href={hero.secondaryCta.href} size="lg" variant="secondary">
                {hero.secondaryCta.label}
              </Button>
            </div>

            {/* Micro stats / Trust badges */}
            <div className="pt-md flex flex-wrap items-center gap-lg text-[var(--scheme-text-muted)] text-text-sm border-t border-[var(--scheme-border)] transition-colors">
              {hero.microStats.map((stat, idx) => (
                <React.Fragment key={stat.label}>
                  <div className="flex items-center gap-2">
                    <span className="font-heading font-bold text-[var(--scheme-text)] text-lg">
                      {stat.value}
                    </span>
                    <span>{stat.label}</span>
                  </div>
                  {idx < hero.microStats.length - 1 && (
                    <div className="w-1 h-1 rounded-full bg-[var(--scheme-border)]" />
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Right Column: Code & UI Preview Card */}
          <div className="lg:col-span-5">
            <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
              {/* Terminal / Code Card */}
              <div className="relative bg-[var(--scheme-card-bg)] border border-[var(--scheme-border)] rounded-xxlarge hero-developer-box overflow-hidden transition-colors">
                {/* Window header */}
                <div className="flex items-center justify-between px-lg py-md border-b border-[var(--scheme-border)] bg-background-secondary/60">
                  <div className="flex items-center gap-1.5">
                    <div className="w-3 h-3 rounded-full bg-accent-red" />
                    <div className="w-3 h-3 rounded-full bg-accent-yellow" />
                    <div className="w-3 h-3 rounded-full bg-green-500" />
                  </div>
                  <span className="text-xs font-mono text-[var(--scheme-text-muted)]">
                    {hero.codePreview.fileName}
                  </span>
                  <div className="w-12" />
                </div>

                {/* Window content */}
                <div className="p-lg font-mono text-xs sm:text-sm leading-relaxed space-y-2 text-[var(--scheme-text)]">
                  <p>
                    <span className="text-blue-600 font-semibold">const</span>{" "}
                    <span className="text-purple-600">developer</span> = &#123;
                  </p>
                  <p className="pl-4">
                    name:{" "}
                    <span className="text-green-600 font-medium">
                      &quot;{hero.codePreview.developer.name}&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    role:{" "}
                    <span className="text-green-600 font-medium">
                      &quot;{hero.codePreview.developer.role}&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    experience:{" "}
                    <span className="text-amber-600 font-medium">
                      &quot;{hero.codePreview.developer.experience}&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    stack: [
                    {hero.codePreview.developer.stack.map((tech, index) => (
                      <React.Fragment key={tech}>
                        <span className="text-green-600">&quot;{tech}&quot;</span>
                        {index < hero.codePreview.developer.stack.length - 1 && ", "}
                      </React.Fragment>
                    ))}
                    ],
                  </p>
                  <p className="pl-4">
                    focus:{" "}
                    <span className="text-green-600 font-medium">
                      &quot;{hero.codePreview.developer.focus}&quot;
                    </span>
                    ,
                  </p>
                  <p className="pl-4">
                    status:{" "}
                    <span className="text-[var(--scheme-brand)] font-bold">
                      &quot;{hero.codePreview.developer.status}&quot;
                    </span>
                  </p>
                  <p>&#125;;</p>
                </div>

                {/* Bottom preview pill bar */}
                <div className="px-lg py-md border-t border-[var(--scheme-border)] bg-background-secondary/30 flex items-center justify-between text-xs text-[var(--scheme-text-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    {hero.codePreview.footerBadge}
                  </span>
                  <span className="font-semibold text-[var(--scheme-text)]">
                    {hero.codePreview.version}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
