import { useEffect, useState } from "react";
import { Link, useLocation, useParams } from "wouter";
import { toast } from "sonner";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  ChevronLeft,
  Eye,
  GripVertical,
  LayoutTemplate,
  Maximize2,
  Minus,
  Palette,
  PanelLeft,
  Play,
  Plus,
  Share2,
  Trash2,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { LayoutPicker } from "@/components/editor/LayoutPicker";
import { ShareDialog } from "@/components/editor/ShareDialog";
import { SlideCanvas } from "@/components/slides/SlideCanvas";
import { Button } from "@/components/ui-kit/Button";
import { Modal } from "@/components/ui-kit/Modal";
import { type SlideLayout, layoutLabels } from "@/data/decks";
import { getTheme, slideThemes } from "@/data/themes";
import { pluralSlides } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useDecks } from "@/store/decks";

type PanelTab = "preview" | "design" | "slide";
type MobilePanel = null | "slajdy" | "uklad" | "motyw";

export default function Editor() {
  const params = useParams<{ id: string }>();
  const [, navigate] = useLocation();
  const {
    getDeck,
    updateDeck,
    updateSlide,
    addSlide,
    removeSlide,
    changeLayout,
    moveSlide,
    setTheme,
  } = useDecks();

  const deck = getDeck(params.id ?? "");
  const [selectedId, setSelectedId] = useState<string | null>(deck?.slides[0]?.id ?? null);
  const [tab, setTab] = useState<PanelTab>("slide");
  const [zoom, setZoom] = useState(100);
  const [shareOpen, setShareOpen] = useState(false);
  const [addMenu, setAddMenu] = useState(false);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);
  const [mobilePanel, setMobilePanel] = useState<MobilePanel>(null);

  useEffect(() => {
    if (!deck) return;
    if (!selectedId || !deck.slides.some((slide) => slide.id === selectedId)) {
      setSelectedId(deck.slides[0]?.id ?? null);
    }
  }, [deck, selectedId]);

  const index = deck ? Math.max(0, deck.slides.findIndex((slide) => slide.id === selectedId)) : 0;
  const slide = deck?.slides[index];

  const selectByOffset = (offset: number) => {
    if (!deck) return;
    const next = Math.min(deck.slides.length - 1, Math.max(0, index + offset));
    setSelectedId(deck.slides[next].id);
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target?.isContentEditable ||
        ["INPUT", "TEXTAREA", "SELECT"].includes(target?.tagName ?? "");
      if (typing) return;

      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        selectByOffset(1);
      }
      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        selectByOffset(-1);
      }
      if (event.key.toLowerCase() === "p" && deck) {
        navigate(`/present/${deck.id}`);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [deck, index]);

  if (!deck || !slide) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-5 bg-ink px-6 text-center text-paper">
        <Logo />
        <div>
          <h1 className="font-display text-[26px] tracking-[-0.02em]">Nie znaleziono prezentacji</h1>
          <p className="mt-2 max-w-[360px] text-[13px] text-white/40">
            Ten deck mógł zostać usunięty albo link jest nieaktualny. Wróć do biblioteki i wybierz
            inną prezentację.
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
  const total = deck.slides.length;

  const addSlideWith = (layout: SlideLayout) => {
    const created = addSlide(deck.id, layout, index);
    setSelectedId(created.id);
    setAddMenu(false);
    setMobilePanel(null);
    toast.success(`Dodano slajd: ${layoutLabels[layout].toLowerCase()}`);
  };

  const rail = (
    <>
      <div className="flex items-center justify-between border-b border-white/[0.06] px-3 py-2.5">
        <span className="mono-label text-white/35">Slajdy</span>
        <span className="font-mono text-[10px] text-white/25">{total}</span>
      </div>

      <div className="flex-1 overflow-y-auto p-2 thin-scroll">
        {deck.slides.map((item, itemIndex) => (
          <div
            key={item.id}
            draggable
            onDragStart={() => setDragIndex(itemIndex)}
            onDragEnter={() => setOverIndex(itemIndex)}
            onDragOver={(event) => event.preventDefault()}
            onDragEnd={() => {
              setDragIndex(null);
              setOverIndex(null);
            }}
            onDrop={(event) => {
              event.preventDefault();
              if (dragIndex !== null && dragIndex !== itemIndex) {
                moveSlide(deck.id, dragIndex, itemIndex);
              }
              setDragIndex(null);
              setOverIndex(null);
            }}
            className={cn(
              "group relative mb-1.5 rounded-lg border transition-all",
              itemIndex === index
                ? "border-lime/60 bg-lime/[0.06]"
                : "border-transparent hover:border-white/15",
              dragIndex === itemIndex && "opacity-40",
              overIndex === itemIndex && dragIndex !== null && dragIndex !== itemIndex && "border-lime",
            )}
          >
            <div
              role="button"
              tabIndex={0}
              onClick={() => setSelectedId(item.id)}
              onKeyDown={(event) => {
                if (event.key === "Enter" || event.key === " ") {
                  event.preventDefault();
                  setSelectedId(item.id);
                }
              }}
              className="block w-full cursor-grab overflow-hidden rounded-lg active:cursor-grabbing"
              aria-label={`Slajd ${itemIndex + 1}`}
            >
              <div className="pointer-events-none">
                <SlideCanvas slide={item} theme={theme} />
              </div>
            </div>

            <span className="pointer-events-none absolute left-1.5 top-1.5 rounded bg-black/55 px-1.5 py-0.5 font-mono text-[8.5px] text-white/75 backdrop-blur">
              {String(itemIndex + 1).padStart(2, "0")}
            </span>

            <span className="pointer-events-none absolute bottom-1.5 right-1.5 rounded bg-black/45 p-0.5 text-white/40 opacity-0 transition-opacity group-hover:opacity-100">
              <GripVertical className="h-3 w-3" />
            </span>

            <button
              onClick={() => {
                removeSlide(deck.id, item.id);
                toast("Slajd usunięty");
              }}
              aria-label="Usuń slajd"
              disabled={total <= 1}
              className="absolute right-1.5 top-1.5 grid h-5 w-5 place-items-center rounded bg-black/55 text-white/60 opacity-0 backdrop-blur transition-all hover:bg-ember hover:text-white group-hover:opacity-100 disabled:hidden"
            >
              <X className="h-2.5 w-2.5" />
            </button>
          </div>
        ))}
      </div>

      <div className="relative border-t border-white/[0.06] p-2">
        {addMenu && (
          <div className="absolute bottom-full left-2 right-2 mb-1 rounded-xl border border-white/12 bg-[#14161c] p-2 shadow-2xl">
            <p className="px-1 pb-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
              Nowy slajd
            </p>
            <div className="grid grid-cols-2 gap-1">
              {(Object.keys(layoutLabels) as SlideLayout[]).map((layout) => (
                <button
                  key={layout}
                  onClick={() => addSlideWith(layout)}
                  className="rounded-md px-2 py-1.5 text-left text-[11px] text-white/55 transition-colors hover:bg-white/[0.07] hover:text-white"
                >
                  {layoutLabels[layout]}
                </button>
              ))}
            </div>
          </div>
        )}
        <button
          onClick={() => setAddMenu((value) => !value)}
          className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-white/15 py-2 text-[11.5px] text-white/45 transition-colors hover:border-lime/40 hover:text-lime"
        >
          <Plus className="h-3.5 w-3.5" />
          Dodaj slajd
        </button>
      </div>
    </>
  );

  const themeGrid = (
    <div className="grid grid-cols-2 gap-2">
      {slideThemes.map((item) => (
        <button
          key={item.id}
          onClick={() => {
            setTheme(deck.id, item.id);
            toast.success(`Motyw: ${item.name}`, {
              description: "Typografia i paleta zaktualizowane we wszystkich slajdach.",
            });
          }}
          className={cn(
            "overflow-hidden rounded-lg border text-left transition-all",
            item.id === theme.id
              ? "border-lime/60 ring-1 ring-lime/25"
              : "border-white/10 hover:border-white/30",
          )}
        >
          <div className="pointer-events-none">
            <SlideCanvas slide={deck.slides[0]} theme={item} />
          </div>
          <div className="flex items-center justify-between px-2 py-1.5">
            <span className={cn("text-[10.5px]", item.id === theme.id ? "text-lime" : "text-white/60")}>
              {item.name}
            </span>
            <span className="h-2 w-2 rounded-full" style={{ background: item.accent }} />
          </div>
        </button>
      ))}
    </div>
  );

  const panel = (
    <>
      <div className="flex border-b border-white/[0.06]">
        {(
          [
            ["preview", "Podgląd", Eye],
            ["design", "Design", Palette],
            ["slide", "Slajd", LayoutTemplate],
          ] as [PanelTab, string, typeof Eye][]
        ).map(([value, label, Icon]) => (
          <button
            key={value}
            onClick={() => setTab(value)}
            className={cn(
              "flex flex-1 items-center justify-center gap-1.5 py-3 text-[11.5px] transition-colors",
              tab === value
                ? "border-b border-lime text-paper"
                : "border-b border-transparent text-white/35 hover:text-white/70",
            )}
          >
            <Icon className="h-3.5 w-3.5" />
            {label}
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-y-auto p-4 thin-scroll">
        {tab === "preview" && (
          <div>
            <div className="flex items-center justify-between">
              <p className="mono-label text-white/30">Podgląd decku</p>
              <button
                onClick={() => navigate(`/present/${deck.id}`)}
                className="flex items-center gap-1 text-[11px] text-white/35 transition-colors hover:text-lime"
              >
                <Maximize2 className="h-3 w-3" />
                Pełny ekran
              </button>
            </div>

            <div className="mt-3 flex items-center gap-2">
              <button
                onClick={() => selectByOffset(-1)}
                disabled={index === 0}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/55 transition-colors hover:border-white/30 hover:text-white disabled:opacity-30"
                aria-label="Poprzedni slajd"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <div className="flex-1 text-center font-mono text-[10.5px] text-white/35">
                {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </div>
              <button
                onClick={() => selectByOffset(1)}
                disabled={index === total - 1}
                className="grid h-8 w-8 place-items-center rounded-full border border-white/10 text-white/55 transition-colors hover:border-white/30 hover:text-white disabled:opacity-30"
                aria-label="Następny slajd"
              >
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="mt-4 space-y-1.5">
              {deck.slides.map((item, itemIndex) => (
                <button
                  key={item.id}
                  onClick={() => setSelectedId(item.id)}
                  className={cn(
                    "flex w-full items-center gap-2 rounded-md border p-1 text-left transition-all",
                    itemIndex === index
                      ? "border-lime/50 bg-lime/[0.05]"
                      : "border-transparent hover:border-white/15",
                  )}
                >
                  <span className="w-4 shrink-0 text-center font-mono text-[8.5px] text-white/25">
                    {String(itemIndex + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 overflow-hidden rounded">
                    <SlideCanvas slide={item} theme={theme} />
                  </span>
                </button>
              ))}
            </div>

            <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3">
              <div className="flex items-center justify-between">
                <p className="mono-label text-white/30">Skalowanie</p>
                <span className="font-mono text-[10px] text-white/40">{zoom}%</span>
              </div>
              <input
                type="range"
                min={60}
                max={110}
                step={5}
                value={zoom}
                onChange={(event) => setZoom(Number(event.target.value))}
                aria-label="Skalowanie podglądu"
                className="mt-3 h-1 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-[#d9f65a]"
              />
              <div className="mt-1.5 flex justify-between font-mono text-[9px] text-white/20">
                <span>60%</span>
                <span>110%</span>
              </div>
            </div>

            <Link href={`/present/${deck.id}`}>
              <Button variant="lime" className="mt-4 h-10 w-full gap-2 text-[12.5px]">
                <Play className="h-3.5 w-3.5" />
                Rozpocznij prezentację
              </Button>
            </Link>
          </div>
        )}

        {tab === "design" && (
          <div>
            <div className="flex items-center justify-between">
              <p className="mono-label text-white/30">Motyw prezentacji</p>
              <span className="text-[11px] text-white/35">{theme.name}</span>
            </div>
            <div className="mt-3">{themeGrid}</div>

            <div className="mt-5 rounded-xl border border-white/[0.08] bg-white/[0.02] p-3.5">
              <p className="mono-label text-white/30">Paleta</p>
              <div className="mt-2.5 flex gap-1.5">
                {[theme.bg, theme.ink, theme.accent, theme.surface].map((color) => (
                  <div key={color} className="flex-1">
                    <div
                      className="h-9 rounded border border-white/10"
                      style={{ background: color }}
                    />
                    <p className="mt-1 font-mono text-[8px] uppercase text-white/25">
                      {color.replace("#", "")}
                    </p>
                  </div>
                ))}
              </div>
              <dl className="mt-3 space-y-1.5 border-t border-white/[0.07] pt-3 text-[11px]">
                <div className="flex justify-between gap-2">
                  <dt className="text-white/30">Nagłówki</dt>
                  <dd className="text-right text-white/65">
                    {theme.id === "editorial" || theme.id === "sage"
                      ? "Instrument Serif"
                      : theme.id === "mono"
                        ? "JetBrains Mono"
                        : "Bricolage Grotesque"}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-white/30">Treść</dt>
                  <dd className="text-white/65">Inter Tight</dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-white/30">Nastrój</dt>
                  <dd className="text-white/65">{theme.dark ? "Ciemny" : "Jasny"}</dd>
                </div>
              </dl>
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-white/25">
              Motyw przelicza hierarchię typografii i paletę wszystkich slajdów jednocześnie.
            </p>
          </div>
        )}

        {tab === "slide" && (
          <div>
            <p className="mono-label text-white/30">Układ slajdu</p>
            <div className="mt-3">
              <LayoutPicker
                value={slide.layout}
                onChange={(layout) => {
                  changeLayout(deck.id, slide.id, layout);
                  toast(`Układ: ${layoutLabels[layout].toLowerCase()}`);
                }}
              />
            </div>

            <div className="mt-5">
              <label htmlFor="notes" className="mono-label text-white/30">
                Notatki mówcy
              </label>
              <textarea
                id="notes"
                value={slide.notes ?? ""}
                onChange={(event) => updateSlide(deck.id, slide.id, { notes: event.target.value })}
                placeholder="Co chcesz powiedzieć, gdy ten slajd jest na ekranie?"
                className="mt-2 min-h-[92px] w-full resize-none rounded-lg border border-white/10 bg-white/[0.03] p-3 text-[12px] leading-relaxed text-white/70 outline-none transition-colors placeholder:text-white/20 focus:border-lime/40"
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2">
              <button
                onClick={() => moveSlide(deck.id, index, index - 1)}
                disabled={index === 0}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-[11.5px] text-white/55 transition-colors hover:border-white/25 hover:text-white disabled:opacity-30"
              >
                <ArrowUp className="h-3 w-3" /> W górę
              </button>
              <button
                onClick={() => moveSlide(deck.id, index, index + 1)}
                disabled={index === total - 1}
                className="flex items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-[11.5px] text-white/55 transition-colors hover:border-white/25 hover:text-white disabled:opacity-30"
              >
                <ArrowDown className="h-3 w-3" /> W dół
              </button>
            </div>

            <button
              onClick={() => {
                removeSlide(deck.id, slide.id);
                toast("Slajd usunięty");
              }}
              disabled={total <= 1}
              className="mt-2 flex w-full items-center justify-center gap-1.5 rounded-lg border border-white/10 py-2 text-[11.5px] text-white/40 transition-colors hover:border-ember/40 hover:text-ember disabled:opacity-30"
            >
              <Trash2 className="h-3 w-3" /> Usuń slajd
            </button>

            <div className="mt-5 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
              <p className="text-[11px] leading-relaxed text-white/30">
                Kliknij dowolny tekst na płótnie, aby go zmienić. Zatwierdź klawiszem Enter lub
                klikając poza slajdem.
              </p>
            </div>
          </div>
        )}
      </div>
    </>
  );

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-[#0a0b0d] text-paper">
      <header className="flex h-14 shrink-0 items-center gap-2 border-b border-white/[0.07] bg-[#0a0b0d]/95 px-2.5 backdrop-blur sm:px-4">
        <Link
          href="/app"
          aria-label="Wróć do biblioteki"
          className="grid h-8 w-8 place-items-center rounded-full text-white/45 transition-colors hover:bg-white/[0.07] hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
        </Link>

        <div className="min-w-0 flex-1">
          <input
            value={deck.title}
            onChange={(event) => updateDeck(deck.id, { title: event.target.value })}
            aria-label="Tytuł prezentacji"
            className="w-full max-w-[340px] truncate bg-transparent text-[13.5px] font-medium text-paper outline-none focus:underline focus:decoration-white/20 focus:underline-offset-4"
          />
          <p className="flex items-center gap-1.5 text-[10px] text-white/25">
            <Check className="h-2.5 w-2.5 text-lime/70" />
            Zapisano lokalnie · {pluralSlides(total)}
          </p>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setShareOpen(true)}
            className="hidden items-center gap-1.5 rounded-full border border-white/10 px-3 py-1.5 text-[11.5px] text-white/60 transition-colors hover:border-white/25 hover:text-white sm:flex"
          >
            <Share2 className="h-3.5 w-3.5" />
            Udostępnij
          </button>
          <Link href={`/present/${deck.id}`}>
            <Button variant="lime" size="sm" className="h-8 gap-1.5 px-3.5 text-[11.5px]">
              <Play className="h-3 w-3" />
              Prezentuj
            </Button>
          </Link>
        </div>
      </header>

      <div className="flex min-h-0 flex-1">
        <aside className="hidden w-[188px] shrink-0 flex-col border-r border-white/[0.07] bg-[#0b0c10] xl:flex">
          {rail}
        </aside>

        <main className="flex min-w-0 flex-1 flex-col">
          <div className="flex gap-2 overflow-x-auto border-b border-white/[0.06] bg-[#0b0c10] px-3 py-2 xl:hidden">
            {deck.slides.map((item, itemIndex) => (
              <button
                key={item.id}
                onClick={() => setSelectedId(item.id)}
                className={cn(
                  "w-[92px] shrink-0 overflow-hidden rounded border transition-all",
                  itemIndex === index ? "border-lime/70" : "border-white/10 opacity-60",
                )}
              >
                <span className="pointer-events-none block">
                  <SlideCanvas slide={item} theme={theme} />
                </span>
              </button>
            ))}
            <button
              onClick={() => setMobilePanel("slajdy")}
              className="grid w-[92px] shrink-0 place-items-center rounded border border-dashed border-white/15 text-white/40"
              aria-label="Zarządzaj slajdami"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="flex h-11 shrink-0 items-center gap-2 border-b border-white/[0.06] px-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/30">
              Slajd {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
            <span className="rounded border border-white/10 px-1.5 py-0.5 text-[10px] text-white/45">
              {layoutLabels[slide.layout]}
            </span>

            <div className="ml-auto flex items-center gap-1">
              <button
                onClick={() => setZoom((value) => Math.max(60, value - 10))}
                className="grid h-7 w-7 place-items-center rounded text-white/40 transition-colors hover:bg-white/[0.07] hover:text-white"
                aria-label="Pomniejsz"
              >
                <Minus className="h-3 w-3" />
              </button>
              <span className="w-9 text-center font-mono text-[10px] text-white/40">{zoom}%</span>
              <button
                onClick={() => setZoom((value) => Math.min(110, value + 10))}
                className="grid h-7 w-7 place-items-center rounded text-white/40 transition-colors hover:bg-white/[0.07] hover:text-white"
                aria-label="Powiększ"
              >
                <Plus className="h-3 w-3" />
              </button>
              <button
                onClick={() => navigate(`/present/${deck.id}`)}
                className="ml-1 grid h-7 w-7 place-items-center rounded text-white/40 transition-colors hover:bg-white/[0.07] hover:text-white"
                aria-label="Pełny ekran"
              >
                <Maximize2 className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          <div className="relative flex-1 overflow-auto bg-[#0d0e12] p-3 pb-20 sm:p-7 sm:pb-20 lg:pb-7">
            <div className="pointer-events-none absolute inset-0 dot-grid opacity-[0.35]" />
            <div className="relative flex min-h-full flex-col justify-start py-1 lg:justify-center">
              <div
                className="mx-auto transition-[width] duration-200"
                style={{ width: `${zoom}%`, maxWidth: 1120 }}
              >
                <div className="overflow-hidden rounded-lg border border-white/10 shadow-[0_30px_90px_-40px_rgba(0,0,0,0.9)]">
                  <SlideCanvas
                    slide={slide}
                    theme={theme}
                    page={{ index, total }}
                    onPatch={(patch) => updateSlide(deck.id, slide.id, patch)}
                  />
                </div>
                <p className="mt-3 hidden text-center text-[10.5px] text-white/20 sm:block">
                  Kliknij tekst, aby edytować na żywo · przeciągnij slajdy w panelu po lewej, aby
                  zmienić kolejność
                </p>
              </div>
            </div>
          </div>
        </main>

        <aside className="hidden w-[320px] shrink-0 flex-col border-l border-white/[0.07] bg-[#0b0c10] lg:flex">
          {panel}
        </aside>
      </div>

      <div className="fixed inset-x-0 bottom-0 z-30 flex items-center justify-around border-t border-white/10 bg-[#0b0c10]/95 px-2 py-2 backdrop-blur lg:hidden">
        {(
          [
            ["slajdy", "Slajdy", PanelLeft],
            ["uklad", "Układ", LayoutTemplate],
            ["motyw", "Motyw", Palette],
          ] as [MobilePanel, string, typeof PanelLeft][]
        ).map(([value, label, Icon]) => (
          <button
            key={label}
            onClick={() => setMobilePanel(value)}
            className="flex flex-col items-center gap-1 px-4 py-1 text-[10px] text-white/45"
          >
            <Icon className="h-4 w-4" />
            {label}
          </button>
        ))}
        <button
          onClick={() => setShareOpen(true)}
          className="flex flex-col items-center gap-1 px-4 py-1 text-[10px] text-white/45"
        >
          <Share2 className="h-4 w-4" />
          Udostępnij
        </button>
        <Link href={`/present/${deck.id}`} className="flex flex-col items-center gap-1 px-4 py-1 text-[10px] text-lime">
          <Play className="h-4 w-4" />
          Prezentuj
        </Link>
      </div>

      <Modal open={mobilePanel !== null} onClose={() => setMobilePanel(null)}>
        <p className="mono-label text-white/30">
          {mobilePanel === "slajdy" ? "Slajdy" : mobilePanel === "uklad" ? "Układ" : "Motyw"}
        </p>
        <div className="mt-4">
          {mobilePanel === "slajdy" && (
            <>
              <div className="grid max-h-[50vh] grid-cols-2 gap-2 overflow-y-auto thin-scroll">
                {deck.slides.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedId(item.id);
                      setMobilePanel(null);
                    }}
                    className={cn(
                      "overflow-hidden rounded-md border text-left",
                      itemIndex === index ? "border-lime/70" : "border-white/10",
                    )}
                  >
                    <span className="pointer-events-none block">
                      <SlideCanvas slide={item} theme={theme} />
                    </span>
                    <span className="block px-1.5 py-1 font-mono text-[9px] text-white/40">
                      {String(itemIndex + 1).padStart(2, "0")} · {layoutLabels[item.layout]}
                    </span>
                  </button>
                ))}
              </div>
              <button
                onClick={() => addSlideWith("title")}
                className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed border-white/15 py-2.5 text-[12px] text-white/50"
              >
                <Plus className="h-3.5 w-3.5" /> Dodaj slajd
              </button>
            </>
          )}
          {mobilePanel === "uklad" && (
            <LayoutPicker
              value={slide.layout}
              columns={2}
              onChange={(layout) => {
                changeLayout(deck.id, slide.id, layout);
                setMobilePanel(null);
              }}
            />
          )}
          {mobilePanel === "motyw" && themeGrid}
        </div>
      </Modal>

      <ShareDialog open={shareOpen} onClose={() => setShareOpen(false)} deck={deck} />
    </div>
  );
}
