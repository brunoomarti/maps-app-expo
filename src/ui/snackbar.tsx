import { getSnackbarStyles } from "@/src/styles/snackbarStyles";
import React, { useEffect, useRef, useState } from "react";
import {
  Animated,
  Easing,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from "react-native";

type SnackbarProps = {
  message: string | null;
  theme: "light" | "dark";
  duration?: number;
  actionLabel?: string;
  onActionPress?: () => void;
  containerStyle?: ViewStyle;
  onHide?: () => void;
};

const SNACKBAR_HEIGHT = 84;
const DEFAULT_DURATION = 7000;

export default function Snackbar({
  message,
  theme,
  duration = DEFAULT_DURATION,
  actionLabel,
  onActionPress,
  containerStyle,
  onHide,
}: SnackbarProps) {
  const styles = getSnackbarStyles(theme);
  const [visible, setVisible] = useState(false);
  const heightAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  const pressedRef = useRef(false);
  const onHideRef = useRef<SnackbarProps["onHide"] | null>(null);
  useEffect(() => {
    onHideRef.current = onHide;
  }, [onHide]);

  const hideNow = React.useCallback(() => {
    heightAnim.stopAnimation();
    progressAnim.stopAnimation();

    Animated.timing(heightAnim, {
      toValue: 0,
      duration: 200,
      easing: Easing.in(Easing.cubic),
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) {
        setVisible(false);
        onHideRef.current?.();
      }
    });
  }, [heightAnim, progressAnim]);

  useEffect(() => {
    if (!message) return;

    setVisible(true);
    pressedRef.current = false;

    heightAnim.stopAnimation();
    progressAnim.stopAnimation();
    heightAnim.setValue(0);
    progressAnim.setValue(1);

    Animated.timing(heightAnim, {
      toValue: 1,
      duration: 220,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: false,
    }).start();

    Animated.timing(progressAnim, {
      toValue: 0,
      duration,
      easing: Easing.linear,
      useNativeDriver: false,
    }).start(({ finished }) => {
      if (finished) hideNow();
    });
  }, [message, duration, heightAnim, progressAnim, hideNow]);

  const containerHeight = heightAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, SNACKBAR_HEIGHT],
  });

  const barWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0%", "100%"],
  });

  const handleActionPress = () => {
    if (pressedRef.current) return;
    pressedRef.current = true;
    onActionPress?.();
    hideNow();
  };

  return (
    <Animated.View
      style={[
        { height: containerHeight, overflow: "hidden" },
        containerStyle,
      ]}
    >
      {visible && message && (
        <View style={styles.wrapper}>
          <View style={styles.row}>
            <Text style={styles.text} numberOfLines={2}>
              {message}
            </Text>

            {actionLabel && (
              <TouchableOpacity onPress={handleActionPress}>
                <Text style={styles.actionText}>{actionLabel}</Text>
              </TouchableOpacity>
            )}
          </View>

          <Animated.View
            style={[styles.progress, { width: barWidth }]}
          />
        </View>
      )}
    </Animated.View>
  );
}
