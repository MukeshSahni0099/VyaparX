import { createContext, useContext, useEffect, useMemo, useState } from "react";
import toast from "react-hot-toast";
import api from "../services/api";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [shop, setShop] = useState(null);
  const [loading, setLoading] = useState(true);

  async function loadMe() {
    const token = localStorage.getItem("lfm_token");
    if (!token) {
      setLoading(false);
      return;
    }

    try {
      const { data } = await api.get("/auth/me");
      setUser(data.user);
      setShop(data.shop || null);
    } catch {
      localStorage.removeItem("lfm_token");
      setUser(null);
      setShop(null);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadMe();
  }, []);

  async function login(values) {
    const { data } = await api.post("/auth/login", values);
    localStorage.setItem("lfm_token", data.token);
    setUser(data.user);
    toast.success(data.message);
    await loadMe();
    return data.user;
  }

  async function signup(values) {
    const { data } = await api.post("/auth/signup", values);
    localStorage.setItem("lfm_token", data.token);
    setUser(data.user);
    toast.success(data.message);
    await loadMe();
    return data.user;
  }

  function logout() {
    localStorage.removeItem("lfm_token");
    setUser(null);
    setShop(null);
    toast.success("Logged out");
  }

  const value = useMemo(() => ({
    user,
    shop,
    loading,
    login,
    signup,
    logout,
    refreshMe: loadMe
  }), [user, shop, loading]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
