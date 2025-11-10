import { getMarkerModalStyles } from "@/src/styles/markerModalStyles";
import type { Marker } from "@/src/types/marker";
import React, { useEffect, useRef, useState } from "react";
import {
    Animated,
    Easing,
    Text,
    TouchableOpacity,
    View,
    ViewStyle,
} from "react-native";

type Props = {
    visible: boolean;
    marker: Marker | null;
    theme: "light" | "dark";
    onClose: () => void;
    onEdit: (marker: Marker) => void;
    containerStyle?: ViewStyle;
};

const MODAL_HEIGHT = 180;
const ANIM_DURATION_OPEN = 220;
const ANIM_DURATION_CLOSE = 180;

export default function MarkerInfoModal({
    visible,
    marker,
    theme,
    onClose,
    onEdit,
    containerStyle,
}: Props) {
    const styles = getMarkerModalStyles(theme);

    const heightAnim = useRef(new Animated.Value(0)).current;
    const [internalVisible, setInternalVisible] = useState(false);
    const [currentMarker, setCurrentMarker] = useState<Marker | null>(null);

    useEffect(() => {
        // ABRIR
        if (visible && marker) {
            // sempre troca o conteúdo
            setCurrentMarker(marker);

            // se ainda não estava visível, anima abrir
            if (!internalVisible) {
                setInternalVisible(true);

                heightAnim.stopAnimation();
                heightAnim.setValue(0);

                Animated.timing(heightAnim, {
                    toValue: 1,
                    duration: ANIM_DURATION_OPEN,
                    easing: Easing.out(Easing.cubic),
                    useNativeDriver: false,
                }).start();
            }

            // se já estava visível, não mexe na animação (só conteúdo mudou)
            return;
        }

        // FECHAR
        if (!visible && internalVisible) {
            heightAnim.stopAnimation();

            Animated.timing(heightAnim, {
                toValue: 0,
                duration: ANIM_DURATION_CLOSE,
                easing: Easing.in(Easing.cubic),
                useNativeDriver: false,
            }).start(({ finished }) => {
                if (finished) {
                    setInternalVisible(false);
                    setCurrentMarker(null);
                }
            });
        }
    }, [visible, marker, internalVisible, heightAnim]);

    if (!internalVisible && !currentMarker) {
        return (
            <Animated.View
                style={[{ height: 0, overflow: "hidden" }, containerStyle]}
            />
        );
    }

    const containerHeight = heightAnim.interpolate({
        inputRange: [0, 1],
        outputRange: [0, MODAL_HEIGHT],
    });

    const m = currentMarker;
    if (!m) {
        return (
            <Animated.View
                style={[{ height: containerHeight, overflow: "hidden" }, containerStyle]}
            />
        );
    }

    const latNum = Number(m.latitude);
    const lngNum = Number(m.longitude);

    const latLabel =
        Number.isFinite(latNum) ? latNum.toFixed(5) : String(m.latitude ?? "?");
    const lngLabel =
        Number.isFinite(lngNum) ? lngNum.toFixed(5) : String(m.longitude ?? "?");


    return (
        <Animated.View
            style={[
                { height: containerHeight, overflow: "hidden" },
                containerStyle,
            ]}
        >
            <View style={styles.wrapper}>
                <View style={styles.rowTop}>
                    <Text style={styles.title}>{m.name || "Sem nome"}</Text>
                    <TouchableOpacity onPress={onClose}>
                        <Text style={styles.closeText}>✕</Text>
                    </TouchableOpacity>
                </View>

                <Text style={styles.subtitle}>
                    Lat: {latLabel} | Lng: {lngLabel}
                </Text>

                <View style={styles.rowBottom}>
                    <TouchableOpacity
                        style={styles.editButton}
                        onPress={() => onEdit(m)}
                    >
                        <Text style={styles.editButtonText}>Editar</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Animated.View>
    );
}
