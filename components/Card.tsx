import React from "react";
import Button from "./Button";

type CardVariant = "capabilities" | "work";

type CardProps = {
  heading: string;
  subHeading: string;
  content?: string;
  tags?: string[];
  link?: {
    label: string;
    href: string;
  };
  image: string;
  className?: string;
  variant?: CardVariant;
};

const Card = ({
  heading,
  subHeading,
  content,
  tags,
  link,
  image,
  className = "",
  variant = "capabilities",
}: CardProps) => {
  // ----------------------------------------------------
  // 1. WORK SECTION VARIANT (Relume portfolio13 card style)
  // Image on TOP, tags & action below
  // ----------------------------------------------------
  if (variant === "work") {
    return (
      <div
        className={`group flex overflow-hidden flex-col items-stretch rounded-xxlarge bg-[var(--scheme-card-bg,#ffffff)] border border-[var(--scheme-border,#dadad9)] card-tactile transform-gpu ${className}`}
      >
        {/* Top Image */}
        <div className="relative w-full aspect-[16/10] overflow-hidden border-b border-[var(--scheme-border,#dadad9)]">
          <img
            src={image}
            alt={heading}
            className="w-full h-full object-cover block group-hover:scale-105 transition-transform duration-300"
          />
        </div>

        {/* Content Below */}
        <div className="flex flex-col flex-1 p-lg sm:p-xl justify-between gap-md">
          <div className="space-y-sm">
            <h3 className="font-heading font-bold text-xl sm:text-2xl text-[var(--scheme-text,#0d0a05)] tracking-tight group-hover:text-[var(--scheme-brand,#1e90ff)] transition-colors">
              {heading}
            </h3>

            <p className="text-[var(--scheme-text-muted,#555350)] text-sm sm:text-base leading-relaxed">
              {subHeading}
            </p>

            {content && (
              <p className="text-[var(--scheme-text-muted,#555350)] text-xs sm:text-sm leading-relaxed line-clamp-2">
                {content}
              </p>
            )}

            {/* Tags */}
            {tags && tags.length > 0 && (
              <div className="flex flex-wrap gap-xs pt-xs">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-[var(--scheme-badge-bg)] text-[var(--scheme-badge-text)] border border-[var(--scheme-badge-border)] shadow-[0_2.5px_0_0_var(--scheme-badge-shadow)] select-none tracking-wide transition-colors"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
          </div>

          {link && (
            <div className="pt-sm mt-auto">
              <Button
                href={link.href}
                variant="link"
                size="sm"
              >
                {link.label}
              </Button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ----------------------------------------------------
  // 2. CAPABILITIES SECTION VARIANT (Original layout)
  // Content on TOP, image on BOTTOM
  // ----------------------------------------------------
  return (
    <div
      className={`group flex overflow-hidden flex-col items-stretch rounded-xxlarge bg-[var(--scheme-card-bg,#ffffff)] border border-[var(--scheme-border,#dadad9)] card-tactile transform-gpu ${className}`}
    >
      {/* Content on Top */}
      <div className="flex p-lg sm:p-xl flex-col justify-between grow basis-0 gap-md">
        <div className="flex flex-col gap-xs">
          <h4 className="font-heading font-semibold text-[var(--scheme-brand,#1e90ff)] text-h5">
            {heading}
          </h4>

          <h3 className="text-xl sm:text-2xl font-medium tracking-tight text-[var(--scheme-text,#0d0a05)] leading-snug">
            {subHeading}
          </h3>
        </div>

        {content && (
          <p className="m-0 text-[var(--scheme-text-muted,#555350)] text-text-sm leading-relaxed">
            {content}
          </p>
        )}

        {/* Tags */}
        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-xs pt-xs">
            {tags.map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-3 py-1 text-xs font-semibold rounded-full bg-[var(--scheme-badge-bg)] text-[var(--scheme-badge-text)] border border-[var(--scheme-badge-border)] shadow-[0_2.5px_0_0_var(--scheme-badge-shadow)] select-none tracking-wide transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        {link && (
          <div className="pt-sm mt-auto">
            <Button
              href={link.href}
              size="sm"
              variant="link"
              fullWidth
            >
              {link.label}
            </Button>
          </div>
        )}
      </div>

      {/* Image on Bottom */}
      <div className="mt-auto overflow-hidden border-t border-[var(--scheme-border,#dadad9)]">
        <img
          src={image}
          alt={heading}
          className="w-full h-48 sm:h-56 object-cover block group-hover:scale-105 transition-transform duration-300"
        />
      </div>
    </div>
  );
};

export default Card;
