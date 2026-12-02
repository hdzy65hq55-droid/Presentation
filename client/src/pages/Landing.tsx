import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Link, useLocation } from "wouter";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
  type Variants,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileDown,
  Layers,
  Maximize2,
  MousePointer2,
  Play,
  Type,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { SlideCanvas } from "@/components/slides/SlideCanvas";
import { Button } from "@/components/ui-kit/Button";
import { demoDecks } from "@/data/decks";
import { getTheme, slideThemes } from "@/data/themes";
import { cn } from "@/lib/utils";

const heroDeck = demoDecks[0];
const photoStories = [
  {
    image: "/images/decksy-coast.webp",
    alt: "Wybrzeże Cinque Terre i morze o zachodzie słońca",
    category: "STRATEGIA · 01",
    title: "Daj swojej historii szerszy horyzont.",
    size: "lg:col-span-6",
    aspect: "aspect-[4/3]",
  },
  {
    image: "/images/decksy-garden.webp",
    alt: "Elegancki ogród zaprojektowany wokół nowoczesnej architektury",
    category: "POMYSŁ · 02",
    title: "Pokaż, dokąd zmierzasz.",
    size: "lg:col-span-3",
    aspect: "aspect-[4/5]",
  },
  {
    image: "/images/decksy-mountains.webp",
    alt: "Górski szlak nad oceanem na wyspie",
    category: "WIZJA · 03",
    title: "Zmień slajd w punkt widzenia.",
    size: "lg:col-span-3",
    aspect: "aspect-[4/5]",
  },
];

function SectionLabel({
  index,
  children,
}: {
  index: string;
  children: ReactNode;
}) {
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
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );
    nodes.forEach(node => observer.observe(node));
    return () => observer.disconnect();
  }, []);
}

const heroStackVariants: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.08 },
  },
};

const heroItemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: "easeOut" },
  },
};

function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-ink/[0.08] bg-paper/85 backdrop-blur-xl">
      <div className="mx-auto flex h-[72px] max-w-[1320px] items-center justify-between px-5 sm:px-8">
        <Link href="/" aria-label="Decksy — strona główna">
          <Logo tone="light" />
        </Link>
        <nav className="hidden items-center gap-8 text-[13px] text-ink/55 md:flex">
          {[
            ["Możliwości", "#mozliwosci"],
            ["Galeria", "#galeria"],
            ["Motywy", "#motywy"],
            ["Jak to działa", "#jak-to-dziala"],
          ].map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="transition-colors hover:text-ink"
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link
            href="/app"
            className="hidden text-[13px] text-ink/55 transition-colors hover:text-ink sm:block"
          >
            Twoje projekty
          </Link>
          <Link href="/create">
            <Button variant="ink" size="sm" className="gap-1.5">
              Zacznij za darmo
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
      </div>
    </header>
  );
}

