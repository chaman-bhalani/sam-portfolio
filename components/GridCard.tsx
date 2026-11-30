import React from "react";
import Button from "./Button";
import content from "@/data/content.json";

type CardProps = {
  variant?: "stat" | "image";
  heading?: string; // Number/Stat for 'stat' variant
  subHeading?: string; // Title for 'stat' variant
  content?: string;
  link?: {
    label: string;
    href: string;
  };
  image?: string;
  className?: string;
  accentColor?: string; // Chromatic accent color for number
};

const Card = ({
  variant = "stat",
  heading,
  subHeading,
  content,
  link,
  image,
  className = "",
  accentColor,
}: CardProps) => {
  const baseStyles =
    "flex overflow-hidden flex-col items-stretch rounded-xxlarge border border-[var(--scheme-border,#dadad9)] bg-[var(--scheme-card-bg,#ffffff)] card-tactile transform-gpu";

  if (variant === "image" && image) {
    return (
      <div className={`${baseStyles} h-full min-h-56 ${className}`}>
        <img src={image} alt="" className="w-full h-full object-cover block hover:scale-105 transition-transform duration-300" />
      </div>
    );
  }

  const numberColor = accentColor || "text-[var(--scheme-brand,#1e90ff)]";

  return (
    <div className={`${baseStyles} ${className}`}>
      <div className="flex p-lg sm:p-xl flex-col justify-between grow basis-0 gap-md">
        <div className="flex flex-col">
          {/* If it's a stat, heading is the large number with chromatic color */}
          <h4
            className={`font-heading font-bold tracking-tight ${
              variant === "stat"
                ? `text-4xl sm:text-5xl lg:text-6xl ${numberColor}`
                : "text-2xl text-[var(--scheme-text,#0d0a05)]"
            }`}
          >
            {heading}
          </h4>
        </div>

        <div>
          <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[var(--scheme-text,#0d0a05)] leading-snug">
            {subHeading}
          </h3>
          {content && (
            <p className="m-0 mt-2 text-[var(--scheme-text-muted,#555350)] text-sm sm:text-base leading-relaxed">
              {content}
            </p>
          )}
        </div>

        {link && (
          <div className="mt-auto pt-sm">
            <Button
              href={link.href}
              size="sm"
              variant="secondary"
              fullWidth
            >
              {link.label}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

// Colors from design-system/tokens for varied metrics
const ACCENT_COLORS = [
  "text-[var(--scheme-brand,#1e90ff)]", // Metric 1 (uses scheme brand)
  "",                                   // Image
  "text-[#CCA751]",                     // Metric 2 (Golden Tainoi)
  "text-accent-violet",                 // Metric 3 (Electric Violet)
  "",                                   // Image
];

const StatsGrid = () => {
  const { stats } = content;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-lg sm:gap-xl auto-rows-fr">
      {stats.items.map((item, idx) => (
        <Card
          key={idx}
          variant={(item.variant as "stat" | "image") || "stat"}
          heading={item.heading}
          subHeading={item.subHeading}
          content={item.content}
          image={item.image}
          className={item.className}
          accentColor={ACCENT_COLORS[idx]}
        />
      ))}
    </div>
  );
};

export default StatsGrid;
