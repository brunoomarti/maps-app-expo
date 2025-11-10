import { getMapStyles, mapTokens } from "@/src/styles/mapStyles";
import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, View } from "react-native";

type CenterPinProps = { theme: "light" | "dark" };

export default function CenterPin({ theme }: CenterPinProps) {
  const styles = getMapStyles(theme);
  const floatY = useRef(new Animated.Value(0)).current;
  const pulse = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatY, { toValue: -10, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
        Animated.timing(floatY, { toValue: 0, duration: 1200, easing: Easing.inOut(Easing.quad), useNativeDriver: true }),
      ])
    ).start();

    Animated.loop(
      Animated.sequence([
        Animated.timing(pulse, { toValue: 1, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: false }),
        Animated.timing(pulse, { toValue: 0, duration: 1500, easing: Easing.inOut(Easing.ease), useNativeDriver: false }),
      ])
    ).start();
  }, [floatY, pulse]);

  const glowSize = pulse.interpolate({ inputRange: [0, 1], outputRange: [44, 64] });
  const glowOpacity = pulse.interpolate({ inputRange: [0, 1], outputRange: [0.25, 0.65] });
  const shadowScaleX = floatY.interpolate({ inputRange: [-10, 0], outputRange: [0.9, 1.1] });
  const shadowOpacity = floatY.interpolate({ inputRange: [-10, 0], outputRange: [0.25, 0.5] });

  const pinColor = mapTokens.pinColor[theme];
  const glowColor = mapTokens.glowColor[theme];

  return (
    <>
      <View style={styles.overlayDim} pointerEvents="none" />

      <Animated.View pointerEvents="none" style={[styles.wrap, { transform: [{ translateY: floatY }] }]}>
        <Animated.View
          style={[
            styles.glow,
            { width: glowSize, height: glowSize, borderRadius: 999, backgroundColor: glowColor, opacity: glowOpacity },
          ]}
        />

        <MaterialIcons name="place" size={42} color={pinColor} style={{ textShadowColor: "#000", textShadowRadius: 6 }} />

        <Animated.View style={[styles.shadow, { opacity: shadowOpacity as any, transform: [{ scaleX: shadowScaleX as any }] }]} />
      </Animated.View>
    </>
  );
}
