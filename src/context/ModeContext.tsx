"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type PortfolioMode = "all" | "engineering" | "creative";

interface ModeContextValue {
  mode: PortfolioMode;
  setMode: (nextMode: PortfolioMode) => void;
}

const VALID_MODES: readonly PortfolioMode[] = ["all", "engineering", "creative"];

function isPortfolioMode(value: string | null): value is PortfolioMode {
  return value !== null && (VALID_MODES as readonly string[]).includes(value);
}

const ModeContext = createContext<ModeContextValue | undefined>(undefined);

export function ModeProvider({ children }: { children: ReactNode }) {
  const [mode, setModeState] = useState<PortfolioMode>("all");

  // Hydrate initial mode from URL query parameter (?mode=engineering | creative | all)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const paramMode = params.get("mode");
    if (isPortfolioMode(paramMode)) {
      setModeState(paramMode);
      document.documentElement.setAttribute("data-mode", paramMode);
    } else {
      document.documentElement.setAttribute("data-mode", "all");
    }
  }, []);

  // Keep document.documentElement[data-mode] synced whenever mode changes
  useEffect(() => {
    document.documentElement.setAttribute("data-mode", mode);
  }, [mode]);

  // Listen to browser back/forward navigation for ?mode=
  useEffect(() => {
    const handlePopState = () => {
      const params = new URLSearchParams(window.location.search);
      const paramMode = params.get("mode");
      const resolved: PortfolioMode = isPortfolioMode(paramMode) ? paramMode : "all";
      setModeState(resolved);
      document.documentElement.setAttribute("data-mode", resolved);
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const setMode = useCallback((nextMode: PortfolioMode) => {
    setModeState(nextMode);
    document.documentElement.setAttribute("data-mode", nextMode);

    const url = new URL(window.location.href);
    if (nextMode === "all") {
      url.searchParams.delete("mode");
    } else {
      url.searchParams.set("mode", nextMode);
    }
    window.history.replaceState(null, "", url.toString());
  }, []);

  const value = useMemo(() => ({ mode, setMode }), [mode, setMode]);

  return <ModeContext.Provider value={value}>{children}</ModeContext.Provider>;
}

export function useMode(): ModeContextValue {
  const context = useContext(ModeContext);
  if (!context) {
    throw new Error("useMode must be used within a ModeProvider");
  }
  return context;
}
