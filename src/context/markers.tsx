import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { deleteMarkerLocal, getAllMarkersLocal, migrate } from "../db/local/markers.local";
import { createOrUpdateMarker } from "../db/repositories/markers.repo";
import type { Marker } from "../types/marker";

type MarkersContextValue = {
  loading: boolean;
  markers: Marker[];
  addMarker: (m: Omit<Marker, "id" | "updated_at" | "color">) => Promise<Marker>;
  updateMarker: (
    id: Marker["id"],
    patch: Partial<Pick<Marker, "name" | "color">>
  ) => Promise<void>;
  deleteMarker: (id: Marker["id"]) => Promise<void>;
  refresh: () => Promise<void>;
};

const MarkersContext = createContext<MarkersContextValue | undefined>(undefined);

export function MarkersProvider({ children }: { children: React.ReactNode }) {
  const [loading, setLoading] = useState(true);
  const [markers, setMarkers] = useState<Marker[]>([]);

  useEffect(() => {
    (async () => {
      try {
        await migrate();
        setMarkers(await getAllMarkersLocal());
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const addMarker = async (m: Omit<Marker, "id" | "updated_at" | "color">) => {
    const created = await createOrUpdateMarker(m);
    setMarkers(await getAllMarkersLocal());
    return created;
  };

  const updateMarker = async (
    id: Marker["id"],
    patch: Partial<Pick<Marker, "name" | "color">>
  ) => {
    // Atualiza na memória
    setMarkers((prev) =>
      prev.map((mk) => (mk.id === id ? { ...mk, ...patch } : mk))
    );

    // TODO: aqui você pode também persistir no SQLite / backend
    // usando seu repositório (createOrUpdateMarker ou outro método).
  };

  const deleteMarker = async (id: Marker["id"]) => {
    // Apaga no AsyncStorage
    await deleteMarkerLocal(String(id));

    // E reflete no estado em memória
    setMarkers((prev) => prev.filter((mk) => mk.id !== id));
  };

  const refresh = async () => {
    setMarkers(await getAllMarkersLocal());
  };

  const value = useMemo(
    () => ({ loading, markers, addMarker, updateMarker, deleteMarker, refresh }),
    [loading, markers]
  );

  return <MarkersContext.Provider value={value}>{children}</MarkersContext.Provider>;
}

export function useMarkers() {
  const ctx = useContext(MarkersContext);
  if (!ctx) throw new Error("useMarkers must be used within MarkersProvider");
  return ctx;
}
