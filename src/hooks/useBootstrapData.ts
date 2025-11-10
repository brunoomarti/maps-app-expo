import { useEffect, useState } from "react";
import { getAllMarkersLocal, migrate } from "../db/local/markers.local";
import type { Marker } from "../types/marker";

export function useBootstrapData() {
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

  return { loading, markers, setMarkers };
}