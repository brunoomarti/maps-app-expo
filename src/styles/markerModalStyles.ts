import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export function getMarkerModalStyles(theme: "light" | "dark") {
  const c = getThemeColors(theme);

  return StyleSheet.create({
    wrapper: {
      backgroundColor: c.navbarShell,
      borderWidth: 1,
      borderColor: c.borderColorSecondary,
      paddingVertical: 16,
      paddingHorizontal: 20,
      justifyContent: "space-between",
      flex: 1,
      marginTop: 20,
      borderRadius: 16,
      elevation: 2
    },
    rowTop: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    title: {
      fontSize: 18,
      fontWeight: "600",
      color: c.textPrimary,
      flexShrink: 1,
    },
    closeText: {
      fontSize: 20,
      color: c.textMuted,
      marginLeft: 10,
    },
    subtitle: {
      fontSize: 13,
      color: c.textMuted,
      marginTop: 6,
    },
    rowBottom: {
      flexDirection: "row",
      justifyContent: "flex-end",
      marginTop: 18,
    },
    editButton: {
      backgroundColor: "#2196f3",
      borderRadius: 8,
      paddingVertical: 10,
      paddingHorizontal: 20,
    },
    editButtonText: {
      color: "#fff",
      fontWeight: "500",
      fontSize: 15,
    },
  });
}
