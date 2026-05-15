import { createContext, useState, useEffect, useContext } from "react";
import { authAPI, setAuthToken } from "../services/api.js";
import { useApp } from "./AppContext.jsx"; // ✅ Fix #16 — import useApp to access clearAppState

export const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside <AuthProvider>");
  return context;
};

export const AuthProvider = ({ children }) => {
  const { clearAppState } = useApp(); // ✅ Fix #16 — works because AppProvider wraps AuthProvider

  const [user, setUser]       = useState(null);
  const [token, setToken]     = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restoreSession = async () => {
      const savedToken = localStorage.getItem("moodly_token");

      if (!savedToken) {
        setLoading(false);
        return;
      }

      try {
        setAuthToken(savedToken);
        const response = await authAPI.getMe();
        setUser(response.data.user);
        setToken(savedToken);
      } catch (error) {
        console.warn("Session expired. Please log in again.");
        localStorage.removeItem("moodly_token");
        setAuthToken(null);
      } finally {
        setLoading(false);
      }
    };

    restoreSession();
  }, []);

  const saveSession = (userData, authToken) => {
    localStorage.setItem("moodly_token", authToken);
    setAuthToken(authToken);
    setUser(userData);
    setToken(authToken);
  };

  const login = async (email, password) => {
    try {
      const response = await authAPI.login({ email, password });
      const { user, token } = response.data;
      saveSession(user, token);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Login failed. Please try again.";
      return { success: false, error: message };
    }
  };

  const register = async (name, email, password) => {
    try {
      const response = await authAPI.register({ name, email, password });
      const { user, token } = response.data;
      saveSession(user, token);
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || "Registration failed. Please try again.";
      return { success: false, error: message };
    }
  };

  // ✅ Fix #16 — logout now clears all app state so previous user's data
  //              is never visible to the next user on the same session
  const logout = async () => {
    try {
      await authAPI.logout();
    } catch (_) {
      // Ignore errors — logout locally regardless
    } finally {
      clearAppState();                          // ✅ Fix #16 — wipe all in-memory data
      localStorage.removeItem("moodly_token");
      setAuthToken(null);
      setUser(null);
      setToken(null);
    }
  };

  const updateUser = (updatedUser) => setUser(updatedUser);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        isAuthenticated: !!user,
        login,
        register,
        logout,
        updateUser,
      }}
    >
      {/* ✅ Fix #20 — show spinner instead of blank white screen while restoring session */}
      {loading ? (
        <div
          style={{
            minHeight: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              width: 48,
              height: 48,
              border: "4px solid #8b5cf6",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "spin 0.8s linear infinite",
            }}
          />
          <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
        </div>
      ) : (
        children
      )}
    </AuthContext.Provider>
  );
};