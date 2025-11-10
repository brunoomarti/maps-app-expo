// src/theme/colors.ts
export type ThemeName = "light" | "dark";

const THEME_COLORS: Record<ThemeName, any> = {
  light: {
    appBackground: "#e2e5ebff",

    navbarShell: "#ffffff",
    navbarActiveBorder: "rgba(120,171,238,1)",
    navbarActiveBackground: "rgba(246,249,255,1)",
    navbarIcon: "rgba(108,108,108,1)",
    navbarIconActive: "rgba(62,139,240,1)",
    borderColor: "#d2d2d2ff",
    borderColorSecondary: "#f2f2f2ff",

    primaryColor: "rgba(57, 125, 214, 1)",

    textPrimary: "#222222",
    textMuted: "rgba(108,108,108,1)",
  },

  dark: {
    appBackground: "#121212",

    navbarShell: "#1e1e1e",
    navbarActiveBorder: "rgba(80,130,220,1)",
    navbarActiveBackground: "rgba(53,53,53,1)",
    navbarIcon: "rgba(200,200,200,1)",
    navbarIconActive: "rgba(120,171,238,1)",
    borderColor: "#6c6c6cff",
    borderColorSecondary: "#313131ff",

    primaryColor: "rgba(57, 125, 214, 1)",

    textPrimary: "#f5f5f5",
    textMuted: "rgba(200,200,200,1)",
  },
};

export function getThemeColors(theme: ThemeName = "light") {
  return THEME_COLORS[theme];
}
