// src/styles/mapStyles.ts
import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export type ThemeName = "light" | "dark";

export const mapTokens = {
  pinColor: { light: "#e53935", dark: "#ff5252" },
  glowColor: { light: "#ff5555", dark: "#ff7777" },
  overlayDim: "rgba(0,0,0,0.42)",
  shadow: { light: "rgba(0,0,0,0.35)", dark: "rgba(0,0,0,0.55)" },
};

export const getMapStyles = (theme: ThemeName = "light") => {
  const c = getThemeColors(theme);

  return StyleSheet.create({
    root: {
      flex: 1, width: "90%", position: "relative", alignSelf: "auto",
    },
    masked: { flex: 1, borderRadius: 20, overflow: "hidden" },
    mask: { flex: 1, backgroundColor: "black", borderRadius: 16,  borderWidth: 1,
      borderColor: c.borderColorSecondary },
    map: { ...StyleSheet.absoluteFillObject },

    overlayDim: { ...StyleSheet.absoluteFillObject, backgroundColor: mapTokens.overlayDim },
    wrap: {
      position: "absolute",
      top: "50%",
      left: "50%",
      marginLeft: -21,
      marginTop: -42,
      alignItems: "center",
      justifyContent: "center",
    },
    glow: { position: "absolute" },
    shadow: {
      width: 28,
      height: 6,
      borderRadius: 999,
      marginTop: 4,
      backgroundColor: mapTokens.shadow[theme],
    },
  });
};
