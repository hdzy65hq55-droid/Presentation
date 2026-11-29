import { useEffect, useState } from "react";
import { Link, useLocation, useSearchParams } from "wouter";
import { toast } from "sonner";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronRight,
  Dices,
  Loader2,
  RefreshCw,
  Sparkles,
  Wand2,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { SlideCanvas } from "@/components/slides/SlideCanvas";
import { Button } from "@/components/ui-kit/Button";
import { type Deck } from "@/data/decks";
import { getTheme, slideThemes } from "@/data/themes";
import {
  type Tone,
  audiences,
  buildDeck,
  outlineFor,
  slideCountOptions,
  toneLabels,
  topicSuggestions,
} from "@/lib/generate";
import { pluralSlides } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useDecks } from "@/store/decks";

type Phase = "form" | "generating" | "result";

const generationSteps = [
  "Analizuję temat i odbiorcę",
  "Buduję strukturę narracji",
  "Piszę treść slajdów",
  "Dobieram typografię i układ",
  "Składam gotową prezentację",
];

function StepRail({ phase }: { phase: Phase }) {
  const active = phase === "form" ? 0 : phase === "generating" ? 1 : 2;
  const labels = ["Opis", "Generowanie", "Motywy"];

  return (
    <div className="flex items-center gap-2">
      {labels.map((label, index) => (
        <div key={label} className="flex items-center gap-2">
          <div
            className={cn(
              "flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10.5px] transition-colors",
              index === active
                ? "border-lime/40 bg-lime/10 text-lime"
                : index < active
                  ? "border-white/10 text-white/50"
                  : "border-white/[0.06] text-white/25",
            )}
          >
            <span className="font-mono text-[9px]">
              {index < active ? <Check className="h-2.5 w-2.5" /> : `0${index + 1}`}
            </span>
            {label}
          </div>
          {index < labels.length - 1 && <ChevronRight className="h-3 w-3 text-white/15" />}
        </div>
      ))}
    </div>
  );
}

