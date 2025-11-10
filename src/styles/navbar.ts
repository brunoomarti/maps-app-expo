import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export function getNavbarStyle(theme: "light" | "dark" = "light") {
  const c = getThemeColors(theme);

  return StyleSheet.create({
    shell: {
      flex: 1,
      maxHeight: 70,
      backgroundColor: c.navbarShell,
      elevation: 1,
      borderRadius: 50,
      marginTop: 20,
      borderWidth: 1,
      borderColor: c.borderColorSecondary
    },
    content: {
      flex: 1,
      padding: 10,
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 15,
    },
    menu: {
      flex: 1,
      height: "100%",
      alignItems: "center",
      justifyContent: "center",
    },
    activeMenu: {
      borderColor: c.navbarActiveBorder,
      borderWidth: 1,
      borderStyle: "solid",
      borderRadius: 50,
      backgroundColor: c.navbarActiveBackground,
    },
    menuIcon: {
      fontSize: 24,
      color: c.navbarIcon,
    },
    activeMenuIcon: {
      fontSize: 24,
      color: c.navbarIconActive,
    },
  });
}
