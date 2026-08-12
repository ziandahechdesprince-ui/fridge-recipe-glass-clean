import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { DETECTED_FOODS, type DetectedFood } from "@/data/scanfit";

export const FREE_SCANS = 5;
export const FREE_HISTORY_LIMIT = 10;

type Persisted = {
  scansUsed: number;
  premium: boolean;
  favorites: string[];
  history: { id: string; at: number }[];
  historyTab: "favoris" | "recentes";
  filters: string[];
  foods: DetectedFood[];
  shoppingList: string[];
  hasScanned: boolean;
};

const DEFAULTS: Persisted = {
  scansUsed: 2,
  premium: false,
  favorites: [],
  history: [],
  historyTab: "favoris",
  filters: [],
  foods: DETECTED_FOODS,
  shoppingList: [],
  hasScanned: false,
};

const KEY = "scanfit:v1";

type Store = Persisted & {
  hydrated: boolean;
  scansLeft: number;
  set: (patch: Partial<Persisted>) => void;
  toggleFavorite: (id: string) => void;
  toggleFilter: (id: string) => void;
  setHistoryTab: (tab: "favoris" | "recentes") => void;
  addToHistory: (id: string) => void;
  consumeScan: () => void;
  addToShoppingList: (items: string[]) => void;
  activatePremium: () => void;
};

const Ctx = createContext<Store | null>(null);

export function ScanFitProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<Persisted>(DEFAULTS);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(KEY);
      if (raw) setState({ ...DEFAULTS, ...JSON.parse(raw) });
    } catch {
      /* ignore corrupted storage */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      /* storage full or unavailable */
    }
  }, [state, hydrated]);

  const set = useCallback((patch: Partial<Persisted>) => {
    setState((s) => ({ ...s, ...patch }));
  }, []);

  const value = useMemo<Store>(() => {
    const limit = state.premium ? Infinity : FREE_SCANS;
    return {
      ...state,
      hydrated,
      scansLeft: state.premium ? Infinity : Math.max(0, limit - state.scansUsed),
      set,
      toggleFavorite: (id) =>
        setState((s) => ({
          ...s,
          favorites: s.favorites.includes(id)
            ? s.favorites.filter((f) => f !== id)
            : [id, ...s.favorites],
        })),
      toggleFilter: (id) =>
        setState((s) => ({
          ...s,
          filters: s.filters.includes(id)
            ? s.filters.filter((f) => f !== id)
            : [...s.filters, id],
        })),
      setHistoryTab: (tab) => setState((s) => ({ ...s, historyTab: tab })),
      addToHistory: (id) =>
        setState((s) => {
          const next = [{ id, at: Date.now() }, ...s.history.filter((h) => h.id !== id)];
          return { ...s, history: s.premium ? next : next.slice(0, FREE_HISTORY_LIMIT) };
        }),
      consumeScan: () =>
        setState((s) => ({ ...s, scansUsed: s.scansUsed + 1, hasScanned: true })),
      addToShoppingList: (items) =>
        setState((s) => ({ ...s, shoppingList: [...new Set([...s.shoppingList, ...items])] })),
      activatePremium: () => setState((s) => ({ ...s, premium: true })),
    };
  }, [state, hydrated, set]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useScanFit() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useScanFit must be used inside ScanFitProvider");
  return ctx;
}
