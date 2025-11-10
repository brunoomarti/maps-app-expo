export type MarkerColor = string;

export interface Marker {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  color: MarkerColor;
  updated_at: number;
  deleted?: boolean;
}
