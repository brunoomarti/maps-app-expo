import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export default function getAppStyles(theme: "light" | "dark" = "light") {
  const c = getThemeColors(theme);
  const isDark = theme === "dark";

  return StyleSheet.create({
    container: {
      alignContent: "center",
      justifyContent: "center",
      flex: 1,
      marginTop: 50,
      marginInline: 20,
      marginBottom: 20,
    },
    app: {
      alignContent: "center",
      justifyContent: "center",
      flex: 1,
      backgroundColor: c.appBackground,
    },
    pageTitle: {
      flexDirection: "row",
      gap: 12,
      marginBottom: 32,
      alignItems: "center"
    },
    backLink: {
      color: c.textPrimary,
      fontSize: 20
    },
    title: {
      fontSize: 20,
      fontWeight: "700",
      color: c.textPrimary,
    },
    inputGroup: {
      flexDirection: "column",
      gap: 2
    },
    formGroup: {
      flexDirection: "column",
      gap: 12
    },
    label: {
      fontSize: 14,
      marginBottom: 6,
      color: isDark ? c.textPrimary : "#444",
    },
    input: {
      borderWidth: 1,
      borderRadius: 10,
      paddingHorizontal: 12,
      paddingVertical: 10,
      fontSize: 15,
      borderColor: isDark ? "#444" : "#ddd",
      color: c.textPrimary,
      backgroundColor: isDark ? "#222" : "#fff",
    },
  });
}
