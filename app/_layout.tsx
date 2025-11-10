// app/_layout.tsx
import { Stack } from "expo-router";
import { AuthProvider } from "../src/auth/AuthProvider";
import { MarkersProvider } from "../src/context/markers";

export default function RootLayout() {
  return (
    <AuthProvider>
      <MarkersProvider>
        <Stack screenOptions={{ headerShown: false }} />
      </MarkersProvider>
    </AuthProvider>
  );
}