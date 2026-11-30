import React from "react";
import Card from "./Card";
import Button from "./Button";
import content from "@/data/content.json";
import { SectionScheme } from "@/types/scheme";

export const featuredProjects = content.portfolio.projects.filter((p) =>
  content.portfolio.featuredProjectIds.includes(p.id)
);

type PortfolioProps = {
  scheme?: SectionScheme;
};

const Portfolio = ({ scheme }: PortfolioProps) => {
  const { portfolio } = content;
  const activeScheme: SectionScheme =
    scheme || (portfolio as any).scheme || "secondary";

  return (
    <section
      id="projects"
      data-scheme={activeScheme}
      className="py-xxl sm:py-3xl bg-[var(--scheme-bg)] border-t border-[var(--scheme-border)] transition-colors duration-200 relative"
    >
      <div className="container mx-auto px-md sm:px-lg lg:px-xl">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-xl sm:mb-xxl gap-md">
          <div className="w-full max-w-2xl space-y-sm">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--scheme-badge-bg)] border border-[var(--scheme-badge-border)] text-[var(--scheme-badge-text)] text-xs sm:text-sm font-semibold tracking-wide shadow-[0_2.5px_0_0_var(--scheme-badge-shadow)] transition-colors select-none">
              <span className="w-2 h-2 rounded-full bg-[var(--scheme-brand)]" />
              {portfolio.tag}
            </div>

            <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-[var(--scheme-text)] tracking-tight transition-colors">
              {portfolio.title}
            </h2>

            <p className="text-[var(--scheme-text-muted)] text-base sm:text-lg leading-relaxed transition-colors">
              {portfolio.description}
            </p>
          </div>

          <div>
            <Button
              href={portfolio.seeAllCta.href}
              variant="secondary"
              size="md"
              rightIcon={<span className="text-sm font-bold">→</span>}
            >
              {portfolio.seeAllCta.label}
            </Button>
          </div>
        </div>

        {/* Project Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg sm:gap-xl">
          {featuredProjects.map((project) => (
            <Card
              key={project.id}
              variant="work"
              heading={project.heading}
              subHeading={project.subHeading}
              content={project.content}
              tags={project.tags}
              link={project.link}
              image={project.image}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
