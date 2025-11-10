// src/db/local/markers.local.ts
import { v4 as uuid } from "uuid";
import type { Marker } from "../../types/marker";
import { getJSON, setJSON } from "./storage";

const KEY = "@app:markers_v1";

export async function migrate() {
  // se quiser migrar de outra chave/estrutura no futuro, faça aqui
  const exists = await getJSON<Marker[] | null>(KEY, null);
  if (exists === null) await setJSON(KEY, [] as Marker[]);
}

export async function getAllMarkersLocal(): Promise<Marker[]> {
  return getJSON<Marker[]>(KEY, []);
}

export async function upsertMarkerLocal(input: Marker): Promise<Marker> {
  const list = await getAllMarkersLocal();
  const idx = list.findIndex(m => m.id === input.id);
  const marker: Marker = {
    ...input,
    id: input.id ?? uuid(),
    updated_at: Date.now(),
  } as Marker;

  if (idx >= 0) list[idx] = marker;
  else list.push(marker);

  await setJSON(KEY, list);
  return marker;
}

export async function deleteMarkerLocal(id: string): Promise<void> {
  const list = await getAllMarkersLocal();
  const next = list.filter(m => m.id !== id);
  await setJSON(KEY, next);
}
