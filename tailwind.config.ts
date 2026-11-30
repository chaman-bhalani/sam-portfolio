import type { Config } from "tailwindcss";
import { primitiveColors } from "./design-system/tokens/primitives/colors";
import { colors } from "./design-system/tokens/semantic/colors";
import { typography } from "./design-system/tokens/typography";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./design-system/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      //  PRIMITIVE COLORS (raw access)
      colors: {
        gray: primitiveColors.gray,
        blue: primitiveColors.blue,
        red: primitiveColors.red,
        yellow: primitiveColors.yellow,
        pink: primitiveColors.pink,
        violet: primitiveColors.violet,

        //  SEMANTIC COLORS (USE THESE MOSTLY)
        background: colors.background,
        text: colors.text,
        brand: colors.brand,
        accent: colors.accent,
        border: colors.border,
        status: colors.status,
      },

      //  SPACING
      spacing: {
        xs: "4px",
        sm: "8px",
        md: "16px",
        lg: "24px",
        xl: "32px",
        xxl: "48px",
        "3xl": "64px",
      },

      //  MAX WIDTH (explicit sizes to avoid spacing collision)
      maxWidth: {
        xs: "20rem",
        sm: "24rem",
        md: "28rem",
        lg: "32rem",
        xl: "36rem",
        "2xl": "42rem",
        "3xl": "48rem",
        "4xl": "56rem",
        "5xl": "64rem",
        "6xl": "72rem",
        "7xl": "80rem",
        full: "100%",
        none: "none",
        prose: "65ch",
      },

      //  BORDER RADIUS (UPDATED)
      borderRadius: {
        small: "4px",
        medium: "8px",
        large: "16px",
        xlarge: "24px",
        xxlarge: "32px",
        full: "9999px",
      },

      //  SHADOWS (UPDATED SCALE)
      boxShadow: {
        xxsmall: "0 1px 1px rgba(0,0,0,0.04)",
        xsmall: "0 1px 2px rgba(0,0,0,0.05)",
        small: "0 2px 4px rgba(0,0,0,0.06)",
        medium: "0 4px 6px rgba(0,0,0,0.1)",
        large: "0 10px 15px rgba(0,0,0,0.15)",
        xlarge: "0 20px 25px rgba(0,0,0,0.2)",
        xxlarge: "0 25px 50px rgba(0,0,0,0.25)",
      },

      keyframes: {
        //  Press (button click)
        press: {
          "0%": { transform: "translateY(0)", boxShadow: "0 6px 0 0 #1d4ed8" },
          "100%": {
            transform: "translateY(2px)",
            boxShadow: "0 4px 0 0 #1d4ed8",
          },
        },

        //  Lift (hover)
        lift: {
          "0%": { transform: "translateY(0)" },
          "100%": { transform: "translateY(-2px)" },
        },

        //  Pop (card hover)
        pop: {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.02)" },
        },

        //  Fade + Slide Up
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },

        //  Fade + Slide Down
        "fade-down": {
          "0%": { opacity: "0", transform: "translateY(-10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },

        //  Quick tap feedback
        tap: {
          "0%": { transform: "scale(1)" },
          "50%": { transform: "scale(0.97)" },
          "100%": { transform: "scale(1)" },
        },
      },

      animation: {
        press: "press 0.15s ease-in-out forwards",
        lift: "lift 0.15s ease-out forwards",
        pop: "pop 0.2s ease-out forwards",
        "fade-up": "fade-up 0.3s ease-out",
        "fade-down": "fade-down 0.3s ease-out",
        tap: "tap 0.15s ease-in-out",
      },

      //  TYPOGRAPHY
      fontFamily: {
        heading: typography.fontFamily.heading,
        body: typography.fontFamily.body,
      },

      fontSize: typography.fontSize,

      fontWeight: typography.fontWeight,
    },
  },

  plugins: [],
};

export default config;
