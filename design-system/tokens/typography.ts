export const typography = {
  fontFamily: {
    // Use Next.js font variables so the Tailwind `font-*` utilities map correctly.
    heading: ["var(--font-heading)", "sans-serif"],
    body: ["var(--font-body)", "sans-serif"],
  },

  // Desktop-first scale
  fontSize: {
    display: ["4.5rem", { lineHeight: "1.2" }], // 72px

    h1: ["3.25rem", { lineHeight: "1.2" }], // 52px
    h2: ["2.75rem", { lineHeight: "1.2" }], // 44px
    h3: ["2.25rem", { lineHeight: "1.3" }], // 36px
    h4: ["1.75rem", { lineHeight: "1.3" }], // 28px
    h5: ["1.375rem", { lineHeight: "1.4" }], // 22px
    h6: ["1rem", { lineHeight: "1.5" }], // 16px

    tagline: ["1.375rem", { lineHeight: "1.5" }], // 22px

    // Body scale
    "text-lg": ["1.375rem", { lineHeight: "1.5" }], // 22px
    "text-md": ["1.125rem", { lineHeight: "1.5" }], // 18px
    "text-base": ["1rem", { lineHeight: "1.5" }], // 16px
    "text-sm": ["0.875rem", { lineHeight: "1.5" }], // 14px
    "text-xs": ["0.75rem", { lineHeight: "1.5" }], // 12px
  },

  fontWeight: {
    light: "300",
    normal: "400",
    medium: "500",
    semibold: "600",
    bold: "700",
    extrabold: "800",
  },
};
