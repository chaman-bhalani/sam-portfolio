import { primitiveColors } from "../primitives/colors";

export const colors = {
  // Backgrounds
  background: {
    primary: "#FFFFFF",
    secondary: primitiveColors.gray[50],
    tertiary: primitiveColors.gray[100],
    inverse: primitiveColors.gray[900],
    blue: primitiveColors.blue[50],
    pink: primitiveColors.pink[50],
    yellow: primitiveColors.yellow[50],
    violet: primitiveColors.violet[50],
    red: primitiveColors.red[50],
  },

  // Text
  text: {
    primary: primitiveColors.gray[900],
    secondary: primitiveColors.gray[400],
    muted: primitiveColors.gray[300],
    inverse: "#FFFFFF",
  },

  // Brand / Actions
  brand: {
    primary: primitiveColors.blue[500],
    primaryHover: primitiveColors.blue[600],
  },

  // Accent colors
  accent: {
    red: primitiveColors.red[500],
    yellow: primitiveColors.yellow[500],
    pink: primitiveColors.pink[500],
    violet: primitiveColors.violet[500],
  },

  // Borders
  border: {
    primary: primitiveColors.gray[200],
    secondary: primitiveColors.gray[100],
  },

  // Status
  status: {
    success: primitiveColors.blue[500],
    error: primitiveColors.red[500],
    warning: primitiveColors.yellow[500],
    info: primitiveColors.violet[500],
  },
};