export default function Create() {
  const [, navigate] = useLocation();
  const [searchParams] = useSearchParams();
  const { createDeck } = useDecks();

  const [phase, setPhase] = useState<Phase>("form");
  const [topic, setTopic] = useState(() => searchParams.get("topic") ?? "");
  const [audience, setAudience] = useState<string>("Zarząd");
  const [tone, setTone] = useState<Tone>("profesjonalny");
  const [count, setCount] = useState<number>(8);
  const [themeId, setThemeId] = useState("midnight");
  const [generated, setGenerated] = useState<Deck | null>(null);
  const [previewIndex, setPreviewIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  const theme = getTheme(generated?.themeId ?? themeId);
  const outline = outlineFor(count);
  const previewSlide = generated?.slides[Math.min(previewIndex, generated.slides.length - 1)];

  useEffect(() => {
    if (phase !== "generating") return;
    setProgress(0);
    const started = Date.now();
    const duration = 3400;

    const interval = window.setInterval(() => {
      const pct = Math.min(100, ((Date.now() - started) / duration) * 100);
      setProgress(pct);
      if (pct >= 100) {
        window.clearInterval(interval);
        const deck = buildDeck({ topic, audience, tone, count, themeId });
        setGenerated(deck);
        setPreviewIndex(0);
        setPhase("result");
      }
    }, 70);

    return () => window.clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  const startGeneration = () => {
    if (topic.trim().length < 6) {
      toast.error("Dopisz temat", { description: "Potrzebujemy przynajmniej kilku słów." });
      return;
    }
    setPhase("generating");
  };

  const openInEditor = () => {
    if (!generated) return;
    createDeck(generated);
    toast.success("Prezentacja gotowa", {
      description: "Otwieramy edytor — możesz zmienić każdy slajd.",
    });
    navigate(`/editor/${generated.id}`);
  };

  const activeStep = Math.min(generationSteps.length - 1, Math.floor(progress / 20));

  return (
    <AppShell>
      <div className="mx-auto max-w-[1240px] px-4 pb-20 pt-6 sm:px-7 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/app"
            className="flex items-center gap-1.5 text-[12px] text-white/40 transition-colors hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Biblioteka
          </Link>
          <StepRail phase={phase} />
        </div>

        <AnimatePresence mode="wait">
          {phase === "form" && (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]"
            >
              <div>
                <div className="flex items-center gap-2">
                  <Sparkles className="h-3.5 w-3.5 text-lime" />
                  <span className="mono-label text-lime/80">Kreator AI</span>
                </div>
                <h1 className="display mt-4 max-w-[620px] text-[36px] leading-[1.02] text-paper sm:text-[46px]">
                  O czym ma być ta prezentacja?
                </h1>
                <p className="mt-3 max-w-[520px] text-[13.5px] leading-relaxed text-white/45">
                  Jedno zdanie wystarczy. Im konkretniej opiszesz temat i odbiorcę, tym mniej
                  poprawek czeka Cię w edytorze.
                </p>

                <div className="mt-7 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4 sm:p-5">
                  <div className="flex items-center justify-between">
                    <label htmlFor="topic" className="mono-label text-white/35">
                      Temat prezentacji
                    </label>
                    <button
                      onClick={() => {
                        const random = topicSuggestions[Math.floor(Math.random() * topicSuggestions.length)];
                        setTopic(random);
                      }}
                      className="flex items-center gap-1.5 text-[11px] text-white/35 transition-colors hover:text-lime"
                    >
                      <Dices className="h-3 w-3" />
                      Losuj temat
                    </button>
                  </div>
                  <textarea
                    id="topic"
                    value={topic}
                    onChange={(event) => setTopic(event.target.value.slice(0, 220))}
                    placeholder="np. Przekonaj zarząd, że warto wdrożyć AI w obsłudze klienta w 2027 roku."
                    className="mt-3 min-h-[132px] w-full resize-none bg-transparent text-[16px] leading-relaxed text-paper outline-none placeholder:text-white/20"
                  />
                  <div className="flex items-center justify-between border-t border-white/[0.07] pt-3">
                    <span className="text-[11px] text-white/25">{topic.length} / 220 znaków</span>
                    <span className="flex items-center gap-1 text-[11px] text-white/30">
                      <Wand2 className="h-3 w-3" />
                      Struktura i treść powstaną automatycznie
                    </span>
                  </div>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {topicSuggestions.slice(0, 3).map((suggestion) => (
                    <button
                      key={suggestion}
                      onClick={() => setTopic(suggestion)}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-[11px] text-white/40 transition-colors hover:border-white/25 hover:text-white/80"
                    >
                      {suggestion}
                    </button>
                  ))}
                </div>

                <div className="mt-7 grid gap-5 sm:grid-cols-2">
                  <div>
                    <p className="mono-label text-white/35">Dla kogo</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {audiences.map((item) => (
                        <button
                          key={item}
                          onClick={() => setAudience(item)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-[12px] transition-all",
                            audience === item
                              ? "border-lime/50 bg-lime/10 text-lime"
                              : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75",
                          )}
                        >
                          {item}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="mono-label text-white/35">Ton wypowiedzi</p>
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {(Object.keys(toneLabels) as Tone[]).map((item) => (
                        <button
                          key={item}
                          onClick={() => setTone(item)}
                          className={cn(
                            "rounded-full border px-3 py-1.5 text-[12px] transition-all",
                            tone === item
                              ? "border-lime/50 bg-lime/10 text-lime"
                              : "border-white/10 text-white/45 hover:border-white/25 hover:text-white/75",
                          )}
                        >
                          {toneLabels[item]}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="mono-label text-white/35">Liczba slajdów</p>
                  <div className="mt-2.5 inline-flex rounded-full border border-white/10 bg-white/[0.03] p-0.5">
                    {slideCountOptions.map((option) => (
                      <button
                        key={option}
                        onClick={() => setCount(option)}
                        className={cn(
                          "rounded-full px-4 py-1.5 text-[12px] transition-colors",
                          count === option
                            ? "bg-white/10 text-paper"
                            : "text-white/40 hover:text-white/70",
                        )}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Button
                    variant="lime"
                    size="lg"
                    className="gap-2 px-6"
                    onClick={startGeneration}
                    disabled={topic.trim().length < 6}
                  >
                    <Sparkles className="h-4 w-4" />
                    Wygeneruj prezentację
                  </Button>
                  <span className="text-[11.5px] text-white/30">Szkic w ~10 sekund · bez karty</span>
                </div>
              </div>

              <aside className="min-w-0 lg:sticky lg:top-6 lg:self-start">
                <div className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5">
                  <div className="flex items-center justify-between">
                    <p className="mono-label text-white/35">Szkic struktury</p>
                    <span className="font-mono text-[10px] text-white/25">{count} slajdów</span>
                  </div>

                  <div className="mt-4 space-y-1">
                    {outline.map((item, index) => (
                      <div
                        key={item}
                        className="flex items-center gap-3 rounded-lg px-2 py-1.5 text-[12.5px] text-white/55"
                      >
                        <span className="font-mono text-[10px] text-white/25">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="truncate">{item}</span>
                        {index === 1 && (
                          <span className="ml-auto rounded bg-lime/15 px-1.5 py-0.5 font-mono text-[8.5px] uppercase tracking-[0.1em] text-lime/80">
                            teza
                          </span>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 rounded-lg border border-white/[0.07] bg-white/[0.02] p-3">
                    <p className="text-[11.5px] leading-relaxed text-white/35">
                      Struktura jest propozycją — w edytorze możesz zmienić kolejność, układ i
                      długość każdego slajdu.
                    </p>
                  </div>
                </div>

                <div className="mt-3 overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025]">
                  <div className="flex items-center justify-between px-4 py-3">
                    <p className="mono-label text-white/30">Podgląd motywu</p>
                    <div className="flex gap-1">
                      {slideThemes.map((item) => (
                        <button
                          key={item.id}
                          aria-label={item.name}
                          onClick={() => setThemeId(item.id)}
                          className={cn(
                            "h-3.5 w-3.5 rounded-full border transition-transform",
                            themeId === item.id
                              ? "scale-110 border-white/60"
                              : "border-white/10 hover:scale-110",
                          )}
                          style={{ background: item.accent }}
                        />
                      ))}
                    </div>
                  </div>
                  <div className="border-t border-white/[0.07]">
                    <SlideCanvas
                      slide={{
                        id: "preview",
                        layout: "title",
                        kicker: "Podgląd",
                        title: topic.trim() || "Twój temat pojawi się tutaj",
                        subtitle: `${audience} · ${toneLabels[tone].toLowerCase()} ton`,
                      }}
                      theme={theme}
                    />
                  </div>
                </div>
              </aside>
            </motion.div>
          )}

          {phase === "generating" && (
            <motion.div
              key="generating"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="mt-10 grid min-h-[calc(100vh-220px)] gap-8 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center"
            >
              <div>
                <div className="relative mx-auto grid h-[190px] w-[190px] place-items-center">
                  <div className="absolute inset-0 animate-spin rounded-full border border-dashed border-lime/30 [animation-duration:9s]" />
                  <div className="absolute inset-4 rounded-full bg-[radial-gradient(circle,rgba(217,246,90,0.18),transparent_70%)]" />
                  <div className="absolute inset-8 animate-spin rounded-full border border-lime/20 [animation-duration:5s]" />
                  <div className="grid h-16 w-16 place-items-center rounded-2xl border border-lime/30 bg-lime/10">
                    <Sparkles className="h-6 w-6 text-lime" />
                  </div>
                </div>

                <h2 className="display mt-8 text-center text-[30px] text-paper sm:text-[36px]">
                  Buduję Twoją prezentację
                </h2>
                <p className="mx-auto mt-3 max-w-[400px] text-center text-[13px] leading-relaxed text-white/40">
                  {topic.trim() ? `„${topic.trim()}”` : "Tworzę strukturę na podstawie Twojego opisu."}
                </p>
                <p className="mt-2 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-white/25">
                  {audience} · {toneLabels[tone]} · {count} slajdów
                </p>

                <div className="mx-auto mt-8 max-w-[420px]">
                  <div className="flex items-center justify-between text-[11px] text-white/35">
                    <span>Postęp</span>
                    <span className="font-mono">{Math.round(progress)}%</span>
                  </div>
                  <div className="mt-2 h-1 w-full overflow-hidden rounded-full bg-white/10">
                    <div
                      className="h-full rounded-full bg-lime transition-[width] duration-100"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-white/[0.09] bg-white/[0.025] p-5 sm:p-6">
                <p className="mono-label text-white/30">Asystent pracuje</p>
                <div className="mt-4 space-y-1.5">
                  {generationSteps.map((step, index) => {
                    const done = index < activeStep;
                    const current = index === activeStep;
                    return (
                      <div
                        key={step}
                        className={cn(
                          "flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors",
                          current && "bg-white/[0.05]",
                        )}
                      >
                        <span
                          className={cn(
                            "grid h-5 w-5 shrink-0 place-items-center rounded-full border",
                            done
                              ? "border-lime/40 bg-lime/15 text-lime"
                              : current
                                ? "border-lime/40 text-lime"
                                : "border-white/10 text-white/20",
                          )}
                        >
                          {done ? (
                            <Check className="h-2.5 w-2.5" />
                          ) : current ? (
                            <Loader2 className="h-2.5 w-2.5 animate-spin" />
                          ) : (
                            <span className="h-1 w-1 rounded-full bg-current" />
                          )}
                        </span>
                        <span
                          className={cn(
                            "text-[12.5px]",
                            done ? "text-white/40" : current ? "text-paper" : "text-white/25",
                          )}
                        >
                          {step}
                        </span>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-5 grid grid-cols-3 gap-2">
                  {[0, 1, 2].map((item) => (
                    <div
                      key={item}
                      className="relative aspect-[16/9] overflow-hidden rounded-md border border-white/[0.07] bg-white/[0.03]"
                      style={{ opacity: 1 - item * 0.2 }}
                    >
                      <div className="shimmer absolute inset-0" />
                      <div className="absolute inset-x-2 bottom-2 space-y-1">
                        <div className="h-1.5 w-3/4 rounded bg-white/25" />
                        <div className="h-1 w-1/2 rounded bg-white/15" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {phase === "result" && generated && previewSlide && (
            <motion.div
              key="result"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.35 }}
              className="mt-8"
            >
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="grid h-5 w-5 place-items-center rounded-full bg-lime text-ink">
                      <Check className="h-3 w-3" strokeWidth={3} />
                    </span>
                    <span className="mono-label text-lime/80">Szkic gotowy</span>
                  </div>
                  <h1 className="display mt-3 max-w-[760px] text-[30px] leading-[1.05] text-paper sm:text-[38px]">
                    {generated.title}
                  </h1>
                  <p className="mt-2 text-[12.5px] text-white/40">
                    {pluralSlides(generated.slides.length)} · {audience} · {toneLabels[tone]}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Button
                    variant="dark"
                    className="h-10 gap-2 px-4 text-[12.5px]"
                    onClick={() => {
                      setPhase("generating");
                    }}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    Wygeneruj ponownie
                  </Button>
                  <Button variant="lime" className="h-10 gap-2 px-4 text-[12.5px]" onClick={openInEditor}>
                    Otwórz w edytorze
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              <div className="mt-7 grid gap-6 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,0.65fr)]">
                <div className="min-w-0">
                  <div className="overflow-hidden rounded-xl border border-white/10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.9)]">
                    <SlideCanvas
                      slide={previewSlide}
                      theme={theme}
                      page={{ index: previewIndex, total: generated.slides.length }}
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between">
                    <div className="flex items-center gap-1.5">
                      <Button
                        variant="dark"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() => setPreviewIndex((value) => Math.max(0, value - 1))}
                        disabled={previewIndex === 0}
                      >
                        <ArrowLeft className="h-3.5 w-3.5" />
                      </Button>
                      <span className="font-mono text-[10.5px] text-white/35">
                        {String(previewIndex + 1).padStart(2, "0")} /{" "}
                        {String(generated.slides.length).padStart(2, "0")}
                      </span>
                      <Button
                        variant="dark"
                        size="icon"
                        className="h-8 w-8 rounded-full"
                        onClick={() =>
                          setPreviewIndex((value) =>
                            Math.min(generated.slides.length - 1, value + 1),
                          )
                        }
                        disabled={previewIndex === generated.slides.length - 1}
                      >
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                    <span className="text-[11px] text-white/25">
                      To demonstracja — treść jest przykładowa
                    </span>
                  </div>

                  <div className="mt-4 flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                    {generated.slides.map((slide, index) => (
                      <button
                        key={slide.id}
                        onClick={() => setPreviewIndex(index)}
                        className={cn(
                          "relative w-[104px] shrink-0 overflow-hidden rounded-md border transition-all",
                          index === previewIndex
                            ? "border-lime/70 ring-1 ring-lime/30"
                            : "border-white/10 opacity-60 hover:opacity-100",
                        )}
                      >
                        <SlideCanvas slide={slide} theme={theme} />
                        <span className="absolute bottom-0.5 right-1 font-mono text-[7px] text-white/60">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <aside className="min-w-0">
                  <div className="overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4">
                    <div className="flex items-center justify-between">
                      <p className="mono-label text-white/35">Motyw prezentacji</p>
                      <span className="text-[11px] text-white/30">{theme.name}</span>
                    </div>
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {slideThemes.map((item) => (
                        <button
                          key={item.id}
                          onClick={() => {
                            setThemeId(item.id);
                            setGenerated({ ...generated, themeId: item.id });
                          }}
                          className={cn(
                            "group min-w-0 overflow-hidden rounded-lg border text-left transition-all",
                            item.id === theme.id
                              ? "border-lime/60 ring-1 ring-lime/25"
                              : "border-white/10 hover:border-white/30",
                          )}
                        >
                          <div className="pointer-events-none">
                            <SlideCanvas slide={generated.slides[0]} theme={item} />
                          </div>
                          <div className="flex items-center justify-between px-2 py-1.5">
                            <span className="text-[10.5px] text-white/70">{item.name}</span>
                            <span
                              className="h-2 w-2 rounded-full"
                              style={{ background: item.accent }}
                            />
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mt-3 rounded-2xl border border-white/[0.09] bg-white/[0.025] p-4">
                    <p className="mono-label text-white/35">Struktura</p>
                    <div className="mt-3 max-h-[280px] space-y-0.5 overflow-y-auto thin-scroll">
                      {generated.slides.map((slide, index) => (
                        <button
                          key={slide.id}
                          onClick={() => setPreviewIndex(index)}
                          className={cn(
                            "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[11.5px] transition-colors",
                            index === previewIndex
                              ? "bg-white/[0.07] text-paper"
                              : "text-white/40 hover:bg-white/[0.04] hover:text-white/70",
                          )}
                        >
                          <span className="font-mono text-[9px] text-white/25">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="truncate">
                            {slide.title || slide.quote || "Slajd"}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setPhase("form");
                      setGenerated(null);
                    }}
                    className="mt-3 w-full rounded-full border border-white/10 py-2 text-[11.5px] text-white/40 transition-colors hover:border-white/25 hover:text-white/80"
                  >
                    Zacznij od nowa
                  </button>
                </aside>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </AppShell>
  );
}
