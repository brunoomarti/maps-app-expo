import { useMarkers } from "@/src/context/markers";
import { getMapStyles } from "@/src/styles/mapStyles";
import type { Marker as MarkerModel } from "@/src/types/marker";
import Fab from "@/src/ui/addButton";
import { MaterialIcons } from "@expo/vector-icons";
import MaskedView from "@react-native-masked-view/masked-view";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useMemo, useRef, useState } from "react";
import { Alert, Animated, View } from "react-native";
import MapView, { Marker as MapMarker, PROVIDER_GOOGLE, Region } from "react-native-maps";
import CenterPin from "./centerPin";

type Props = {
  theme: "light" | "dark";
  focus?: { latitude: number; longitude: number } | null;
  onMarkerAdded?: (marker: MarkerModel) => void;
  highlightId?: string | number | null;
  onHighlightDone?: () => void;
  onMarkerPress?: (marker: MarkerModel) => void;
  selectedMarkerId?: string | number | null;
};

const DEFAULT_REGION: Region = {
  latitude: -20.319,
  longitude: -40.338,
  latitudeDelta: 0.05,
  longitudeDelta: 0.05,
};

export default function MapFullScreen({
  theme,
  focus,
  onMarkerAdded,
  highlightId,
  onHighlightDone,
  onMarkerPress,
  selectedMarkerId,
}: Props) {
  const styles = getMapStyles(theme);
  const router = useRouter();
  const mapRef = useRef<MapView | null>(null);
  const [region, setRegion] = useState<Region>(DEFAULT_REGION);
  const [placing, setPlacing] = useState(false);
  const { markers, addMarker } = useMarkers();

  const [highlightedId, setHighlightedId] = useState<string | number | null>(null);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const loopRef = useRef<Animated.CompositeAnimation | null>(null);

  useEffect(() => {
    if (highlightId == null) return;
    setHighlightedId(highlightId);
  }, [highlightId]);

  useEffect(() => {
    if (highlightedId == null) {
      loopRef.current?.stop();
      loopRef.current = null;
      scaleAnim.setValue(1);
      return;
    }
    loopRef.current?.stop();
    scaleAnim.setValue(1);
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(scaleAnim, { toValue: 1.3, duration: 350, useNativeDriver: true }),
        Animated.timing(scaleAnim, { toValue: 1.0, duration: 350, useNativeDriver: true }),
      ])
    );
    loopRef.current = loop;
    loop.start();
    const timer = setTimeout(() => {
      setHighlightedId(null);
      onHighlightDone?.();
    }, 3000);
    return () => { clearTimeout(timer); loopRef.current?.stop(); };
  }, [highlightedId, onHighlightDone, scaleAnim]);

  const mapStyle = useMemo(() => {
    try {
      const light = require("../../../assets/map-styles/map-light.json");
      const dark = require("../../../assets/map-styles/map-dark.json");
      return theme === "dark" ? dark : light;
    } catch {
      return [];
    }
  }, [theme]);

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== "granted") {
          Alert.alert("Permissão negada", "Não foi possível acessar sua localização.");
          return;
        }
        const { coords } = await Location.getCurrentPositionAsync({ accuracy: Location.Accuracy.Balanced });
        const userRegion: Region = { latitude: coords.latitude, longitude: coords.longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 };
        setRegion(userRegion);
        mapRef.current?.animateToRegion(userRegion, 800);
      } catch (e) {
        console.warn("Erro ao obter localização:", e);
      }
    })();
  }, []);

  useEffect(() => {
    if (focus && mapRef.current) {
      const next: Region = { latitude: focus.latitude, longitude: focus.longitude, latitudeDelta: 0.01, longitudeDelta: 0.01 };
      setRegion(next);
      mapRef.current.animateToRegion(next, 700);
    }
  }, [focus]);

  const buildMarkerTitle = async (lat: number, lng: number): Promise<string> => {
    try {
      const results = await Location.reverseGeocodeAsync({ latitude: lat, longitude: lng });
      if (!results || !results.length) return "Ponto no mapa";
      const addr: any = results[0];
      const rawNameRaw: string = (addr.name || "").trim();
      const street: string = (addr.street || "").trim();
      const streetNumberRaw: string = (addr.streetNumber || "").trim();
      const city: string = (addr.city || addr.subregion || "").trim();
      const isSn = (v: string) => /^s\/?n$/i.test(v.trim());
      const rawName = isSn(rawNameRaw) ? "" : rawNameRaw;
      const streetNumber = isSn(streetNumberRaw) ? "" : streetNumberRaw;
      const isProbablyCommerce = !!rawName && /[a-zA-ZÀ-ÿ]/.test(rawName) && (!street || !rawName.toLowerCase().includes(street.toLowerCase()));
      if (isProbablyCommerce) return rawName;
      let title = "";
      if (street) {
        title = street;
        const numberFromName = rawName && /^\d+/.test(rawName) && !streetNumber ? rawName : streetNumber;
        if (numberFromName) title += `, ${numberFromName}`;
      } else if (rawName) {
        title = rawName;
      }
      if (city) title = title ? `${title} - ${city}` : city;
      return title || "Ponto no mapa";
    } catch (e) {
      console.warn("Erro no reverse geocode:", e);
      return "Ponto no mapa";
    }
  };

  const onTogglePlaceMode = async () => {
    if (!placing) { setPlacing(true); return; }
    try {
      const { latitude, longitude } = region;
      const name = await buildMarkerTitle(latitude, longitude);
      const created = await addMarker({ name, latitude, longitude });
      onMarkerAdded?.(created);
    } catch (e) {
      console.error("Erro ao salvar marcador:", e);
      Alert.alert("Erro", "Não foi possível salvar o pin. Tente novamente.");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <View style={styles.root}>
      <MaskedView style={styles.masked} maskElement={<View style={styles.mask} />}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          customMapStyle={mapStyle as any}
          initialRegion={DEFAULT_REGION}
          onRegionChangeComplete={(r) => setRegion(r)}
          showsUserLocation
          showsMyLocationButton={false}
        >
          {!placing &&
            markers.map((m) => {
              const lat = Number(m.latitude);
              const lng = Number(m.longitude);

              if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
                console.warn("Marcador com coordenadas inválidas ignorado:", {
                  id: m.id,
                  name: m.name,
                  latitude: m.latitude,
                  longitude: m.longitude,
                });
                return null;
              }

              const isHighlighted = highlightedId != null && highlightedId === m.id;
              const dimByHighlight = highlightedId != null && highlightedId !== m.id;
              const dimBySelected =
                selectedMarkerId != null && selectedMarkerId !== m.id;
              const isDimmed = dimByHighlight || dimBySelected;

              return (
                <MapMarker
                  key={m.id}
                  coordinate={{ latitude: lat, longitude: lng }}
                  onPress={() => onMarkerPress?.(m)}
                >
                  <Animated.View
                    style={{
                      transform: [{ scale: isHighlighted ? (scaleAnim as any) : 1 }],
                      opacity: isDimmed ? 0.35 : 1,
                    }}
                  >
                    <MaterialIcons
                      name="place"
                      size={36}
                      color={m.color || (theme === "dark" ? "#ff5252" : "#e53935")}
                    />
                  </Animated.View>
                </MapMarker>
              );
            })}
        </MapView>
      </MaskedView>

      {placing && <CenterPin theme={theme} />}
      <Fab active={placing} onPress={onTogglePlaceMode} onCancel={() => setPlacing(false)} />
    </View>
  );
}
