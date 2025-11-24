import { createContext, useContext, useEffect, useState } from "react";
import apiClient from "../api/apiClient";
import { useNavigate } from "react-router-dom";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );
  const [loading, setLoading] = useState(true);

  const navigate =useNavigate();

  const login = (jwtToken) => {
    localStorage.setItem("token", jwtToken);
    setToken(jwtToken);
  };

  const logout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    setUser(null);
    setToken(null);
  };

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }

    apiClient
      .get("/auth/user/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => {
        setUser(res.data);
        localStorage.setItem("user", JSON.stringify(res.data));
        if (window.location.pathname === "/login") {
          if (res.data.roles.some((r) => r.role === "ADMIN")) {
            navigate("/admin");
          } else {
            navigate("/dashboard");
          }
        }
      })
      .catch(() => {
        // only clear user, don't force logout
        setUser(null);
      })
      .finally(() => setLoading(false));
  }, [token]);

  const value = { user, token, login, logout, loading };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
