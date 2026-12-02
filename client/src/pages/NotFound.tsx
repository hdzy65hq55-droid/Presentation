import { useEffect } from "react";
import { useLocation } from "wouter";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui-kit/Button";

// Hosting answers this path with HTTP 404 while still serving the app.
const NOT_FOUND_PATH = "/404";

export default function NotFound() {
  const [, setLocation] = useLocation();

  useEffect(() => {
    const robots = document.createElement("meta");
    robots.name = "robots";
    robots.content = "noindex";
    document.head.appendChild(robots);

    if (window.location.pathname.replace(/\/$/, "") !== NOT_FOUND_PATH) {
      window.location.replace(NOT_FOUND_PATH);
    }

    return () => robots.remove();
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-paper px-6 text-center text-ink">
      <div className="pointer-events-none absolute inset-0 grid-lines opacity-50" />
      <div className="pointer-events-none absolute -right-24 top-0 h-[380px] w-[380px] rounded-full bg-[radial-gradient(circle,rgba(217,246,90,0.5),transparent_65%)] blur-2xl" />

      <div className="relative">
        <Logo tone="light" />
        <p className="mono-label mt-12 text-ink/35">404 — poza scenariuszem</p>
        <h1 className="display mx-auto mt-4 max-w-[620px] text-[42px] leading-[0.98] sm:text-[62px]">
          Ten slajd nie trafił do prezentacji.
        </h1>
        <p className="mx-auto mt-5 max-w-[380px] text-[13.5px] leading-relaxed text-ink/50">
          Adres jest nieaktualny albo strona została przeniesiona. Wróć do
          biblioteki i zacznij od miejsca, które istnieje.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
          <Button
            variant="ink"
            className="gap-2"
            onClick={() => setLocation("/")}
          >
            <ArrowLeft className="h-4 w-4" />
            Strona główna
          </Button>
          <Button
            variant="outline"
            className="gap-2"
            onClick={() => setLocation("/app")}
          >
            Biblioteka decków
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <p className="mt-16 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/25">
          decksy / 404
        </p>
      </div>
    </div>
  );
}
