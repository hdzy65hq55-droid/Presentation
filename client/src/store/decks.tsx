import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { type Deck, type Slide, type SlideLayout, demoDecks, uid } from "@/data/decks";
import { newSlide, withLayout } from "@/lib/slideDefaults";

const STORAGE_KEY = "slidely.decks.v2";

type DeckStore = {
  decks: Deck[];
  getDeck: (id: string) => Deck | undefined;
  createDeck: (deck: Deck) => Deck;
  updateDeck: (id: string, patch: Partial<Deck>) => void;
  removeDeck: (id: string) => void;
  duplicateDeck: (id: string) => Deck | undefined;
  toggleStar: (id: string) => void;
  setTheme: (id: string, themeId: string) => void;
  updateSlide: (deckId: string, slideId: string, patch: Partial<Slide>) => void;
  addSlide: (deckId: string, layout?: SlideLayout, afterIndex?: number) => Slide;
  removeSlide: (deckId: string, slideId: string) => void;
  changeLayout: (deckId: string, slideId: string, layout: SlideLayout) => void;
  moveSlide: (deckId: string, from: number, to: number) => void;
};

const DeckContext = createContext<DeckStore | null>(null);

function cloneDeck(deck: Deck, title?: string): Deck {
  return {
    ...deck,
    id: uid("deck"),
    title: title ?? deck.title,
    slides: deck.slides.map((slide) => ({ ...slide, id: uid("sl") })),
    updatedAt: new Date().toISOString(),
    starred: false,
  };
}

function loadDecks(): Deck[] {
  if (typeof window === "undefined") return demoDecks;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Deck[];
      if (Array.isArray(parsed) && (parsed.length === 0 || parsed[0]?.slides)) {
        return parsed;
      }
    }
  } catch {
    // ignore broken storage
  }
  return demoDecks;
}

export function DeckProvider({ children }: { children: React.ReactNode }) {
  const [decks, setDecks] = useState<Deck[]>(loadDecks);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(decks));
    } catch {
      // storage full or unavailable — demo keeps working in memory
    }
  }, [decks]);

  const patchDeck = useCallback((id: string, updater: (deck: Deck) => Deck) => {
    setDecks((current) =>
      current.map((deck) =>
        deck.id === id ? { ...updater(deck), updatedAt: new Date().toISOString() } : deck,
      ),
    );
  }, []);

  const getDeck = useCallback(
    (id: string) => decks.find((deck) => deck.id === id),
    [decks],
  );

  const createDeck = useCallback((deck: Deck) => {
    setDecks((current) => [deck, ...current]);
    return deck;
  }, []);

  const updateDeck = useCallback(
    (id: string, patch: Partial<Deck>) => patchDeck(id, (deck) => ({ ...deck, ...patch })),
    [patchDeck],
  );

  const removeDeck = useCallback((id: string) => {
    setDecks((current) => current.filter((deck) => deck.id !== id));
  }, []);

  const duplicateDeck = useCallback(
    (id: string) => {
      const source = decks.find((deck) => deck.id === id);
      if (!source) return undefined;
      const copy = cloneDeck(source, `${source.title} (kopia)`);
      setDecks((current) => [copy, ...current]);
      return copy;
    },
    [decks],
  );

  const toggleStar = useCallback(
    (id: string) => patchDeck(id, (deck) => ({ ...deck, starred: !deck.starred })),
    [patchDeck],
  );

  const setTheme = useCallback(
    (id: string, themeId: string) => patchDeck(id, (deck) => ({ ...deck, themeId })),
    [patchDeck],
  );

  const updateSlide = useCallback(
    (deckId: string, slideId: string, patch: Partial<Slide>) =>
      patchDeck(deckId, (deck) => ({
        ...deck,
        slides: deck.slides.map((slide) => (slide.id === slideId ? { ...slide, ...patch } : slide)),
      })),
    [patchDeck],
  );

  const addSlide = useCallback(
    (deckId: string, layout: SlideLayout = "title", afterIndex?: number) => {
      const slide = newSlide(layout);
      patchDeck(deckId, (deck) => {
        const next = [...deck.slides];
        const at = afterIndex === undefined ? next.length : Math.min(afterIndex + 1, next.length);
        next.splice(at, 0, slide);
        return { ...deck, slides: next };
      });
      return slide;
    },
    [patchDeck],
  );

  const removeSlide = useCallback(
    (deckId: string, slideId: string) =>
      patchDeck(deckId, (deck) => ({
        ...deck,
        slides: deck.slides.length > 1 ? deck.slides.filter((slide) => slide.id !== slideId) : deck.slides,
      })),
    [patchDeck],
  );

  const changeLayout = useCallback(
    (deckId: string, slideId: string, layout: SlideLayout) =>
      patchDeck(deckId, (deck) => ({
        ...deck,
        slides: deck.slides.map((slide) =>
          slide.id === slideId ? withLayout(slide, layout) : slide,
        ),
      })),
    [patchDeck],
  );

  const moveSlide = useCallback(
    (deckId: string, from: number, to: number) =>
      patchDeck(deckId, (deck) => {
        if (from === to || from < 0 || to < 0 || from >= deck.slides.length) return deck;
        const next = [...deck.slides];
        const [moved] = next.splice(from, 1);
        next.splice(Math.min(to, next.length), 0, moved);
        return { ...deck, slides: next };
      }),
    [patchDeck],
  );

  const value = useMemo<DeckStore>(
    () => ({
      decks,
      getDeck,
      createDeck,
      updateDeck,
      removeDeck,
      duplicateDeck,
      toggleStar,
      setTheme,
      updateSlide,
      addSlide,
      removeSlide,
      changeLayout,
      moveSlide,
    }),
    [
      decks,
      getDeck,
      createDeck,
      updateDeck,
      removeDeck,
      duplicateDeck,
      toggleStar,
      setTheme,
      updateSlide,
      addSlide,
      removeSlide,
      changeLayout,
      moveSlide,
    ],
  );

  return <DeckContext.Provider value={value}>{children}</DeckContext.Provider>;
}

export function useDecks(): DeckStore {
  const context = useContext(DeckContext);
  if (!context) throw new Error("useDecks must be used inside DeckProvider");
  return context;
}
