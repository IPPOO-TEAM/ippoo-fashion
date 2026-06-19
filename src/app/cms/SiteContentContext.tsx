import React from "react";
import type { CmsContentState, CmsSection } from "./types";
import { PAGE_BY_ID } from "./pageRegistry";

const STORAGE_KEY = "ippoo:sitecontent:v1";

const DEFAULT_STATE: CmsContentState = {
  pages: {},
  global: {
    siteName: "IPPOO FASHION",
    headerTagline: "Le magazine de la mode africaine",
    footerText: "&copy; 2026 IPPOO FASHION. Tous droits r&eacute;serv&eacute;s.",
    primaryColor: "#D4523A",
    secondaryColor: "#E8A830",
    logoUrl: "",
    faviconUrl: "",
    socials: [],
  },
};

type Ctx = {
  state: CmsContentState;
  getSection: (pageId: string, slotId: string) => CmsSection;
  updateSection: (pageId: string, slotId: string, patch: Partial<CmsSection>) => void;
  resetSection: (pageId: string, slotId: string) => void;
  resetPage: (pageId: string) => void;
  updateGlobal: (patch: Partial<CmsContentState["global"]>) => void;
  exportJson: () => string;
  importJson: (json: string) => boolean;
  resetAll: () => void;
};

const SiteContentContext = React.createContext<Ctx | null>(null);

function loadState(): CmsContentState {
  if (typeof window === "undefined") return DEFAULT_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_STATE;
    const parsed = JSON.parse(raw) as CmsContentState;
    return { ...DEFAULT_STATE, ...parsed, global: { ...DEFAULT_STATE.global, ...parsed.global } };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(state: CmsContentState) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* quota exceeded — silently ignore */
  }
}

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<CmsContentState>(() => loadState());

  React.useEffect(() => {
    saveState(state);
  }, [state]);

  const getSection = React.useCallback(
    (pageId: string, slotId: string): CmsSection => {
      const def = PAGE_BY_ID[pageId]?.sections[slotId] ?? {
        id: slotId,
        isVisible: true,
        order: 0,
      };
      const override = state.pages[pageId]?.[slotId] ?? {};
      return { ...def, ...override, id: slotId };
    },
    [state]
  );

  const updateSection = React.useCallback(
    (pageId: string, slotId: string, patch: Partial<CmsSection>) => {
      setState((prev) => ({
        ...prev,
        pages: {
          ...prev.pages,
          [pageId]: {
            ...(prev.pages[pageId] ?? {}),
            [slotId]: { ...(prev.pages[pageId]?.[slotId] ?? {}), ...patch },
          },
        },
      }));
    },
    []
  );

  const resetSection = React.useCallback((pageId: string, slotId: string) => {
    setState((prev) => {
      const page = { ...(prev.pages[pageId] ?? {}) };
      delete page[slotId];
      return { ...prev, pages: { ...prev.pages, [pageId]: page } };
    });
  }, []);

  const resetPage = React.useCallback((pageId: string) => {
    setState((prev) => {
      const pages = { ...prev.pages };
      delete pages[pageId];
      return { ...prev, pages };
    });
  }, []);

  const updateGlobal = React.useCallback((patch: Partial<CmsContentState["global"]>) => {
    setState((prev) => ({ ...prev, global: { ...prev.global, ...patch } }));
  }, []);

  const exportJson = React.useCallback(() => JSON.stringify(state, null, 2), [state]);

  const importJson = React.useCallback((json: string) => {
    try {
      const parsed = JSON.parse(json) as CmsContentState;
      setState({ ...DEFAULT_STATE, ...parsed, global: { ...DEFAULT_STATE.global, ...parsed.global } });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetAll = React.useCallback(() => setState(DEFAULT_STATE), []);

  const value = React.useMemo<Ctx>(
    () => ({ state, getSection, updateSection, resetSection, resetPage, updateGlobal, exportJson, importJson, resetAll }),
    [state, getSection, updateSection, resetSection, resetPage, updateGlobal, exportJson, importJson, resetAll]
  );

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>;
}

export function useSiteContent(): Ctx {
  const ctx = React.useContext(SiteContentContext);
  if (!ctx) throw new Error("useSiteContent must be used within SiteContentProvider");
  return ctx;
}

export function useSection(pageId: string, slotId: string): CmsSection {
  const { getSection } = useSiteContent();
  return getSection(pageId, slotId);
}
