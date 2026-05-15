// src/App.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import "./App.css";
import { useEffect } from "react";
import { useAuth } from "./context/AuthContext";

// ─── Route Guards ─────────────────────────────────────────────────────────────
import ProtectedRoute from "./components/layout/ProtectedRoute";
import PublicRoute from "./components/layout/PublicRoute";

// ─── Public Pages ─────────────────────────────────────────────────────────────
import Home from "./pages/Home";
import Auth from "./pages/auth/Auth";
import NotFound from "./pages/NotFound";

// ─── Protected Pages ──────────────────────────────────────────────────────────
import Dashboard from "./pages/Dashboard";
import MoodTracker from "./pages/MoodTracker";
import Journal from "./pages/Journal";
import Analytics from "./pages/Analytics";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function App() {
  const { user } = useAuth();

  useEffect(() => {
    const theme = user?.preferences?.theme || 'light';
    const html = document.documentElement;
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const isDark = theme === 'dark' || (theme === 'auto' && prefersDark);
    html.classList.toggle('dark', isDark);
  }, [user?.preferences?.theme]);
  return (
    <Routes>

      {/* ── Public routes ───────────────────────────────────────────────── */}
      <Route path="/" element={<Home />} />

      {/* /auth redirects to /dashboard if already logged in */}
      <Route
        path="/auth"
        element={
          <PublicRoute>
            <Auth />
          </PublicRoute>
        }
      />

      {/* ── Protected routes ────────────────────────────────────────────── */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/mood-tracker"
        element={
          <ProtectedRoute>
            <MoodTracker />
          </ProtectedRoute>
        }
      />

      <Route
        path="/journal"
        element={
          <ProtectedRoute>
            <Journal />
          </ProtectedRoute>
        }
      />

      <Route
        path="/analytics"
        element={
          <ProtectedRoute>
            <Analytics />
          </ProtectedRoute>
        }
      />

      <Route
        path="/reports"
        element={
          <ProtectedRoute>
            <Reports />
          </ProtectedRoute>
        }
      />

      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />

      {/* ── Catch-all: redirect /unknown → 404 page ─────────────────────── */}
      <Route path="*" element={<NotFound />} />

    </Routes>
  );
}

export default App;