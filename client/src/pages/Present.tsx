import { useCallback, useEffect, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from "lucide-react";
import { SlideCanvas } from "@/components/slides/SlideCanvas";
import { Button } from "@/components/ui-kit/Button";
import { getTheme } from "@/data/themes";
import { cn } from "@/lib/utils";
import { useDecks } from "@/store/decks";

export default function Present() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const { getDeck } = useDecks();
  const deck = getDeck(params.id ?? "");

  const [index, setIndex] = useState(0);
  const [fullscreen, setFullscreen] = useState(false);
  const [chrome, setChrome] = useState(true);

  const total = deck?.slides.length ?? 0;

  const go = useCallback(
    (delta: number) => {
      setIndex((current) => Math.min(Math.max(0, current + delta), Math.max(0, total - 1)));
    },
    [total],
  );

  useEffect(() => {
    const onChange = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = async () => {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      // browser blocked the request — presentation still works in-window
    }
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (["ArrowRight", "ArrowDown", " ", "PageDown", "Enter"].includes(event.key)) {
        event.preventDefault();
        go(1);
      }
      if (["ArrowLeft", "ArrowUp", "PageUp"].includes(event.key)) {
        event.preventDefault();
        go(-1);
      }
      if (event.key === "Home") setIndex(0);
      if (event.key === "End") setIndex(Math.max(0, total - 1));
      if (event.key.toLowerCase() === "f") void toggleFullscreen();
      if (event.key === "Escape" && !document.fullscreenElement && deck) {
        navigate(`/editor/${deck.id}`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [go, total, deck]);

  useEffect(() => {
    let timer = window.setTimeout(() => setChrome(false), 2600);
    const onMove = () => {
      setChrome(true);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setChrome(false), 2600);
    };
    window.addEventListener("mousemove", onMove);
    window.addEventListener("touchstart", onMove);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("touchstart", onMove);
    };
  }, []);

  if (!deck) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ink px-6 text-center text-paper">
        <div>
          <h1 className="font-display text-[26px] tracking-[-0.02em]">Nie ma czego pokazać</h1>
          <p className="mt-2 max-w-[340px] text-[13px] text-white/40">
            Ta prezentacja nie istnieje albo została usunięta z biblioteki.
          </p>
        </div>
        <Link href="/app">
          <Button variant="lime" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Wróć do biblioteki
          </Button>
        </Link>
      </div>
    );
  }

  const theme = getTheme(deck.themeId);
  const slide = deck.slides[index];

  return (
    <div className="fixed inset-0 flex flex-col overflow-hidden bg-[#07080a]">
      <div className="absolute left-0 top-0 z-30 h-[3px] w-full bg-white/10">
        <div
          className="h-full bg-lime transition-[width] duration-300"
          style={{ width: `${((index + 1) / total) * 100}%` }}
        />
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center p-3 sm:p-8">
        <button
          aria-label="Poprzedni slajd"
          onClick={() => go(-1)}
          className="absolute left-0 top-0 z-20 h-full w-[18%] cursor-w-resize"
        />
        <button
          aria-label="Następny slajd"
          onClick={() => go(1)}
          className="absolute right-0 top-0 z-20 h-full w-[18%] cursor-e-resize"
        />

        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -24 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-[calc((100vh-140px)*16/9)] overflow-hidden rounded-md shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)] ring-1 ring-white/10"
          >
            <SlideCanvas slide={slide} theme={theme} page={{ index, total }} />
          </motion.div>
        </AnimatePresence>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-end justify-between gap-4 bg-gradient-to-t from-black/80 to-transparent px-4 pb-4 pt-16 transition-opacity duration-300 sm:px-7 sm:pb-6",
          chrome ? "opacity-100" : "opacity-0",
        )}
      >
        <div className="pointer-events-auto">
          <p className="max-w-[46vw] truncate text-[12.5px] text-white/70">{deck.title}</p>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.16em] text-white/35">
            {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")} ·{" "}
            {theme.name}
          </p>
        </div>

        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            onClick={() => go(-1)}
            disabled={index === 0}
            aria-label="Poprzedni"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition-colors hover:bg-white/15 hover:text-white disabled:opacity-25"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            onClick={() => go(1)}
            disabled={index === total - 1}
            aria-label="Następny"
            className="grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition-colors hover:bg-white/15 hover:text-white disabled:opacity-25"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            onClick={() => void toggleFullscreen()}
            aria-label={fullscreen ? "Wyjdź z pełnego ekranu" : "Pełny ekran"}
            className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition-colors hover:bg-white/15 hover:text-white"
          >
            {fullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
          <Link href={`/editor/${deck.id}`}>
            <span className="ml-1 grid h-9 w-9 place-items-center rounded-full border border-white/15 bg-white/5 text-white/70 backdrop-blur transition-colors hover:bg-white/15 hover:text-white">
              <X className="h-4 w-4" />
            </span>
          </Link>
        </div>
      </div>

      <div
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 z-30 flex justify-center pt-5 transition-opacity duration-300",
          chrome ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="rounded-full border border-white/10 bg-black/40 px-3 py-1 font-mono text-[9.5px] uppercase tracking-[0.16em] text-white/40 backdrop-blur">
          ← → zmiana slajdu · F pełny ekran · Esc wyjście
        </span>
      </div>
    </div>
  );
}
