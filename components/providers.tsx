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
import { defaultsFor, type ConfigState } from "@/lib/config";
import type { Locale } from "@/lib/types";

type AppContextValue = {
  locale: Locale;
  config: ConfigState;
  patchConfig: (patch: Partial<ConfigState>) => void;
  loadModel: (slug: string) => void;
  compare: string[];
  toggleCompare: (slug: string) => void;
  clearCompare: () => void;
  inquiryOpen: boolean;
  setInquiryOpen: (open: boolean) => void;
  compareOpen: boolean;
  setCompareOpen: (open: boolean) => void;
  menuOpen: boolean;
  setMenuOpen: (open: boolean) => void;
};

const AppContext = createContext<AppContextValue | null>(null);

export function Providers({ locale, children }: { locale: Locale; children: ReactNode }) {
  const [config, setConfig] = useState<ConfigState>(() => defaultsFor("geely-ex5"));
  const [compare, setCompare] = useState<string[]>([]);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [compareOpen, setCompareOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const patchConfig = useCallback((patch: Partial<ConfigState>) => {
    setConfig((current) => ({ ...current, ...patch }));
  }, []);

  const loadModel = useCallback((slug: string) => {
    setConfig(defaultsFor(slug));
  }, []);

  const toggleCompare = useCallback((slug: string) => {
    setCompare((current) => {
      if (current.includes(slug)) return current.filter((item) => item !== slug);
      const next = [...current, slug];
      return next.length > 3 ? next.slice(next.length - 3) : next;
    });
    setCompareOpen(true);
    setInquiryOpen(false);
  }, []);

  const clearCompare = useCallback(() => setCompare([]), []);

  useEffect(() => {
    const locked = inquiryOpen || compareOpen || menuOpen;
    document.body.style.overflow = locked ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [inquiryOpen, compareOpen, menuOpen]);

  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setInquiryOpen(false);
      setCompareOpen(false);
      setMenuOpen(false);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const value = useMemo(
    () => ({
      locale,
      config,
      patchConfig,
      loadModel,
      compare,
      toggleCompare,
      clearCompare,
      inquiryOpen,
      setInquiryOpen,
      compareOpen,
      setCompareOpen,
      menuOpen,
      setMenuOpen,
    }),
    [locale, config, patchConfig, loadModel, compare, toggleCompare, clearCompare, inquiryOpen, compareOpen, menuOpen],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const value = useContext(AppContext);
  if (!value) throw new Error("useApp must be used within Providers");
  return value;
}
