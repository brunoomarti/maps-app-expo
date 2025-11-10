import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Animated, TouchableOpacity, View } from "react-native";
import { getNavbarStyle } from "../styles/navbar";
import { ThemedProps } from "../types/theme";

type Props = ThemedProps & {
  tab: "map" | "favorites";
  onChangeTab: (t: "map" | "favorites") => void;
  withAnimation?: boolean;
};

export default function Navbar({ theme, tab, onChangeTab, withAnimation }: Props) {
  const styles = getNavbarStyle(theme);

  const mapAnim = useRef(new Animated.Value(tab === "map" ? 1 : 0)).current;
  const favAnim = useRef(new Animated.Value(tab === "favorites" ? 1 : 0)).current;

  useEffect(() => {
    if (!withAnimation) {
      mapAnim.setValue(tab === "map" ? 1 : 0);
      favAnim.setValue(tab === "favorites" ? 1 : 0);
      return;
    }
    Animated.parallel([
      Animated.timing(mapAnim, {
        toValue: tab === "map" ? 1 : 0,
        duration: 180,
        useNativeDriver: true,
      }),
      Animated.timing(favAnim, {
        toValue: tab === "favorites" ? 1 : 0,
        duration: 180,
        useNativeDriver: true,
      }),
    ]).start();
  }, [tab, mapAnim, favAnim, withAnimation]);

  const scaleFrom = 0.96;
  const scaleTo = 1.12;
  const iconStyle = (anim: Animated.Value) => ({
    transform: [
      {
        scale: anim.interpolate({
          inputRange: [0, 1],
          outputRange: [scaleFrom, scaleTo],
        }),
      },
    ],
    opacity: anim.interpolate({ inputRange: [0, 1], outputRange: [0.7, 1] }),
  });

  return (
    <View style={styles.shell}>
      <View style={styles.content}>
        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onChangeTab("map")}
          style={[styles.menu, tab === "map" && styles.activeMenu]}
        >
          <Animated.View style={iconStyle(mapAnim)}>
            <MaterialIcons
              name="map"
              style={tab === "map" ? styles.activeMenuIcon : styles.menuIcon}
            />
          </Animated.View>
        </TouchableOpacity>

        <TouchableOpacity
          activeOpacity={0.85}
          onPress={() => onChangeTab("favorites")}
          style={[styles.menu, tab === "favorites" && styles.activeMenu]}
        >
          <Animated.View style={iconStyle(favAnim)}>
            <MaterialIcons
              name="favorite"
              style={tab === "favorites" ? styles.activeMenuIcon : styles.menuIcon}
            />
          </Animated.View>
        </TouchableOpacity>
      </View>
    </View>
  );
}