function HeroVisual() {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [themeId, setThemeId] = useState("editorial");
  const scene = photoStories[sceneIndex % photoStories.length];
  const theme = getTheme(themeId);
  const slides = heroDeck.slides.filter(slide =>
    ["section", "stats", "bullets"].includes(slide.layout)
  );
  const slide = slides[sceneIndex % slides.length];
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(
      () => setSceneIndex(value => (value + 1) % photoStories.length),
      6400
    );
    return () => window.clearInterval(timer);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, x: 56, y: 20, scale: 0.95, rotate: 1.5 }}
      animate={{ opacity: 1, x: 0, y: 0, scale: 1, rotate: 0 }}
      transition={{
        delay: 0.2,
        duration: 1.05,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative mx-auto w-full max-w-[600px] pb-7 pt-5"
    >
      <div className="pointer-events-none absolute -inset-x-8 inset-y-6 rounded-[48px] border border-ink/[0.07]" />
      <div className="pointer-events-none absolute -inset-x-14 inset-y-0 rounded-[56px] border border-ink/[0.045]" />
      <div className="relative z-0 mx-auto w-[88%] overflow-hidden rounded-[26px] border border-white/70 bg-[#d7d1c5] shadow-[0_32px_85px_-35px_rgba(10,11,13,0.48)] sm:w-[86%]">
        <div className="relative aspect-[1.12/1]">
          <AnimatePresence mode="wait">
            <motion.div
              key={scene.image}
              className="absolute inset-0"
              initial={{ opacity: 0, scale: 1.045 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.015 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            >
              <img
                src={scene.image}
                alt={scene.alt}
                className="h-full w-full object-cover"
                fetchPriority="high"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10" />
              <div className="absolute inset-x-6 bottom-8 text-white sm:inset-x-8 sm:bottom-10">
                <p className="mono-label text-[9px] text-white/75 sm:text-[10px]">
                  {scene.category}
                </p>
                <p className="mt-2 max-w-[365px] font-serif text-[35px] leading-[0.96] tracking-[-0.025em] sm:text-[46px]">
                  {scene.title}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="absolute inset-x-5 top-5 flex items-start justify-between sm:inset-x-7 sm:top-7">
            <span className="rounded-full border border-white/35 bg-black/10 px-3 py-1.5 font-mono text-[9px] uppercase tracking-[0.14em] text-white/85 backdrop-blur-sm">
              decksy / studio · 2026
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full border border-white/35 bg-black/10 text-white backdrop-blur-sm">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <div className="absolute bottom-4 right-5 flex items-center gap-1.5 sm:bottom-5 sm:right-7">
            {photoStories.map((item, index) => (
              <button
                key={item.image}
                type="button"
                aria-label={`Pokaż przykład ${index + 1}: ${item.title}`}
                aria-pressed={index === sceneIndex}
                onClick={() => setSceneIndex(index)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-500",
                  sceneIndex === index
                    ? "w-7 bg-white"
                    : "w-1.5 bg-white/60 hover:bg-white"
                )}
              />
            ))}
          </div>
        </div>
      </div>
      <motion.div
        initial={{ opacity: 0, y: 14, rotate: -3 }}
        animate={{ opacity: 1, y: 0, rotate: -3 }}
        transition={{ delay: 0.25, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="absolute bottom-[5px] left-0 z-10 w-[51%] overflow-hidden rounded-xl border border-white/50 bg-white shadow-[0_24px_65px_-24px_rgba(10,11,13,0.55)] sm:bottom-[15px] sm:left-2 sm:w-[47%]"
      >
        <div className="flex items-center justify-between px-3 py-2 sm:px-4 sm:py-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8ea84f]" />
            <span className="font-mono text-[8px] uppercase tracking-[0.14em] text-ink/50 sm:text-[9px]">
              Podgląd slajdu
            </span>
          </div>
          <span className="font-mono text-[8px] text-ink/40">
            0{(sceneIndex % slides.length) + 1} / 0{slides.length}
          </span>
        </div>
        <div className="overflow-hidden border-t border-ink/[0.08]">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${slide.id}-${themeId}`}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -5 }}
              transition={{ duration: 0.4 }}
            >
              <SlideCanvas
                slide={slide}
                theme={theme}
                page={{
                  index: sceneIndex % slides.length,
                  total: slides.length,
                }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.div>
      <motion.div
        animate={{ y: [0, -13, 0], rotate: [2, 4.4, 2] }}
        transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute right-0 top-0 z-10 hidden w-[29%] overflow-hidden rounded-[16px] border-[5px] border-paper shadow-[0_18px_40px_-20px_rgba(10,11,13,0.5)] sm:block"
      >
        <img
          src="/images/decksy-stilllife.webp"
          alt="Redakcyjna fotografia martwej natury w ciepłym świetle"
          className="aspect-[4/5] w-full object-cover"
          loading="lazy"
        />
        <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/55 to-transparent px-2 pb-2 pt-5 font-mono text-[8px] uppercase tracking-[0.13em] text-white/85">
          Selekcja zdjęć
        </span>
      </motion.div>
      <div className="absolute -right-1 bottom-0 z-20 hidden items-center gap-2 rounded-full border border-ink/10 bg-paper/95 px-3 py-2 shadow-lg backdrop-blur sm:flex">
        <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
          Motyw
        </span>
        <span
          className="h-2.5 w-2.5 rounded-full"
          style={{ backgroundColor: theme.accent }}
        />
        <span className="pr-0.5 text-[11px] font-medium">{theme.name}</span>
        <span className="ml-1 flex gap-1 border-l border-ink/10 pl-2">
          {slideThemes.slice(0, 4).map(item => (
            <button
              key={item.id}
              type="button"
              aria-label={`Motyw ${item.name}`}
              aria-pressed={item.id === themeId}
              onClick={() => setThemeId(item.id)}
              className={cn(
                "h-3 w-3 rounded-full transition-transform hover:scale-125",
                item.id === themeId && "ring-1 ring-ink ring-offset-1"
              )}
              style={{ backgroundColor: item.accent }}
            />
          ))}
        </span>
      </div>
    </motion.div>
  );
}

function Hero() {
  return (
    <motion.section
      initial="hidden"
      animate="show"
      variants={heroStackVariants}
      className="relative isolate overflow-hidden"
    >
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-40" />
      <div className="animate-drift pointer-events-none absolute -right-56 top-10 -z-10 h-[660px] w-[660px] rounded-full bg-[radial-gradient(circle,rgba(217,246,90,0.44),transparent_65%)] blur-3xl" />
      <div className="relative mx-auto grid max-w-[1320px] gap-9 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:pb-28 lg:pt-20">
        <div className="relative z-20 min-w-0">
          <motion.div
            variants={heroItemVariants}
            className="inline-flex items-center gap-2.5 rounded-full border border-ink/10 bg-white/65 px-3 py-1.5 shadow-sm shadow-ink/[0.025]"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lime-deep opacity-60" />
              <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-lime-deep" />
            </span>
            <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-ink/55 sm:text-[10px]">
              Mniej formatowania. Więcej pomysłu.
            </span>
          </motion.div>
          <motion.h1
            variants={heroItemVariants}
            className="display mt-7 max-w-[620px] text-[42px] leading-[0.96] sm:text-[58px] lg:text-[68px]"
          >
            Dobre pomysły zasługują na{" "}
            <em className="hero-underline font-serif font-normal text-ink/70">
              piękne
            </em>{" "}
            slajdy.
          </motion.h1>
          <motion.p
            variants={heroItemVariants}
            className="mt-6 max-w-[510px] text-[15.5px] leading-[1.75] text-ink/60 sm:text-[16.5px]"
          >
            Napisz, o czym chcesz opowiedzieć. Decksy pomoże ułożyć historię,
            dobierze styl i przygotuje prezentację, którą z przyjemnością
            pokażesz.
          </motion.p>
          <motion.div
            variants={heroItemVariants}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <Link href="/create">
              <Button
                variant="ink"
                size="lg"
                className="gap-2 shadow-[0_12px_26px_-16px_rgba(10,11,13,0.75)] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                Stwórz swoją prezentację
                <motion.span
                  animate={{ x: [0, 3, 0] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    repeatDelay: 2,
                  }}
                  className="inline-flex"
                >
                  <ArrowRight className="h-4 w-4" />
                </motion.span>
              </Button>
            </Link>
            <Link href={`/editor/${heroDeck.id}`}>
              <Button variant="outline" size="lg" className="gap-2 bg-white/45">
                <Play className="h-3.5 w-3.5" />
                Zobacz, jak działa
              </Button>
            </Link>
          </motion.div>
          <motion.div
            variants={heroItemVariants}
            className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11.5px] text-ink/50"
          >
            <span className="flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-[#829b3e]" /> Bez karty i
              rejestracji
            </span>
            <span className="h-1 w-1 rounded-full bg-ink/20" />
            <span>Działa od razu w przeglądarce</span>
          </motion.div>
          <motion.div
            variants={heroItemVariants}
            className="mt-11 grid max-w-[440px] grid-cols-3 border-t border-ink/10 pt-5"
          >
            {[
              ["8", "układów slajdów"],
              ["6", "gotowych motywów"],
              ["1", "miejsce na pomysł"],
            ].map(([value, label], index) => (
              <div
                key={label}
                className={
                  index > 0 ? "border-l border-ink/10 pl-4 sm:pl-6" : ""
                }
              >
                <p className="font-display text-[25px] tracking-[-0.05em] sm:text-[28px]">
                  {value}
                </p>
                <p className="mt-0.5 text-[10px] text-ink/45 sm:text-[11px]">
                  {label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
        <motion.div
          variants={heroItemVariants}
          className="relative z-10 lg:pl-1"
        >
          <HeroVisual />
        </motion.div>
      </div>
    </motion.section>
  );
}

function ProcessTicker() {
  const steps = ["POMYSŁ", "NARRACJA", "STYL", "TWOJE SLAJDY"];
  return (
    <section className="overflow-hidden border-y border-white/10 bg-ink text-paper">
      <p className="sr-only">
        Od pomysłu, przez narrację i styl, do własnych slajdów.
      </p>
      <div className="animate-marquee flex w-max" aria-hidden="true">
        {[0, 1].map(copy => (
          <div
            key={copy}
            className="flex shrink-0 items-center gap-7 px-5 py-4 sm:gap-10 sm:px-8"
          >
            {steps.map(step => (
              <span
                key={`${copy}-${step}`}
                className="flex items-center gap-7 whitespace-nowrap font-mono text-[9px] uppercase tracking-[0.2em] text-paper/70 sm:gap-10 sm:text-[10px]"
              >
                {step}
                <span className="h-1.5 w-1.5 rotate-45 bg-lime" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

const filmBeats = [
  {
    label: "01 — ZACZNIJ OD POMYSŁU",
    title: "Najpierw jest myśl.",
    description: "Jedno zdanie, które warto zamienić w opowieść.",
    start: 0,
    peak: 0.035,
    fade: 0.29,
    end: 0.39,
  },
  {
    label: "02 — NADAJ JEJ RYTM",
    title: "Potem pojawia się kierunek.",
    description: "Każdy kolejny slajd prowadzi tam, gdzie trzeba.",
    start: 0.27,
    peak: 0.38,
    fade: 0.61,
    end: 0.73,
  },
  {
    label: "03 — POKAŻ TO PO SWOJEMU",
    title: "A na końcu — historia, która zostaje.",
    description: "Z Twoim tonem, Twoim kadrem i Twoim pomysłem.",
    start: 0.61,
    peak: 0.73,
    fade: 0.9,
    end: 1,
  },
];

function FilmFrame({
  progress,
  index,
}: {
  progress: MotionValue<number>;
  index: number;
}) {
  const beat = filmBeats[index];
  const opacity = useTransform(
    progress,
    [beat.start, beat.peak, beat.fade, beat.end],
    index === 0 ? [1, 1, 1, 0] : index === 2 ? [0, 1, 1, 1] : [0, 1, 1, 0]
  );
  const scale = useTransform(progress, [beat.start, beat.end], [1.02, 1.16]);
  const imageY = useTransform(progress, [beat.start, beat.end], [10, -34]);
  const textY = useTransform(
    progress,
    [beat.start, beat.peak, beat.fade, beat.end],
    [26, 0, 0, -12]
  );
  const canSpin = useTransform(progress, [0, 0.34], [-18, 390]);
  const cityRise = useTransform(progress, [0.31, 0.66], [120, 0]);
  const walkerX = useTransform(progress, [0.63, 1], [-160, 300]);
  const thoughtOne = useTransform(progress, [0.69, 0.74], [0, 1]);
  const thoughtTwo = useTransform(progress, [0.77, 0.83], [0, 1]);
  const thoughtThree = useTransform(progress, [0.86, 0.92], [0, 1]);

  return (
    <motion.div
      className="absolute inset-0 overflow-hidden"
      style={{ opacity }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_65%_35%,#444436_0%,#171916_47%,#101110_100%)]" />
      <div className="absolute inset-0 opacity-[0.14]" style={{ backgroundImage: "linear-gradient(rgba(255,255,255,.14) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.14) 1px, transparent 1px)", backgroundSize: "72px 72px", maskImage: "radial-gradient(ellipse at center, black, transparent 80%)" }} />
      {index === 0 && (
        <div className="absolute inset-0 flex items-center justify-center" style={{ perspective: "1100px" }}>
          <motion.div style={{ rotateY: canSpin, rotateZ: useTransform(progress, [0, 0.34], [-7, 9]) }} className="relative h-[min(52svh,390px)] w-[min(29vw,210px)] min-w-[150px] rounded-[30px] border border-white/55 bg-[linear-gradient(90deg,#8a8b82_0%,#f3f0df_18%,#c8c7ba_38%,#f8f5e6_60%,#86877f_100%)] shadow-[0_42px_100px_-35px_rgba(0,0,0,.8)]">
            <div className="absolute -top-2 left-[7%] h-4 w-[86%] rounded-[50%] border border-white/50 bg-[linear-gradient(#f5f3e9,#878a85)]" />
            <div className="absolute top-[9%] left-1/2 h-[5px] w-10 -translate-x-1/2 rounded-full border border-black/30 bg-[#77786f]" />
            <div className="absolute inset-x-0 top-[34%] border-y border-black/15 bg-[#d9f65a] py-5 text-center text-ink shadow-lg">
              <div className="font-mono text-[9px] tracking-[.3em]">DECKSY</div>
              <div className="mt-1 font-serif text-4xl leading-none">idea</div>
              <div className="mt-2 font-mono text-[8px] tracking-[.2em]">SPARK / 01</div>
            </div>
            <div className="absolute bottom-2 left-[7%] h-4 w-[86%] rounded-[50%] border border-white/40 bg-gradient-to-b from-[#c8c7ba] to-[#77786f]" />
          </motion.div>
          {[
            ["POMYSŁ", "left-[12%] top-[27%]", 0.08],
            ["ENERGIA", "right-[12%] top-[34%]", 0.17],
            ["HISTORIA", "right-[16%] bottom-[24%]", 0.26],
          ].map(([label, position, at]) => (
            <motion.span key={label} style={{ opacity: useTransform(progress, [Number(at), Number(at) + 0.05], [0, 1]), y: useTransform(progress, [Number(at), Number(at) + 0.08], [24, 0]) }} className={`absolute ${position} rounded-full border border-white/25 bg-white/10 px-4 py-2 font-mono text-[10px] tracking-[.18em] text-white backdrop-blur-sm`}>{label}</motion.span>
          ))}
        </div>
      )}
      {index === 1 && (
        <div className="absolute inset-x-0 bottom-[16%] flex h-[54%] items-end justify-center gap-2 overflow-hidden px-6 sm:gap-4" aria-hidden="true">
          {[
            { h: "48%", w: "19%", roof: "#bd774b" },
            { h: "76%", w: "22%", roof: "#d7a16e" },
            { h: "60%", w: "18%", roof: "#8eaa8c" },
            { h: "90%", w: "20%", roof: "#d9f65a" },
            { h: "65%", w: "18%", roof: "#b47765" },
          ].map((house, houseIndex) => (
            <motion.div key={houseIndex} style={{ height: house.h, width: house.w, y: cityRise, backgroundColor: "#22241f" }} className="relative flex shrink-0 flex-col items-center justify-evenly border-x border-t border-white/15 shadow-2xl">
              <div className="absolute -top-3 h-3 w-[112%]" style={{ backgroundColor: house.roof, clipPath: "polygon(50% 0,100% 100%,0 100%)" }} />
              {[0, 1, 2].map(window => <div key={window} className="h-3 w-3 rounded-sm bg-[#f6d991] shadow-[0_0_18px_#f6d991] sm:h-5 sm:w-5" />)}
            </motion.div>
          ))}
          <motion.span style={{ opacity: useTransform(progress, [0.4, 0.47], [0, 1]), y: useTransform(progress, [0.4, 0.48], [22, 0]) }} className="absolute left-[12%] top-0 rounded-full bg-[#d9f65a] px-4 py-2 font-mono text-[9px] tracking-[.16em] text-ink">PLAN</motion.span>
          <motion.span style={{ opacity: useTransform(progress, [0.49, 0.56], [0, 1]), y: useTransform(progress, [0.49, 0.57], [22, 0]) }} className="absolute right-[12%] top-[12%] rounded-full border border-white/35 bg-white/10 px-4 py-2 font-mono text-[9px] tracking-[.16em] text-white backdrop-blur-sm">PERSPEKTYWA</motion.span>
        </div>
      )}
      {index === 2 && (
        <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute inset-x-0 bottom-[16%] h-px bg-white/30" />
          <motion.svg viewBox="0 0 200 300" className="absolute bottom-[16%] left-1/2 h-[52%] w-[150px] -translate-x-1/2" style={{ x: walkerX }} fill="none" stroke="#d9f65a" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="100" cy="38" r="22" fill="#d9f65a" stroke="none" />
            <path d="M100 65 L100 155 M100 85 L64 122 M100 85 L136 112" strokeWidth="14" />
            <motion.path d="M100 155 L66 226 L44 278" strokeWidth="14" style={{ rotate: useTransform(progress, [0.65, 1], [-12, 15]), transformOrigin: "100px 155px" }} />
            <motion.path d="M100 155 L132 224 L158 270" strokeWidth="14" style={{ rotate: useTransform(progress, [0.65, 1], [14, -14]), transformOrigin: "100px 155px" }} />
          </motion.svg>
          {["A CO, GDYBY…", "JEDEN KROK", "NOWA HISTORIA"].map((thought, thoughtIndex) => (
            <motion.div key={thought} style={{ opacity: [thoughtOne, thoughtTwo, thoughtThree][thoughtIndex], y: useTransform(progress, [0.7 + thoughtIndex * 0.08, 0.8 + thoughtIndex * 0.08], [34, -12]), x: useTransform(progress, [0.7, 1], [0, thoughtIndex * 34]) }} className={`absolute left-1/2 rounded-[22px] border border-white/20 bg-white/10 px-4 py-3 font-mono text-[9px] tracking-[.12em] text-white backdrop-blur-md ${thoughtIndex === 0 ? "top-[18%]" : thoughtIndex === 1 ? "top-[31%]" : "top-[12%]"}`}>{thought}</motion.div>
          ))}
        </div>
      )}
      <motion.div
        className="absolute inset-x-6 bottom-[16%] max-w-[760px] text-white sm:inset-x-12 lg:inset-x-20"
        style={{ y: textY }}
      >
        <p className="font-mono text-[9px] uppercase tracking-[0.22em] text-white/70 sm:text-[10px]">
          {beat.label}
        </p>
        <h2 className="mt-4 max-w-[760px] font-serif text-[40px] leading-[0.98] tracking-[-0.035em] sm:text-[58px] lg:text-[76px]">
          {beat.title}
        </h2>
        <p className="mt-4 max-w-[430px] text-[13px] leading-relaxed text-white/75 sm:text-[15px]">
          {beat.description}
        </p>
      </motion.div>
      <span className="absolute right-6 top-6 font-mono text-[9px] uppercase tracking-[0.18em] text-white/55 sm:right-12 sm:top-8">
        {`DECKSY — FILM 0${index + 1} / 03`}
      </span>
    </motion.div>
  );
}

function CinematicSequence() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  if (shouldReduceMotion) {
    return (
      <section
        aria-label="Trzy kadry tworzenia prezentacji"
        className="grid gap-px bg-ink sm:grid-cols-3"
      >
        {filmBeats.map((beat, index) => (
          <article
            key={beat.label}
            className="relative min-h-[340px] overflow-hidden"
          >
            <img
              src={photoStories[index].image}
              alt={photoStories[index].alt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />
            <div className="absolute inset-x-5 bottom-6 text-white sm:inset-x-6">
              <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/70">
                {beat.label}
              </p>
              <h2 className="mt-3 font-serif text-[30px] leading-none">
                {beat.title}
              </h2>
              <p className="mt-2 text-[12px] text-white/70">
                {beat.description}
              </p>
            </div>
          </article>
        ))}
      </section>
    );
  }

  return (
    <section
      ref={sectionRef}
      aria-label="Przewijana historia Decksy"
      className="relative h-[290svh] bg-ink"
    >
      <p className="sr-only">
        Trzy sceny: najpierw pojawia się pomysł, potem znajduje kierunek, a na
        końcu staje się historią, która zostaje.
      </p>
      <div className="sticky top-[72px] h-[calc(100svh-72px)] min-h-[430px] overflow-hidden bg-ink text-white">
        {filmBeats.map((beat, index) => (
          <FilmFrame
            key={beat.label}
            progress={scrollYProgress}
            index={index}
          />
        ))}
        <div className="absolute bottom-6 right-6 z-10 flex items-center gap-3 sm:bottom-10 sm:right-12">
          <span className="font-mono text-[8px] uppercase tracking-[0.16em] text-white/50 sm:text-[9px]">
            Przewijaj
          </span>
          <div className="h-16 w-px overflow-hidden bg-white/25 sm:h-20">
            <motion.div
              className="h-full w-full origin-top bg-lime"
              style={{ scaleY: progressScale }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PhotoGallery() {
  return (
    <section id="galeria" className="border-y border-ink/[0.08] bg-[#f0ecdf]">
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="01">Zobacz możliwości</SectionLabel>
            <h2 className="display mt-5 max-w-[680px] text-[37px] leading-[1.02] sm:text-[49px]">
              Twoja prezentacja.{" "}
              <span className="font-serif font-normal italic">
                Twój punkt widzenia.
              </span>
            </h2>
          </div>
          <p className="max-w-[340px] text-[13.5px] leading-[1.7] text-ink/55">
            Dobre kadry, dużo oddechu i jeden pomysł na slajd. Tak zaczyna się
            historia, którą chce się śledzić.
          </p>
        </div>
        <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-12 lg:gap-6">
          {photoStories.map((story, index) => (
            <article
              key={story.image}
              style={{ transitionDelay: `${index * 110}ms` }}
              className={cn(
                "reveal group min-w-0",
                story.size,
                index === 0 ? "lg:mt-10" : index === 1 ? "lg:mt-0" : "lg:mt-16"
              )}
            >
              <div
                className={cn(
                  "relative overflow-hidden rounded-[20px] bg-[#d8d2c7]",
                  story.aspect
                )}
              >
                <img
                  src={story.image}
                  alt={story.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5 transition-opacity duration-500 group-hover:from-black/60" />
                <span className="absolute left-4 top-4 rounded-full border border-white/35 bg-black/10 px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.15em] text-white/85 backdrop-blur-sm">
                  {story.category}
                </span>
                <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3 text-white sm:inset-x-6 sm:bottom-6">
                  <p className="max-w-[300px] font-serif text-[24px] leading-[1.06] sm:text-[27px]">
                    {story.title}
                  </p>
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-white/40 transition-all duration-300 group-hover:-translate-y-1 group-hover:rotate-45 group-hover:bg-white group-hover:text-ink">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[10px] text-ink/40">
                Fotografia Unsplash · przykładowy motyw prezentacji
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Capabilities() {
  return (
    <section
      id="mozliwosci"
      className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="reveal max-w-[720px]">
        <SectionLabel index="02">Mniej pustej strony</SectionLabel>
        <h2 className="display mt-5 text-[38px] leading-[1.02] sm:text-[50px]">
          Dopracowana historia — od pierwszego zdania.
        </h2>
        <p className="mt-5 max-w-[560px] text-[15px] leading-[1.75] text-ink/60">
          Zacznij od pomysłu, nie od formatowania. Decksy pomaga rozwinąć wątek,
          a później zostawia Ci pełną swobodę dopracowania każdego slajdu.
        </p>
      </div>
      <div className="mt-11 grid gap-4 md:grid-cols-6">
        <div className="reveal group relative overflow-hidden rounded-[20px] border border-ink/10 bg-[#fffdf7] p-6 md:col-span-4 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mono-label text-ink/40">01 / Narracja</p>
              <h3 className="mt-2 font-display text-[23px] tracking-[-0.03em] sm:text-[25px]">
                Historia zamiast stosu slajdów
              </h3>
            </div>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 bg-paper">
              <Layers className="h-4 w-4" />
            </span>
          </div>
          <p className="mt-3 max-w-[440px] text-[13.5px] leading-[1.65] text-ink/55">
            Ułóż logiczną kolejność, zobacz szkic opowieści i zdecyduj, co warto
            podkreślić, zanim zaczniesz dopieszczać detale.
          </p>
          <div className="mt-6 rounded-xl border border-ink/10 bg-white/70 p-3">
            {[
              ["01", "Wprowadzenie i temat", true],
              ["02", "Główna myśl", false],
              ["03", "Kontekst i argumenty", false],
              ["04", "Wniosek i następny krok", false],
            ].map(([num, label, active]) => (
              <div
                key={num as string}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-2.5 py-2",
                  active ? "bg-ink text-paper" : "text-ink/65"
                )}
              >
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    active ? "text-lime" : "text-ink/35"
                  )}
                >
                  {num}
                </span>
                <span className="text-[12px]">{label}</span>
                {active && <Check className="ml-auto h-3.5 w-3.5 text-lime" />}
              </div>
            ))}
          </div>
        </div>
        <div className="reveal overflow-hidden rounded-[20px] border border-ink/10 bg-ink p-6 text-paper md:col-span-2 sm:p-7">
          <p className="mono-label text-paper/40">02 / Charakter</p>
          <h3 className="mt-2 font-display text-[23px] leading-tight tracking-[-0.03em]">
            Typografia robi nastrój
          </h3>
          <div className="mt-7 flex items-baseline gap-3">
            <span className="font-serif text-[72px] leading-none text-lime">
              Aa
            </span>
            <div className="space-y-1 pb-2 text-[10.5px] text-paper/50">
              <p>Instrument Serif</p>
              <p>Bricolage Grotesque</p>
              <p>JetBrains Mono</p>
            </div>
          </div>
          <div className="mt-6 flex gap-1.5">
            {slideThemes.map(theme => (
              <span
                key={theme.id}
                className="h-5 flex-1 rounded-sm"
                style={{ background: theme.accent }}
              />
            ))}
          </div>
          <p className="mt-4 text-[12px] leading-relaxed text-paper/50">
            Zmień motyw. Zachowaj rytm. Nadaj slajdom własny ton.
          </p>
        </div>
        <div className="reveal rounded-[20px] border border-ink/10 bg-[#fffdf7] p-6 md:col-span-2 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mono-label text-ink/40">03 / Edycja</p>
              <h3 className="mt-2 font-display text-[22px] leading-tight tracking-[-0.03em]">
                Poprawiasz tam, gdzie widzisz
              </h3>
            </div>
            <MousePointer2 className="h-4 w-4 shrink-0 text-ink/40" />
          </div>
          <div className="mt-6 rounded-lg border border-dashed border-ink/25 bg-white/60 p-3.5">
            <p className="text-[13px] leading-snug">
              Dobry slajd ma <span className="bg-lime px-1">jedną myśl</span> i
              miejsce, by wybrzmiała.
            </p>
            <div className="mt-2 flex items-center gap-2">
              <span className="h-3 w-px animate-pulse bg-ink" />
              <div className="flex gap-2 rounded border border-ink/10 bg-white px-2 py-1 text-[9px] text-ink/50">
                <span className="font-semibold">B</span>
                <span className="italic">I</span>
                <span>H1</span>
              </div>
            </div>
          </div>
        </div>
        <div className="reveal relative overflow-hidden rounded-[20px] border border-ink/10 bg-[#fffdf7] p-6 md:col-span-4 sm:p-7">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="mono-label text-ink/40">04 / Na scenę</p>
              <h3 className="mt-2 font-display text-[22px] tracking-[-0.03em]">
                Cały ekran należy do Twojej historii
              </h3>
            </div>
            <Maximize2 className="h-4 w-4 shrink-0 text-ink/40" />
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
              <div className="mt-4 flex items-center justify-between gap-3">
                <p className="max-w-[220px] text-[12px] leading-snug text-paper/70">
                  Jeden slajd, jedna myśl. Reszta to tło.
                </p>
                <div className="flex gap-1">
                  {["←", "→"].map(key => (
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
            <div className="flex flex-row gap-2 sm:flex-col">
              {[
                { icon: FileDown, label: "PDF" },
                { icon: Type, label: "PPTX" },
                { icon: Maximize2, label: "Pełny ekran" },
              ].map(item => (
                <span
                  key={item.label}
                  className="flex items-center gap-2 rounded-lg border border-ink/10 bg-white/70 px-3 py-2 text-[11px] text-ink/60"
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
      title: "Opowiedz o pomyśle",
      text: "Napisz, o czym jest prezentacja. Dobierz odbiorcę i ton.",
    },
    {
      n: "02",
      title: "Wybierz swój styl",
      text: "Zobacz propozycję narracji. Wybierz motyw i układ, który pasuje.",
    },
    {
      n: "03",
      title: "Dopracuj i pokaż",
      text: "Edytuj tekst, ułóż slajdy i przejdź do trybu prezentacji.",
    },
  ];
  return (
    <section
      id="jak-to-dziala"
      className="border-y border-ink/[0.08] bg-[#f0ecdf]"
    >
      <div className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
        <div className="reveal flex flex-wrap items-end justify-between gap-6">
          <div>
            <SectionLabel index="03">Jak to działa</SectionLabel>
            <h2 className="display mt-5 text-[38px] leading-[1.02] sm:text-[50px]">
              Trzy kroki. Żadnej pustej strony.
            </h2>
          </div>
          <Link href="/create">
            <Button variant="outline" className="gap-2 bg-white/40">
              Otwórz kreator
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Button>
          </Link>
        </div>
        <div className="mt-11 grid gap-px overflow-hidden rounded-[20px] border border-ink/10 bg-ink/10 md:grid-cols-3">
          {steps.map(step => (
            <div
              key={step.n}
              className="reveal group bg-paper p-7 transition-colors duration-300 hover:bg-[#fffdf7] sm:p-8"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[54px] leading-none tracking-[-0.05em] text-ink/20 transition-colors group-hover:text-ink/40">
                  {step.n}
                </span>
                <ArrowUpRight className="h-4 w-4 text-ink/25 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ink" />
              </div>
              <h3 className="mt-8 font-display text-[23px] tracking-[-0.03em]">
                {step.title}
              </h3>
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
  const [themeId, setThemeId] = useState("editorial");
  const [slideIndex, setSlideIndex] = useState(1);
  const theme = getTheme(themeId);
  const slides = useMemo(
    () => heroDeck.slides.filter(slide => slide.layout !== "quote"),
    []
  );
  const slide = slides[slideIndex % slides.length];
  return (
    <section
      id="motywy"
      className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24"
    >
      <div className="reveal max-w-[720px]">
        <SectionLabel index="04">Wybierz swój nastrój</SectionLabel>
        <h2 className="display mt-5 text-[38px] leading-[1.02] sm:text-[50px]">
          Jedna historia. Sześć osobowości.
        </h2>
        <p className="mt-5 max-w-[560px] text-[15px] leading-[1.75] text-ink/60">
          Motyw to coś więcej niż paleta. To sposób, w jaki prezentacja brzmi —
          od spokojnej elegancji po odważny kontrast.
        </p>
      </div>
      <div className="reveal mt-10 overflow-hidden rounded-[26px] bg-ink p-4 shadow-[0_34px_90px_-55px_rgba(10,11,13,0.6)] sm:p-6 lg:p-8">
        <div className="flex flex-wrap items-center gap-2">
          {slideThemes.map(item => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === themeId}
              onClick={() => setThemeId(item.id)}
              className={cn(
                "flex items-center gap-2 rounded-full border px-3.5 py-2 text-[11.5px] transition-all",
                item.id === themeId
                  ? "border-lime/60 bg-lime/10 text-lime"
                  : "border-white/10 text-paper/50 hover:border-white/25 hover:text-paper/80"
              )}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ background: item.accent }}
              />
              {item.name}
            </button>
          ))}
        </div>
        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_300px] lg:gap-6">
          <div className="overflow-hidden rounded-xl border border-white/10 shadow-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={`${themeId}-${slide.id}`}
                initial={{ opacity: 0, scale: 0.985 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              >
                <SlideCanvas
                  slide={slide}
                  theme={theme}
                  page={{ index: slideIndex, total: slides.length }}
                />
              </motion.div>
            </AnimatePresence>
          </div>
          <div className="flex flex-col justify-between rounded-xl border border-white/[0.08] bg-white/[0.035] p-5 sm:p-6">
            <div>
              <p className="mono-label text-paper/35">Wybrany motyw</p>
              <h3 className="mt-2 font-display text-[26px] tracking-[-0.03em] text-paper">
                {theme.name}
              </h3>
              <p className="mt-1 text-[12px] text-paper/45">{theme.tagline}</p>
              <div className="mt-5 grid grid-cols-4 gap-1.5">
                {[theme.bg, theme.ink, theme.accent, theme.surface].map(
                  color => (
                    <div key={color}>
                      <div
                        className="h-10 rounded border border-white/10"
                        style={{ background: color }}
                      />
                      <span className="mt-1 block font-mono text-[8px] uppercase text-paper/35">
                        {color.replace("#", "")}
                      </span>
                    </div>
                  )
                )}
              </div>
              <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-[11.5px]">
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
                type="button"
                onClick={() =>
                  setSlideIndex(value => (value + 1) % slides.length)
                }
                className="flex-1 rounded-full border border-white/15 py-2 text-[11.5px] text-paper/70 transition-colors hover:border-white/35 hover:text-paper"
              >
                Następny slajd
              </button>
              <Link href="/create">
                <Button
                  variant="lime"
                  size="sm"
                  className="h-9 px-4 text-[11.5px]"
                >
                  Użyj motywu
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Manifesto() {
  return (
    <section id="zespoly" className="border-y border-ink/[0.08] bg-[#f0ecdf]">
      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-20 sm:px-8 sm:py-24 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div className="reveal">
          <SectionLabel index="05">Zasada dobrego slajdu</SectionLabel>
          <blockquote className="mt-6 max-w-[730px] font-serif text-[34px] leading-[1.15] tracking-[-0.02em] sm:text-[46px]">
            „Mniej slajdów do przeklikania. Więcej pomysłu, który zostaje po
            spotkaniu.”
          </blockquote>
          <p className="mt-6 max-w-[500px] text-[13.5px] leading-[1.7] text-ink/55">
            Decksy to narzędzie demonstracyjne do układania prezentacji.
            Przykładowe projekty działają w przeglądarce — zacznij od własnego
            tematu.
          </p>
        </div>
        <div className="reveal grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-ink/10 bg-ink/10">
          {[
            ["8", "układów do różnych myśli"],
            ["6", "motywów do wyboru"],
            ["1", "historia, nie stos slajdów"],
            ["0", "pustych kart na start"],
          ].map(([value, label]) => (
            <div key={label} className="bg-paper p-5 sm:p-6">
              <p className="font-display text-[30px] tracking-[-0.05em]">
                {value}
              </p>
              <p className="mt-1 max-w-[150px] text-[11.5px] leading-snug text-ink/50">
                {label}
              </p>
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
    <section className="mx-auto max-w-[1320px] px-5 py-20 sm:px-8 sm:py-24">
      <div className="reveal relative overflow-hidden rounded-[26px] bg-lime p-7 sm:p-11 lg:p-12">
        <div className="pointer-events-none absolute -right-16 -top-20 h-[300px] w-[300px] rounded-full border border-ink/15" />
        <div className="pointer-events-none absolute -bottom-32 right-[24%] h-[250px] w-[250px] rounded-full border border-ink/10" />
        <div className="relative grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <p className="mono-label text-ink/50">
              Twój pomysł. Twój początek.
            </p>
            <h2 className="display mt-4 max-w-[560px] text-[36px] leading-[1] sm:text-[46px]">
              Jedno zdanie wystarczy, żeby ruszyć.
            </h2>
          </div>
          <form
            onSubmit={event => {
              event.preventDefault();
              navigate(
                `/create${topic.trim() ? `?topic=${encodeURIComponent(topic.trim())}` : ""}`
              );
            }}
            className="rounded-2xl border border-ink/15 bg-paper/90 p-3 shadow-[0_20px_50px_-35px_rgba(10,11,13,0.45)] backdrop-blur"
          >
            <label
              className="mono-label block px-2 pb-2 text-ink/40"
              htmlFor="cta-topic"
            >
              O czym chcesz opowiedzieć?
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="cta-topic"
                value={topic}
                onChange={event => setTopic(event.target.value)}
                placeholder="np. nowa strategia produktu"
                className="h-11 w-full rounded-full border border-ink/15 bg-white px-4 text-[13px] outline-none transition-colors placeholder:text-ink/30 focus:border-ink/50"
              />
              <Button
                type="submit"
                variant="ink"
                className="h-11 shrink-0 gap-1.5 px-5"
              >
                Ułóż prezentację
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
            <p className="mt-2.5 px-2 text-[10.5px] text-ink/40">
              Demo Decksy · bez konta · zapis w przeglądarce
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const columns = [
    {
      title: "Produkt",
      links: [
        ["Kreator", "/create"],
        ["Twoje projekty", "/app"],
        ["Przykładowy edytor", `/editor/${heroDeck.id}`],
        ["Tryb prezentacji", `/present/${heroDeck.id}`],
      ],
    },
    {
      title: "Odkrywaj",
      links: [
        ["Galeria", "#galeria"],
        ["Możliwości", "#mozliwosci"],
        ["Motywy", "#motywy"],
        ["Jak to działa", "#jak-to-dziala"],
      ],
    },
    {
      title: "Decksy",
      links: [
        ["Przykładowy projekt", `/editor/${heroDeck.id}`],
        ["Zacznij od pomysłu", "/create"],
      ],
    },
  ];
  return (
    <footer className="border-t border-ink/10 bg-paper-2/55">
      <div className="mx-auto max-w-[1320px] px-5 py-12 sm:px-8 sm:py-14">
        <div className="grid gap-9 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo tone="light" />
            <p className="mt-4 max-w-[270px] text-[12px] leading-[1.7] text-ink/50">
              Studio prezentacji dla ludzi, którzy mają coś do powiedzenia — bez
              całego wieczoru spędzonego na formatowaniu.
            </p>
          </div>
          {columns.map(column => (
            <div key={column.title}>
              <p className="mono-label text-ink/35">{column.title}</p>
              <ul className="mt-3 space-y-2">
                {column.links.map(([label, href]) => (
                  <li key={label}>
                    <Link
                      href={href}
                      className="text-[12.5px] text-ink/60 transition-colors hover:text-ink"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 flex flex-col gap-3 border-t border-ink/10 pt-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[10.5px] text-ink/40">
            © 2026 Decksy · demonstracyjny interfejs prezentacji z AI.
          </p>
          <p className="text-[10.5px] text-ink/40">
            Zdjęcia przykładowe: Unsplash · PL
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Landing() {
  useReveal();
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-paper text-ink">
        <Nav />
        <main>
          <Hero />
          <CinematicSequence />
          <ProcessTicker />
          <PhotoGallery />
          <Capabilities />
          <Steps />
          <ThemeShowcase />
          <Manifesto />
          <CtaBand />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
