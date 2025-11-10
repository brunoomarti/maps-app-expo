import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export const getSnackbarStyles = (theme: "light" | "dark" = "light") => {
    const c = getThemeColors(theme);

    return StyleSheet.create({
        wrapper: {
            marginTop: 20,
            height: 64,
            width: "100%",
            alignSelf: "center",
            borderRadius: 16,
            borderWidth: 1,
            paddingHorizontal: 16,
            paddingTop: 10,
            paddingBottom: 6,
            justifyContent: "space-between",
            backgroundColor: c.navbarShell,
            borderColor: c.borderColorSecondary,
        },
        row: {
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 8,
        },
        text: {
            fontSize: 14,
            flex: 1,
            color: c.textPrimary,
        },
        actionText: {
            fontSize: 14,
            fontWeight: "600",
            color: c.navbarIconActive,
        },
        progress: {
            marginTop: 8,
            height: 3,
            borderRadius: 999,
            backgroundColor: c.navbarIconActive,
        },
    });
};
