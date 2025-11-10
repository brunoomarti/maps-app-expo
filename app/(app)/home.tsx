import { useMarkers } from "@/src/context/markers";
import type { Marker } from "@/src/types/marker";
import MarkerInfoModal from "@/src/ui/markerInfoModal";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  Animated,
  Dimensions,
  Easing,
  View,
  useColorScheme,
} from "react-native";
import FavoritesPanel from "../../src/features/favorites/FavoritesPanel";
import MapFullScreen from "../../src/features/map/MapFullscreen";
import getAppStyles from "../../src/styles/styles";
import Navbar from "../../src/ui/navbar";
import Snackbar from "../../src/ui/snackbar";

type Tab = "map" | "favorites";

type SnackConfig = {
  message: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export default function Home() {
  const scheme = useColorScheme() ?? "light";
  const styles = getAppStyles(scheme);
  const router = useRouter();
  const lastDeletedRef = useRef<Marker | null>(null);

  const { lat, lng } = useLocalSearchParams<{ lat?: string; lng?: string }>();
  const initialFocus = useMemo(() => {
    if (!lat || !lng) return null;
    const la = parseFloat(String(lat));
    const lo = parseFloat(String(lng));
    if (Number.isNaN(la) || Number.isNaN(lo)) return null;
    return { latitude: la, longitude: lo };
  }, [lat, lng]);

  const [tab, setTab] = useState<Tab>("map");
  const [focus, setFocus] = useState<{ latitude: number; longitude: number } | null>(
    initialFocus
  );
  const [highlightId, setHighlightId] = useState<string | number | null>(null);
  const [snack, setSnack] = useState<SnackConfig | null>(null);
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);

  const { addMarker, deleteMarker } = useMarkers();

  const screenW = Dimensions.get("window").width;
  const translateX = useRef(new Animated.Value(0)).current;

  // animação de troca entre abas (mapa / favoritos)
  useEffect(() => {
    Animated.timing(translateX, {
      toValue: tab === "map" ? 0 : -screenW,
      duration: 320,
      easing: Easing.out(Easing.cubic),
      useNativeDriver: true,
    }).start();
  }, [tab, screenW, translateX]);

  // abrir tela de edição a partir do modal
  const handleEditMarker = (marker: Marker) => {
    setSelectedMarker(null);
    router.push({ pathname: "/marker-edit", params: { id: String(marker.id) } });
  };

  // abrir modal ao clicar no marcador no mapa
  const handleMarkerPress = (marker: Marker) => {
    setSelectedMarker(marker);
  };

  // clicar em um favorito: foca o mapa naquele ponto e muda para aba de mapa
  const handleSelectMarker = (marker: Marker) => {
    setFocus({ latitude: marker.latitude, longitude: marker.longitude });
    setHighlightId(marker.id);
    setTab("map");
  };

  // chamado pelo mapa quando um pin é criado com sucesso
  const handleMarkerAdded = (marker: Marker) => {
    const name = marker.name || "Sem nome";

    setSnack({
      message: `Pin "${name}" adicionado`,
      actionLabel: "Editar",
      onActionPress: () => {
        router.push({
          pathname: "/marker-edit",
          params: { id: String(marker.id) },
        });
      },
    });
  };

  const handleDeleteMarker = async (marker: Marker) => {
    await deleteMarker(marker.id);

    lastDeletedRef.current = marker;

    const name = marker.name || "Sem nome";

    setSnack({
      message: `Pin "${name}" excluído`,
      actionLabel: "Desfazer",
      onActionPress: async () => {
        const backup = lastDeletedRef.current;
        if (!backup) return;

        lastDeletedRef.current = null;

        await addMarker({
          name: backup.name,
          latitude: backup.latitude,
          longitude: backup.longitude,
        });
      },
    });
  };

  return (
    <View style={styles.app}>
      <StatusBar style={scheme === "light" ? "dark" : "light"} />
      <View style={styles.container}>
        <View style={{ flex: 1, overflow: "hidden" }}>
          <Animated.View
            style={{
              flex: 1,
              width: screenW * 2,
              flexDirection: "row",
              transform: [{ translateX }],
            }}
          >
            {/* Página 1: Mapa */}
            <View style={{ width: screenW }}>
              <MapFullScreen
                theme={scheme}
                focus={focus}
                highlightId={highlightId}
                onHighlightDone={() => setHighlightId(null)}
                onMarkerAdded={handleMarkerAdded}
                onMarkerPress={handleMarkerPress}
                selectedMarkerId={selectedMarker?.id ?? null} // 👈 NOVO
              />
            </View>

            {/* Página 2: Favoritos */}
            <View style={{ width: screenW }}>
              <FavoritesPanel
                theme={scheme}
                onSelectMarker={handleSelectMarker}
                onDeleteMarker={handleDeleteMarker}
              />
            </View>
          </Animated.View>
        </View>

        {/* “Modal” de info do marker, ocupando espaço real acima do Snackbar */}
        <MarkerInfoModal
          theme={scheme}
          visible={!!selectedMarker}
          marker={selectedMarker}
          onClose={() => setSelectedMarker(null)}
          onEdit={handleEditMarker}
        />

        {/* Snackbar entre mapa e navbar */}
        <Snackbar
          theme={scheme}
          message={snack?.message ?? null}
          actionLabel={snack?.actionLabel}
          onActionPress={snack?.onActionPress}
          duration={7000}
          onHide={() => {
            setSnack(null);
            lastDeletedRef.current = null;
          }}
        />

        <Navbar
          theme={scheme}
          tab={tab}
          onChangeTab={(next) => setTab(next)}
          withAnimation
        />
      </View>
    </View>
  );
}
