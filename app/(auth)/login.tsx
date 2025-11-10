// app/(auth)/login.tsx
import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";

export default function Login() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (!email.trim() || !password) return;
    try {
      setLoading(true);
      await signIn(email.trim(), password);
      // Se sua home for app/index.tsx, use "/"
      router.replace("/"); // ou "/home" caso exista essa rota
    } catch (e: any) {
      Alert.alert("Erro ao entrar", e?.message ?? String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Entrar</Text>
      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        placeholder="Senha"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <Button title={loading ? "Entrando..." : "Entrar"} onPress={onSubmit} disabled={loading || !email.trim() || !password} />
      <Text>
        Não tem conta? <Link href="/register">Registrar</Link>
      </Text>
    </View>
  );
}
