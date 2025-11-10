import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export function getFavoritesPanelStyles(theme: "light" | "dark" = "light") {
  const c = getThemeColors(theme);
  const isDark = theme === "dark";

  return StyleSheet.create({
    root: { flex: 1, width: "90%", position: "relative" },
    masked: { flex: 1, borderRadius: 20, overflow: "hidden" },
    mask: { flex: 1, backgroundColor: "black", borderRadius: 14 },

    container: {
      flex: 1,
      padding: 16,
      backgroundColor: isDark ? c.navbarShell : c.navbarShell,
      borderWidth: 1,
      borderColor: c.borderColorSecondary,
    },

    header: {
      fontSize: 18,
      fontWeight: "700",
      marginBottom: 16,
      color: c.textPrimary,
    },

    listContent: { gap: 10 },

    card: {
      borderRadius: 12,
      padding: 12,
      backgroundColor: isDark ? c.navbarActiveBackground : c.navbarActiveBackground,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderColor,
    },

    cardRow: { flexDirection: "row", alignItems: "center" },
    cardTextArea: { flex: 1 },

    name: { fontSize: 15, fontWeight: "600", color: c.textPrimary },
    coords: { marginTop: 4, fontSize: 12, color: c.textMuted },

    empty: { marginTop: 24, alignItems: "center" },
    emptyText: { color: c.textMuted },

    moreButton: { padding: 6, marginLeft: 8 },

    menu: {
      position: "absolute",
      top: 40,
      right: 10,
      minWidth: 140,
      borderRadius: 10,
      backgroundColor: c.navbarShell,
      borderWidth: StyleSheet.hairlineWidth,
      borderColor: c.borderColor,
      shadowColor: "#000",
      shadowOpacity: 0.2,
      shadowRadius: 8,
      shadowOffset: { width: 0, height: 3 },
      elevation: 4,
      zIndex: 10,
    },

    menuItem: { paddingHorizontal: 12, paddingVertical: 10 },
    menuItemText: { fontSize: 14, color: c.textPrimary },

    menuDivider: {
      height: StyleSheet.hairlineWidth,
      backgroundColor: c.borderColor,
    },
  });
}
