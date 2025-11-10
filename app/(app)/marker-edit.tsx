// app/(app)/marker-edit.tsx
import { useMarkers } from "@/src/context/markers";
import { getMarkerEditStyles } from "@/src/styles/markerEditStyles";
import getAppStyles from "@/src/styles/styles";
import type { Marker } from "@/src/types/marker";
import { StyledButton, StyledButtonText } from "@/src/ui/primaryButton";
import { MaterialIcons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import React, { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
} from "react-native";

const COLOR_OPTIONS = ["#e53935", "#ff9800", "#4caf50", "#2196f3", "#9c27b0"];

export default function MarkerEditScreen() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const scheme = useColorScheme() ?? "light";
  const appStyles = getAppStyles(scheme);
  const ui = getMarkerEditStyles(scheme);

  const { markers, updateMarker } = useMarkers();

  const marker: Marker | undefined = useMemo(
    () => markers.find((m) => String(m.id) === String(id)),
    [markers, id]
  );

  const [name, setName] = useState(marker?.name ?? "");
  const [color, setColor] = useState<string>(marker?.color || COLOR_OPTIONS[0]);

  useEffect(() => {
    if (marker) {
      setName(marker.name ?? "");
      setColor(marker.color || COLOR_OPTIONS[0]);
    }
  }, [marker]);

  const handleSave = async () => {
    if (!marker) {
      Alert.alert("Erro", "Pin não encontrado.");
      return;
    }
    const trimmed = name.trim();
    await updateMarker(marker.id, {
      name: trimmed.length ? trimmed : marker.name,
      color,
    });
    router.back();
  };

  if (!marker) {
    return (
      <View style={appStyles.app}>
        <StatusBar style={scheme === "light" ? "dark" : "light"} />
        <View style={[appStyles.container, ui.center]}>
          <Text style={appStyles.title}>Pin não encontrado</Text>
          <TouchableOpacity style={ui.primaryBtn} onPress={() => router.back()}>
            <Text style={ui.primaryBtnText}>Voltar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={appStyles.app}>
      <StatusBar style={scheme === "light" ? "dark" : "light"} />
      <View style={[appStyles.container, ui.inner]}>
        <View>
          <TouchableOpacity onPress={() => router.back()} style={appStyles.pageTitle}>
            <MaterialIcons name="arrow-back" size={24} style={appStyles.backLink} />
            <Text style={appStyles.title}>Editar pin</Text>
          </TouchableOpacity>

          <View style={appStyles.formGroup}>
            <View style={appStyles.inputGroup}>
              <Text style={appStyles.label}>Nome</Text>
              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Nome do pin"
                placeholderTextColor={scheme === "dark" ? "#777" : "#aaa"}
                style={appStyles.input}
              />
            </View>

            <View style={appStyles.inputGroup}>
              <Text style={[appStyles.label, { marginTop: 18 }]}>Cor do pin</Text>
              <View style={ui.colorsRow}>
                {COLOR_OPTIONS.map((c) => {
                  const selected = c === color;
                  return (
                    <TouchableOpacity
                      key={c}
                      style={[
                        ui.colorDot,
                        {
                          backgroundColor: c,
                          borderWidth: selected ? 3 : 1,
                          borderColor: selected ? "#ffffff" : "#dddddd",
                        },
                      ]}
                      onPress={() => setColor(c)}
                    />
                  );
                })}
              </View>
            </View>
          </View>
        </View>

        <StyledButton onPress={handleSave}>
          <StyledButtonText>Salvar</StyledButtonText>
        </StyledButton>
      </View>
    </View>
  );
}
