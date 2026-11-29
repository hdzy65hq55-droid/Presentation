import { useEffect, useMemo, useState } from "react";
import { Link, useLocation } from "wouter";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Command,
  FileDown,
  Layers,
  Maximize2,
  MousePointer2,
  Play,
  Sparkles,
  Star,
  Type,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SlideCanvas } from "@/components/slides/SlideCanvas";
import { Button } from "@/components/ui-kit/Button";
import { demoDecks } from "@/data/decks";
import { getTheme, slideThemes } from "@/data/themes";
import { cn } from "@/lib/utils";

const heroDeck = demoDecks[0];

function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <span className="h-2 w-2 bg-lime-deep" />
      <span className="mono-label text-ink/45">
        {index} — {children}
      </span>
    </div>
  );
}

function useReveal() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (!nodes.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.09] bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[70px] max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <Link href="/">
          <Logo tone="light" />
        </Link>

        <nav className="hidden items-center gap-8 text-[13.5px] text-ink/60 md:flex">
          {[
            ["Możliwości", "#mozliwosci"],
            ["Jak to działa", "#jak-to-dziala"],
            ["Motywy", "#motywy"],
            ["Dla zespołów", "#zespoly"],
          ].map(([label, href]) => (
            <a key={label} href={href} className="transition-colors hover:text-ink">
              {label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link href="/app" className="hidden text-[13.5px] text-ink/60 transition-colors hover:text-ink sm:block">
            Zaloguj się
          </Link>
          <Link href="/create">
            <Button variant="ink" size="sm" className="gap-1.5">
              Zacznij bezpłatnie
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [themeId, setThemeId] = useState("midnight");
  const [index, setIndex] = useState(0);
  const theme = getTheme(themeId);
  const slides = heroDeck.slides.filter((slide) => ["section", "bullets", "stats"].includes(slide.layout));

  useEffect(() => {
    const timer = window.setInterval(() => setIndex((value) => (value + 1) % slides.length), 4200);
    return () => window.clearInterval(timer);
  }, [slides.length]);

  const slide = slides[index % slides.length];

  return (
    <section className="relative overflow-hidden">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-[0.55]" />
      <div className="pointer-events-none absolute -right-40 top-10 h-[560px] w-[560px] rounded-full bg-[radial-gradient(circle,rgba(217,246,90,0.55),transparent_65%)] blur-2xl" />

      <div className="relative mx-auto grid max-w-[1240px] gap-14 px-5 pb-20 pt-14 sm:px-8 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:pb-24 lg:pt-20">
        <div className="min-w-0">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-ink/15 bg-white/50 px-3 py-1.5">
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-deep opacity-70" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-deep" />
            </span>
            <span className="font-mono text-[10.5px] uppercase tracking-[0.16em] text-ink/60">
              <span className="hidden sm:inline">Slidely 2.0 — struktura, treść, typografia</span>
              <span className="sm:hidden">Slidely 2.0</span>
            </span>
          </div>

          <h1 className="display mt-7 max-w-[660px] text-[32px] leading-[0.98] sm:text-[54px] sm:leading-[0.95] lg:text-[64px]">
            Z jednego zdania do prezentacji, która{" "}
            <span className="relative inline-block whitespace-nowrap">
              <span className="absolute inset-x-[-5px] bottom-[7px] top-[44%] -rotate-[0.8deg] bg-lime" />
              <span className="relative">broni się sama.</span>
            </span>
          </h1>

          <p className="mt-7 max-w-[500px] text-[16.5px] leading-[1.65] text-ink/65">
            Opisz temat, wybierz odbiorcę i ton. Slidely zbuduje strukturę, napisze treść i dobierze
            typografię — Ty zajmiesz się tym, co naprawdę ważne: decyzją.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href="/create">
              <Button variant="ink" size="lg" className="gap-2">
                Stwórz prezentację
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link href={`/editor/${heroDeck.id}`}>
              <Button variant="outline" size="lg" className="gap-2">
                <Play className="h-3.5 w-3.5" />
                Zobacz edytor
              </Button>
            </Link>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <div className="flex -space-x-2">
              {["MK", "JW", "AS", "PN"].map((initials, i) => (
                <span
                  key={initials}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-paper text-[10px] font-semibold text-ink"
                  style={{
                    background: ["#d9f65a", "#e3dccb", "#c9d6f5", "#f3c6b8"][i],
                  }}
                >
                  {initials}
                </span>
              ))}
            </div>
            <div>
              <div className="flex items-center gap-1 text-ink">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-3 w-3 fill-ink" />
                ))}
                <span className="ml-1 font-mono text-[11px] text-ink/50">4,9 / 5</span>
              </div>
              <p className="mt-0.5 text-[12px] text-ink/50">12 400 prezentacji w tym tygodniu</p>
            </div>
          </div>

          <div className="mt-10 grid max-w-[470px] grid-cols-3 border-t border-ink/12 pt-5">
            {[
              ["18 s", "pierwszy szkic"],
              ["8", "układów slajdów"],
              ["6", "motywów"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="font-display text-[26px] tracking-[-0.04em]">{value}</p>
                <p className="mt-0.5 text-[11.5px] text-ink/45">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="relative min-w-0">
          <div className="relative mx-auto max-w-[560px]">
            <div className="absolute -inset-6 -z-10 rounded-[32px] border border-ink/[0.08]" />
            <div className="absolute -inset-12 -z-10 rounded-[40px] border border-ink/[0.05]" />

            <div className="relative aspect-[16/9]">
              <div
                className="absolute inset-0 rounded-xl border border-ink/10 bg-[#e6dfd0] shadow-[0_18px_40px_-24px_rgba(10,11,13,0.4)]"
                style={{ transform: "rotate(-4deg) translateY(14px)" }}
              />
              <div
                className="absolute inset-0 rounded-xl border border-ink/10 bg-[#f1ebde] shadow-[0_22px_50px_-28px_rgba(10,11,13,0.4)]"
                style={{ transform: "rotate(2deg) translateY(6px)" }}
              />

              <div className="relative overflow-hidden rounded-xl border border-ink/15 shadow-[0_30px_70px_-30px_rgba(10,11,13,0.55)]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${slide.id}-${themeId}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <SlideCanvas
                      slide={slide}
                      theme={theme}
                      page={{ index: index % slides.length, total: slides.length }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.35 }}
                className="absolute -left-6 top-[18%] hidden items-center gap-2 rounded-lg border border-ink/12 bg-paper/95 px-3 py-2 shadow-lg backdrop-blur sm:flex"
              >
                <span className="grid h-5 w-5 place-items-center rounded bg-lime">
                  <Sparkles className="h-3 w-3 text-ink" />
                </span>
                <div className="leading-tight">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">AI</p>
                  <p className="text-[11.5px] font-medium">Struktura gotowa</p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="absolute -right-3 bottom-[9%] z-20 hidden items-center gap-2 rounded-lg border border-ink/25 bg-lime px-3 py-2 text-ink shadow-[0_18px_40px_-18px_rgba(10,11,13,0.55)] sm:flex"
              >
                <Layers className="h-3.5 w-3.5 text-ink/70" />
                <div className="leading-tight">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/45">Motyw</p>
                  <p className="text-[11.5px] font-medium">{theme.name}</p>
                </div>
              </motion.div>
            </div>

            <div className="mt-5 flex items-center justify-between rounded-xl border border-ink/12 bg-white/55 px-3.5 py-2.5 backdrop-blur">
              <div className="flex items-center gap-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/40">
                  Motyw
                </span>
                <span className="text-[12px] font-medium">{theme.name}</span>
              </div>
              <div className="flex items-center gap-1.5">
                {slideThemes.map((item) => (
                  <button
                    key={item.id}
                    aria-label={item.name}
                    onClick={() => setThemeId(item.id)}
                    className={cn(
                      "h-5 w-5 rounded-full border transition-transform",
                      item.id === themeId
                        ? "scale-110 border-ink/70"
                        : "border-ink/15 hover:scale-110",
                    )}
                    style={{ background: item.accent }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function LogoStrip() {
  const brands = ["Nordvia", "LUMEN", "Atlas Bank", "helio", "KASKADA", "Terminal"];
  return (
    <section className="border-y border-ink/10 bg-paper-2/40">
      <div className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-6 px-5 py-7 sm:px-8">
        <p className="mono-label text-ink/35">Zaufali nam</p>
        <div className="flex flex-1 flex-wrap items-center justify-between gap-x-10 gap-y-4 sm:justify-end sm:gap-12">
          {brands.map((brand, i) => (
            <span
              key={brand}
              className={cn(
                "font-display text-[17px] tracking-[-0.02em] text-ink/40 transition-colors hover:text-ink/70",
                i % 2 === 0 ? "font-semibold" : "font-normal italic",
              )}
            >
              {brand}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section id="mozliwosci" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
      <div className="reveal max-w-[720px]">
        <SectionLabel index="01">Możliwości</SectionLabel>
        <h2 className="display mt-5 text-[38px] leading-[1.02] sm:text-[50px]">
          Wszystko, co robisz ręcznie, dzieje się tutaj.
        </h2>
        <p className="mt-5 max-w-[560px] text-[15.5px] leading-[1.7] text-ink/60">
          Slidely nie dokleja tekstu do pustego szablonu. Najpierw porządkuje myśl, potem dobiera
          formę — slajd po slajdzie, w jednym rytmie.
        </p>
      </div>

      <div className="mt-12 grid gap-4 md:grid-cols-6">
        <div className="reveal group relative overflow-hidden rounded-2xl border border-ink/10 bg-[#fffdf6] p-6 md:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="mono-label text-ink/40">Struktura</p>
              <h3 className="mt-2 font-display text-[24px] tracking-[-0.03em]">
                Narracja zamiast stosu slajdów
              </h3>
            </div>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 bg-paper">
              <Layers className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 max-w-[440px] text-[13.5px] leading-[1.6] text-ink/55">
            Każdy deck dostaje łuk: napięcie, dowód, wybór, decyzja. Widzisz go jako spis treści,
            zanim zobaczysz pierwszy slajd.
          </p>

          <div className="mt-6 rounded-xl border border-ink/10 bg-white/70 p-3">
            {[
              ["01", "Wprowadzenie i temat", true],
              ["02", "Teza prezentacji", false],
              ["03", "Kontekst w trzech punktach", false],
              ["04", "Temat w liczbach", false],
            ].map(([num, label, active]) => (
              <div
                key={num as string}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2.5 py-2",
                  active ? "bg-ink text-paper" : "text-ink/65",
                )}
              >
                <span className={cn("font-mono text-[10px]", active ? "text-lime" : "text-ink/35")}>
                  {num}
                </span>
                <span className="text-[12.5px]">{label}</span>
                {active && <Check className="ml-auto h-3.5 w-3.5 text-lime" />}
              </div>
            ))}
          </div>
        </div>

        <div className="reveal rounded-2xl border border-ink/10 bg-ink p-6 text-paper md:col-span-2">
          <p className="mono-label text-paper/40">Typografia</p>
          <h3 className="mt-2 font-display text-[24px] leading-tight tracking-[-0.03em]">
            Krój dobrany do treści
          </h3>
          <div className="mt-7 flex items-baseline gap-3">
            <span className="font-serif text-[76px] leading-none text-lime">Aa</span>
            <div className="space-y-1 pb-2 text-[11px] text-paper/50">
              <p>Instrument Serif</p>
              <p>Bricolage Grotesque</p>
              <p>JetBrains Mono</p>
            </div>
          </div>
          <div className="mt-6 flex gap-1.5">
            {slideThemes.map((theme) => (
              <span
                key={theme.id}
                className="h-6 flex-1 rounded-sm"
                style={{ background: theme.accent }}
              />
            ))}
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-paper/50">
            Zmiana motywu przelicza hierarchię, nie tylko kolory.
          </p>
        </div>

        <div className="reveal rounded-2xl border border-ink/10 bg-[#fffdf6] p-6 md:col-span-2">
          <div className="flex items-start justify-between">
            <div>
              <p className="mono-label text-ink/40">Edycja</p>
              <h3 className="mt-2 font-display text-[22px] leading-tight tracking-[-0.03em]">
                Tekst zmieniasz tam, gdzie go widzisz
              </h3>
            </div>
            <MousePointer2 className="h-4 w-4 text-ink/40" />
          </div>
          <div className="mt-6 rounded-lg border border-dashed border-ink/25 bg-white/60 p-3.5">
            <p className="text-[13px] leading-snug">
              Najlepsze slajdy mają{" "}
              <span className="bg-lime px-1">jedną myśl</span> i dużo powietrza.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-3 w-[1.5px] animate-pulse bg-ink" />
              <div className="flex gap-1 rounded border border-ink/10 bg-white px-1.5 py-1 text-[9px] text-ink/50">
                <span className="font-semibold">B</span>
                <span className="italic">I</span>
                <span>H1</span>
              </div>
            </div>
          </div>
        </div>

        <div className="reveal relative overflow-hidden rounded-2xl border border-ink/10 bg-[#fffdf6] p-6 md:col-span-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="mono-label text-ink/40">Prezentacja i eksport</p>
              <h3 className="mt-2 font-display text-[22px] tracking-[-0.03em]">
                Pełny ekran, klawiatura, PDF
              </h3>
            </div>
            <Maximize2 className="h-4 w-4 text-ink/40" />
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-[1fr_auto]">
            <div className="rounded-lg bg-ink p-4 text-paper">
              <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.16em] text-paper/40">
                <span>Podgląd</span>
                <span>04 / 09</span>
              </div>
              <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-[44%] rounded-full bg-lime" />
              </div>
              <div className="mt-4 flex items-center justify-between">
                <p className="max-w-[220px] text-[12px] leading-snug text-paper/70">
                  Każdy slajd ma jedno zadanie. Reszta to tło.
                </p>
                <div className="flex gap-1">
                  {["←", "→"].map((key) => (
                    <span
                      key={key}
                      className="grid h-6 w-6 place-items-center rounded border border-white/15 font-mono text-[10px] text-paper/60"
                    >
                      {key}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              {[
                { icon: FileDown, label: "PDF" },
                { icon: Type, label: "PPTX" },
                { icon: Command, label: "Link" },
              ].map((item) => (
                <span
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg border border-ink/10 bg-white/70 px-3 py-2 text-[11.5px] text-ink/60"
                >
                  <item.icon className="h-3.5 w-3.5" />
                  {item.label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Steps() {
  const steps = [
    {
      n: "01",
      title: "Opisz temat",
      text: "Jedno zdanie wystarczy. Slidely dopyta o odbiorcę, ton i liczbę slajdów.",
    },
    {
      n: "02",
      title: "Wybierz kierunek",
      text: "Dostajesz gotową strukturę i trzy warianty motywu. Zmieniasz wszystko jednym kliknięciem.",
    },
    {
      n: "03",
      title: "Dopracuj i pokaż",
      text: "Edytujesz tekst w miejscu, poprawiasz rytm slajdów i wychodzisz na scenę.",
    },
  ];

  return (
    <section id="jak-to-dziala" className="border-y border-ink/10 bg-paper-2/40">
      <div className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="02">Jak to działa</SectionLabel>
            <h2 className="display mt-5 text-[38px] leading-[1.02] sm:text-[50px]">
              Trzy kroki. Zero pustej strony.
            </h2>
          </div>
          <Link href="/create">
            <Button variant="outline" className="gap-2">
              Wypróbuj kreator
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>

        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 md:grid-cols-3">
          {steps.map((step) => (
            <div key={step.n} className="reveal group bg-paper p-7 transition-colors hover:bg-[#fffdf6]">
              <div className="flex items-center justify-between">
                <span className="font-display text-[54px] leading-none tracking-[-0.05em] text-ink/25 transition-colors group-hover:text-ink/40">
                  {step.n}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/25 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
              <h3 className="mt-8 font-display text-[24px] tracking-[-0.03em]">{step.title}</h3>
              <p className="mt-2.5 max-w-[280px] text-[13.5px] leading-[1.65] text-ink/55">
                {step.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ThemeShowcase() {
  const [themeId, setThemeId] = useState("bauhaus");
  const [slideIndex, setSlideIndex] = useState(1);
  const theme = getTheme(themeId);
  const slides = useMemo(
    () => heroDeck.slides.filter((slide) => slide.layout !== "quote"),
    [],
  );
  const slide = slides[slideIndex % slides.length];

  return (
    <section id="motywy" className="mx-auto max-w-[1240px] px-5 py-24 sm:px-8">
      <div className="reveal max-w-[720px]">
        <SectionLabel index="03">Motywy</SectionLabel>
        <h2 className="display mt-5 text-[38px] leading-[1.02] sm:text-[50px]">
          Jeden deck, sześć osobowości.
        </h2>
        <p className="mt-5 max-w-[560px] text-[15.5px] leading-[1.7] text-ink/60">
          Motyw to nie paleta. To decyzja o tym, jak brzmi Twoja prezentacja — od serifowego
          spokoju po nocny fiolet.
        </p>
      </div>

      <div className="reveal mt-10 overflow-hidden rounded-[26px] bg-ink p-4 sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {slideThemes.map((item) => (
            <button
              key={item.id}
              onClick={() => setThemeId(item.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3.5 py-2 text-[12px] transition-all",
                item.id === themeId
                  ? "border-lime/60 bg-lime/10 text-lime"
                  : "border-white/10 text-paper/50 hover:border-white/25 hover:text-paper/80",
              )}
            >
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: item.accent }} />
              {item.name}
            </button>
          ))}
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_290px]">
          <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${themeId}-${slide.id}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              >
                <SlideCanvas slide={slide} theme={theme} page={{ index: slideIndex, total: slides.length }} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.03] p-5">
            <div>
              <p className="mono-label text-paper/35">Wybrany motyw</p>
              <h3 className="mt-2 font-display text-[26px] tracking-[-0.03em] text-paper">
                {theme.name}
              </h3>
              <p className="mt-1 text-[12.5px] text-paper/45">{theme.tagline}</p>

              <div className="mt-5 grid grid-cols-4 gap-1.5">
                {[theme.bg, theme.ink, theme.accent, theme.surface].map((color) => (
                  <div key={color} className="group relative">
                    <div
                      className="h-10 rounded border border-white/10"
                      style={{ background: color }}
                    />
                    <span className="mt-1 block font-mono text-[8.5px] uppercase text-paper/35">
                      {color.replace("#", "")}
                    </span>
                  </div>
                ))}
              </div>

              <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[12px]">
                <div className="flex justify-between gap-3">
                  <dt className="text-paper/35">Nagłówki</dt>
                  <dd className="text-right text-paper/75">
                    {theme.id === "editorial" || theme.id === "sage"
                      ? "Instrument Serif"
                      : theme.id === "mono"
                        ? "JetBrains Mono"
                        : "Bricolage Grotesque"}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-paper/35">Treść</dt>
                  <dd className="text-right text-paper/75">Inter Tight</dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-paper/35">Nastrój</dt>
                  <dd className="text-right text-paper/75">
                    {theme.dark ? "Ciemny" : "Jasny"}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex gap-2">
              <button
                onClick={() => setSlideIndex((value) => (value + 1) % slides.length)}
                className="flex-1 rounded-full border border-white/15 py-2 text-[12px] text-paper/70 transition-colors hover:border-white/35 hover:text-paper"
              >
                Następny slajd
              </button>
              <Link href="/create">
                <Button variant="lime" size="sm" className="h-9 px-4 text-[12px]">
                  Użyj
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Quote() {
  return (
    <section id="zespoly" className="border-y border-ink/10">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-5 py-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
        <blockquote className="reveal">
          <p className="font-serif text-[32px] leading-[1.24] tracking-[-0.01em] sm:text-[42px]">
            „Zamiast trzech dni na slajdy mamy dwie godziny na rozmowę o tym, co naprawdę chcemy
            powiedzieć. To jedyna zmiana, którą naprawdę czuć w poniedziałek.”
          </p>
          <footer className="mt-7 flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-ink text-[11px] font-semibold text-lime">
              MK
            </span>
            <div>
              <p className="text-[13.5px] font-medium">Marta Kowalczyk</p>
              <p className="text-[12px] text-ink/45">Dyrektorka marketingu, Nordvia</p>
            </div>
          </footer>
        </blockquote>

        <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10">
          {[
            ["2 godz.", "zamiast trzech dni na slajdy"],
            ["6", "motywów w jednym kliknięciu"],
            ["0", "pustych slajdów na starcie"],
            ["100%", "treści gotowej do edycji"],
          ].map(([value, label]) => (
            <div key={label} className="bg-paper p-5">
              <p className="font-display text-[30px] tracking-[-0.04em]">{value}</p>
              <p className="mt-1 text-[12px] leading-snug text-ink/50">{label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function CtaBand() {
  const [topic, setTopic] = useState("");
  const [, navigate] = useLocation();

  return (
    <section className="mx-auto max-w-[1240px] px-5 py-20 sm:px-8">
      <div className="reveal relative overflow-hidden rounded-[28px] bg-lime p-8 sm:p-12">
        <div className="pointer-events-none absolute -right-16 -top-20 h-[300px] w-[300px] rounded-full border-[1.5px] border-ink/15" />
        <div className="pointer-events-none absolute -bottom-24 right-16 h-[220px] w-[220px] rounded-full border-[1.5px] border-ink/10" />

        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mono-label text-ink/50">Zacznij teraz</p>
            <h2 className="display mt-4 max-w-[560px] text-[36px] leading-[1] sm:text-[46px]">
              Twoja następna prezentacja jest gotowa. Brakuje tylko tematu.
            </h2>
          </div>

          <form
            onSubmit={(event) => {
              event.preventDefault();
              navigate(`/create${topic.trim() ? `?topic=${encodeURIComponent(topic.trim())}` : ""}`);
            }}
            className="rounded-2xl border border-ink/15 bg-paper/85 p-3 backdrop-blur"
          >
            <label className="mono-label block px-2 pb-2 text-ink/40" htmlFor="cta-topic">
              Temat prezentacji
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="cta-topic"
                value={topic}
                onChange={(event) => setTopic(event.target.value)}
                placeholder="np. strategia AI na 2027"
                className="h-11 w-full rounded-full border border-ink/15 bg-white px-4 text-[13.5px] outline-none transition-colors placeholder:text-ink/30 focus:border-ink/50"
              />
              <Button type="submit" variant="ink" className="h-11 shrink-0 gap-1.5 px-5">
                Utwórz
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2.5 px-2 text-[11px] text-ink/40">
              Bez konta i karty. Projekt demonstracyjny — dane zostają w przeglądarce.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-paper-2/40">
      <div className="mx-auto max-w-[1240px] px-5 py-14 sm:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-[260px] text-[12.5px] leading-relaxed text-ink/50">
              Studio prezentacji dla ludzi, którzy mają coś do powiedzenia — i nie chcą spędzić nad
              tym całego wieczoru.
            </p>
          </div>

          {[
            {
              title: "Produkt",
              links: [
                ["Kreator AI", "/create"],
                ["Biblioteka", "/app"],
                ["Edytor", `/editor/${heroDeck.id}`],
                ["Tryb prezentacji", `/present/${heroDeck.id}`],
              ],
            },
            {
              title: "Zasoby",
              links: [
                ["Motywy", "#motywy"],
                ["Możliwości", "#mozliwosci"],
                ["Jak to działa", "#jak-to-dziala"],
              ],
            },
            {
              title: "Firma",
              links: [
                ["O nas", "#"],
                ["Kontakt", "#"],
                ["Prywatność", "#"],
              ],
            },
          ].map((column) => (
            <div key={column.title}>
              <p className="mono-label text-ink/35">{column.title}</p>
              <ul className="mt-3 space-y-2">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[13px] text-ink/60 transition-colors hover:text-ink"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-ink/10 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11.5px] text-ink/40">
            © 2026 Slidely. Projekt demonstracyjny interfejsu — bez realnej integracji z modelami AI.
          </p>
          <div className="flex items-center gap-4 text-[11.5px] text-ink/40">
            <span className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-lime-deep" />
              Wszystkie systemy działają
            </span>
            <span>PL</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  useReveal();

  return (
    <div className="min-h-screen bg-paper text-ink">
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Capabilities />
        <Steps />
        <ThemeShowcase />
        <Quote />
        <CtaBand />
      </main>
      <Footer />
    </div>
  );
}
