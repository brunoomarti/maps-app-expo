// src/styles/markerEditStyles.ts
import { getThemeColors } from "@/src/theme/colors";
import { StyleSheet } from "react-native";

export function getMarkerEditStyles(theme: "light" | "dark" = "light") {
    const c = getThemeColors(theme);

    return StyleSheet.create({
        page: {},
        inner: {
            paddingBlock: 12,
            justifyContent: "space-between"
        },
        colorsRow: {
            flexDirection: "row",
            marginBottom: 24,
            marginTop: 8,
        },
        colorDot: {
            width: 32,
            height: 32,
            borderRadius: 16,
            marginRight: 12,
        },
        primaryBtn: {
            marginTop: 12,
            borderRadius: 12,
            paddingVertical: 12,
            paddingHorizontal: 18,
            alignItems: "center",
            backgroundColor: c.primaryColor,
        },
        primaryBtnText: {
            color: "#fff",
            fontWeight: "600",
            fontSize: 15,
        },
        center: {
            flex: 1,
            alignItems: "center",
            justifyContent: "center",
            padding: 24,
        },
    });
}
