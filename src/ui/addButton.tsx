import { fabStyles as styles } from "@/src/styles/fabStyles";
import { MaterialIcons } from "@expo/vector-icons";
import React, { useEffect, useRef } from "react";
import { Animated, Easing, Pressable, View } from "react-native";

type FabProps = {
  active?: boolean;
  onPress: () => void;
  disabled?: boolean;
  onCancel?: () => void;
};

export default function Fab({ active, onPress, disabled, onCancel }: FabProps) {
  const slide = useRef(new Animated.Value(active ? 1 : 0)).current;

  useEffect(() => {
    Animated.timing(slide, {
      toValue: active && onCancel ? 1 : 0,
      duration: 220,
      easing: Easing.out(Easing.quad),
      useNativeDriver: true,
    }).start();
  }, [active, onCancel, slide]);

  const translateX = slide.interpolate({
    inputRange: [0, 1],
    outputRange: [-20, 24],
  });

  const opacity = slide.interpolate({
    inputRange: [0, 0.2, 1],
    outputRange: [0, 0.3, 1],
  });

  const hasCancel = !!onCancel;

  return (
    <View pointerEvents="box-none" style={styles.wrap}>
      <View style={styles.centerArea}>
        <Pressable
          onPress={onPress}
          disabled={disabled}
          style={({ pressed }) => [
            styles.btn,
            pressed && { transform: [{ scale: 0.98 }] },
            disabled && { opacity: 0.5 },
          ]}
          accessibilityRole="button"
          accessibilityLabel={active ? "Confirmar marcador" : "Adicionar marcador"}
        >
          <MaterialIcons name={active ? "check" : "add"} size={28} color="#fff" />
        </Pressable>

        {hasCancel && (
          <Animated.View
            pointerEvents={active ? "auto" : "none"}
            style={[
              styles.cancelOverlay,
              { opacity, transform: [{ translateX }] },
            ]}
          >
            <Pressable
              onPress={onCancel}
              style={({ pressed }) => [
                styles.cancelBtn,
                pressed && { transform: [{ scale: 0.97 }] },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Cancelar adição de marcador"
            >
              <MaterialIcons name="close" size={22} color="#fff" />
            </Pressable>
          </Animated.View>
        )}
      </View>
    </View>
  );
}
