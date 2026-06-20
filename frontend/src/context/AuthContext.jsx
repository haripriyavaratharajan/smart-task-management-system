import { createContext, useContext, useMemo, useState } from "react";

import api from "../api/client";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accessToken, setAccessToken] = useState(localStorage.getItem("accessToken"));
  const [refreshToken, setRefreshToken] = useState(localStorage.getItem("refreshToken"));

  const isAuthenticated = Boolean(accessToken);

  async function login(credentials) {
    const { data } = await api.post("/auth/login/", credentials);
    localStorage.setItem("accessToken", data.access);
    localStorage.setItem("refreshToken", data.refresh);
    setAccessToken(data.access);
    setRefreshToken(data.refresh);
  }

  async function register(payload) {
    await api.post("/auth/register/", payload);
  }

  function logout() {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    setAccessToken(null);
    setRefreshToken(null);
  }

  const value = useMemo(
    () => ({ accessToken, refreshToken, isAuthenticated, login, register, logout }),
    [accessToken, refreshToken, isAuthenticated]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
