// src/db/repositories/markers.repo.ts (LOCAL ONLY)
import "react-native-get-random-values";
import { v4 as uuid } from "uuid";
import type { Marker } from "../../types/marker";
import { getAllMarkersLocal, upsertMarkerLocal } from "../local/markers.local";

export const MarkerDefaults = {
  color: "red" as const,
};

// Apenas local: retorna a base local (não há mais “nuvem como fonte da verdade”)
export async function cloudAsSourceOfTruthSync(): Promise<Marker[]> {
  return getAllMarkersLocal();
}

export async function createOrUpdateMarker(
  m: Omit<Marker, "id" | "updated_at" | "color"> & Partial<Pick<Marker, "id" | "color">>
): Promise<Marker> {
  const marker: Marker = {
    id: m.id ?? uuid(),
    color: m.color ?? MarkerDefaults.color,
    updated_at: Date.now(),
    ...(m as any),
  };
  await upsertMarkerLocal(marker);
  return marker;
}

// Mantém a função utilitária caso seja usada em algum lugar
export function shouldReplace(localTs: number, cloudTs: number) {
  return cloudTs >= localTs;
}
