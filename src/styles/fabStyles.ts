import { StyleSheet } from "react-native";

export const fabStyles = StyleSheet.create({
  wrap: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 22,
    alignItems: "center",
  },
  centerArea: {
    width: 120,
    alignItems: "center",
    justifyContent: "center",
  },
  btn: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#1e88e5",
    alignItems: "center",
    justifyContent: "center",
    elevation: 4,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    zIndex: 10,
  },
  cancelOverlay: {
    position: "absolute",
    top: 8,
    left: "60%",
  },
  cancelBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "#757575",
    alignItems: "center",
    justifyContent: "center",
    elevation: 3,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
});
