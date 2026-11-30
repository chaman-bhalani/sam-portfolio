"use client";

import React, { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Card from "@/components/Card";
import CTA from "@/components/CTA";
import content from "@/data/content.json";

export default function ProjectsPage() {
  const { projectsPage, projects } = content.portfolio;
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter(
          (p) =>
            p.category === selectedCategory || p.tags.includes(selectedCategory)
        );

  return (
    <div className="min-h-screen flex flex-col bg-background-primary text-text-primary selection:bg-brand-primary selection:text-white">
      <Navbar />

      <main className="flex-1 py-xxl sm:py-3xl">
        <div className="container mx-auto px-md sm:px-lg lg:px-xl">
          {/* Header */}
          <div className="w-full max-w-3xl mb-xl sm:mb-xxl space-y-sm">
            <span className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-brand-primary">
              {projectsPage.tag}
            </span>
            <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-text-primary tracking-tight">
              {projectsPage.title}
            </h1>
            <p className="text-text-secondary text-base sm:text-lg lg:text-xl leading-relaxed">
              {projectsPage.description}
            </p>

            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-xs sm:gap-sm pt-md">
              {projectsPage.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`
                    px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all
                    cursor-pointer border
                    ${
                      selectedCategory === cat
                        ? "bg-brand-primary text-white border-blue-700 shadow-[0_3px_0_0_#1d4ed8]"
                        : "bg-background-primary text-text-secondary border-border-secondary hover:border-gray-400 hover:text-text-primary"
                    }
                  `}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Projects Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-lg sm:gap-xl">
            {filteredProjects.map((project) => (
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

          {/* Empty state if any */}
          {filteredProjects.length === 0 && (
            <div className="text-center py-xxl border border-dashed border-border-secondary rounded-xxlarge">
              <p className="text-text-secondary">
                No projects found in this category.
              </p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <div className="mt-xxl">
          <CTA />
        </div>
      </main>

      <Footer />
    </div>
  );
}
