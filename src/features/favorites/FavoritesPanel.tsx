import { useMarkers } from "@/src/context/markers";
import { getFavoritesPanelStyles } from "@/src/styles/favoritesPanelStyles";
import type { Marker } from "@/src/types/marker";
import { MaterialIcons } from "@expo/vector-icons";
import MaskedView from "@react-native-masked-view/masked-view";
import { useRouter } from "expo-router";
import React, { useMemo, useState } from "react";
import { FlatList, Text, TouchableOpacity, View } from "react-native";

type Props = {
  theme: "light" | "dark";
  onSelectMarker: (marker: Marker) => void;
  onDeleteMarker: (marker: Marker) => void;
};

export default function FavoritesPanel({
  theme,
  onSelectMarker,
  onDeleteMarker,
}: Props) {
  const { markers } = useMarkers();
  const router = useRouter();
  const [openMenuId, setOpenMenuId] = useState<Marker["id"] | null>(null);

  const ui = useMemo(() => getFavoritesPanelStyles(theme), [theme]);
  const isDark = theme === "dark";

  return (
    <View style={ui.root}>
      <MaskedView style={ui.masked} maskElement={<View style={ui.mask} />}>
        <View style={ui.container}>
          <Text style={ui.header}>Pontos salvos ({markers.length})</Text>

          {markers.length === 0 ? (
            <View style={ui.empty}>
              <Text style={ui.emptyText}>Nenhum ponto salvo ainda.</Text>
            </View>
          ) : (
            <FlatList
              data={markers}
              keyExtractor={(m) => String(m.id)}
              contentContainerStyle={ui.listContent}
              renderItem={({ item }) => {
                // 🔐 defensiva: garante número antes de usar toFixed
                const latNum = Number(item.latitude);
                const lngNum = Number(item.longitude);

                const latLabel = Number.isFinite(latNum)
                  ? latNum.toFixed(5)
                  : String(item.latitude ?? "?");
                const lngLabel = Number.isFinite(lngNum)
                  ? lngNum.toFixed(5)
                  : String(item.longitude ?? "?");

                return (
                  <View style={ui.card}>
                    <View style={ui.cardRow}>
                      <TouchableOpacity
                        style={ui.cardTextArea}
                        onPress={() => onSelectMarker(item)}
                        activeOpacity={0.7}
                      >
                        <Text style={ui.name}>
                          {item.name || "Sem nome"}
                        </Text>
                        <Text style={ui.coords}>
                          {latLabel} , {lngLabel}
                        </Text>
                      </TouchableOpacity>

                      <TouchableOpacity
                        style={ui.moreButton}
                        onPress={() =>
                          setOpenMenuId(
                            openMenuId === item.id ? null : item.id
                          )
                        }
                        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
                      >
                        <MaterialIcons
                          name="more-vert"
                          size={20}
                          color={isDark ? "#f2f2f7" : "#555"}
                        />
                      </TouchableOpacity>
                    </View>

                    {openMenuId === item.id && (
                      <View style={ui.menu}>
                        <TouchableOpacity
                          style={ui.menuItem}
                          onPress={() => {
                            setOpenMenuId(null);
                            router.push({
                              pathname: "/marker-edit",
                              params: { id: String(item.id) },
                            });
                          }}
                        >
                          <Text style={ui.menuItemText}>Editar</Text>
                        </TouchableOpacity>

                        <View style={ui.menuDivider} />

                        <TouchableOpacity
                          style={ui.menuItem}
                          onPress={() => {
                            setOpenMenuId(null);
                            onDeleteMarker(item);
                          }}
                        >
                          <Text style={ui.menuItemText}>Excluir</Text>
                        </TouchableOpacity>
                      </View>
                    )}
                  </View>
                );
              }}
            />
          )}
        </View>
      </MaskedView>
    </View>
  );
}
