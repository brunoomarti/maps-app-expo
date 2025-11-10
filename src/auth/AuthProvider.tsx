// src/auth/AuthProvider.tsx
import AsyncStorage from "@react-native-async-storage/async-storage";
import React, { createContext, useContext, useEffect, useState } from "react";

type AuthUser = { email: string };
type AuthContextType = {
  user: AuthUser | null;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error(
      "useAuth() precisa ser usado dentro de <AuthProvider>. " +
      "Verifique se app/_layout.tsx está envolvendo sua árvore."
    );
  }
  return ctx;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem("auth:user");
      if (raw) setUser(JSON.parse(raw));
      setReady(true);
    })();
  }, []);

  const signIn = async (email: string, password: string) => {
    const raw = await AsyncStorage.getItem("auth:users");
    const users = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    if (users[email] !== password) throw new Error("Credenciais inválidas.");
    const u = { email };
    setUser(u);
    await AsyncStorage.setItem("auth:user", JSON.stringify(u));
  };

  const signUp = async (email: string, password: string) => {
    const raw = await AsyncStorage.getItem("auth:users");
    const users = raw ? (JSON.parse(raw) as Record<string, string>) : {};
    if (users[email]) throw new Error("Email já registrado.");
    users[email] = password; // DEMO: sem hash/salt (não use em produção)
    await AsyncStorage.setItem("auth:users", JSON.stringify(users));
    // Não loga automaticamente; sua tela já redireciona para /login
  };

  const signOut = async () => {
    setUser(null);
    await AsyncStorage.removeItem("auth:user");
  };

  if (!ready) return null; // ou um splash

  return (
    <AuthContext.Provider value={{ user, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}
