// app/(auth)/register.tsx
import { Link, router } from "expo-router";
import React, { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { useAuth } from "../../src/auth/AuthProvider";

export default function Register() {
  const { signUp } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (!email.trim() || password.length < 6) {
      Alert.alert("Atenção", "Informe um email válido e senha com no mínimo 6 caracteres.");
      return;
    }
    try {
      setLoading(true);
      await signUp(email.trim(), password);
      router.replace("/login");
    } catch (e: any) {
      Alert.alert("Erro ao registrar", e?.message ?? String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={{ flex: 1, padding: 16, gap: 12, justifyContent: "center" }}>
      <Text style={{ fontSize: 24, fontWeight: "bold" }}>Criar conta</Text>
      <TextInput
        placeholder="Email"
        autoCapitalize="none"
        keyboardType="email-address"
        value={email}
        onChangeText={setEmail}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <TextInput
        placeholder="Senha (mín. 6)"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
        style={{ borderWidth: 1, padding: 12, borderRadius: 8 }}
      />
      <Button title={loading ? "Registrando..." : "Registrar"} onPress={onSubmit} disabled={loading || !email.trim() || password.length < 6} />
      <Text>
        Já tem conta? <Link href="/login">Entrar</Link>
      </Text>
    </View>
  );
}
