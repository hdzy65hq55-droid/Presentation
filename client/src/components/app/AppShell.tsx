import { useState, type ReactNode } from "react";
import { Link, useSearchParams } from "wouter";
import {
  ArrowUpRight,
  Clock3,
  LayoutGrid,
  Menu,
  Plus,
  Shapes,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Button } from "@/components/ui-kit/Button";
import { useDecks } from "@/store/decks";
import { cn } from "@/lib/utils";

const navItems = [
  { key: "all", label: "Prezentacje", icon: LayoutGrid, href: "/app" },
  { key: "szablony", label: "Szablony", icon: Shapes, href: "/app?view=szablony" },
  { key: "ostatnie", label: "Ostatnie", icon: Clock3, href: "/app?view=ostatnie" },
  { key: "ulubione", label: "Ulubione", icon: Star, href: "/app?view=ulubione" },
];

export function AppShell({ children }: { children: ReactNode }) {
  const [searchParams] = useSearchParams();
  const [open, setOpen] = useState(false);
  const { decks } = useDecks();

  const view = searchParams.get("view") ?? "all";
  const recent = decks.slice(0, 3);

  const nav = (
    <div className="flex h-full flex-col">
      <div className="px-5 pt-6">
        <Link href="/" className="inline-flex">
          <Logo />
        </Link>
      </div>

      <div className="px-4 pt-7">
        <Link href="/create">
          <Button variant="lime" className="h-11 w-full justify-start gap-2.5 px-4 text-sm">
            <Plus className="h-4 w-4" strokeWidth={2.4} />
            Nowa prezentacja
            <span className="ml-auto rounded border border-ink/15 px-1.5 py-0.5 font-mono text-[10px] text-ink/50">
              N
            </span>
          </Button>
        </Link>
      </div>

      <nav className="mt-7 px-3">
        <p className="px-2 pb-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
          Przestrzeń
        </p>
        {navItems.map((item) => {
          const active = view === item.key || (item.key === "all" && view === "all");
          const Icon = item.icon;
          return (
            <Link
              key={item.key}
              href={item.href}
              onClick={() => setOpen(false)}
              className={cn(
                "group mb-0.5 flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-[13.5px] transition-colors",
                active
                  ? "bg-white/[0.07] text-paper"
                  : "text-white/55 hover:bg-white/[0.04] hover:text-white/90",
              )}
            >
              <Icon
                className={cn("h-[17px] w-[17px]", active ? "text-lime" : "text-white/40")}
                strokeWidth={1.8}
              />
              {item.label}
              {item.key === "ulubione" && (
                <span className="ml-auto font-mono text-[10px] text-white/30">
                  {decks.filter((deck) => deck.starred).length}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="mt-7 min-h-0 flex-1 px-3">
        <div className="flex items-center justify-between px-2 pb-2">
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-white/30">
            Ostatnio edytowane
          </p>
        </div>
        <div className="space-y-0.5">
          {recent.map((deck) => (
            <Link
              key={deck.id}
              href={`/editor/${deck.id}`}
              onClick={() => setOpen(false)}
              className="group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-[13px] text-white/55 transition-colors hover:bg-white/[0.04] hover:text-white/90"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-white/20 group-hover:bg-lime" />
              <span className="truncate">{deck.title}</span>
              <ArrowUpRight className="ml-auto h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-60" />
            </Link>
          ))}
        </div>
      </div>

      <div className="p-3">
        <div className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-3.5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/40">
              Plan Free
            </span>
            <Sparkles className="h-3.5 w-3.5 text-lime" />
          </div>
          <p className="mt-2 text-[13px] text-white/80">3 z 5 prezentacji</p>
          <div className="mt-2.5 h-1 w-full overflow-hidden rounded-full bg-white/10">
            <div className="h-full w-[60%] rounded-full bg-lime" />
          </div>
          <button className="mt-3 text-[12px] text-white/45 transition-colors hover:text-lime">
            Zwiększ limit →
          </button>
        </div>

        <div className="mt-3 flex items-center gap-2.5 rounded-xl px-1.5 py-2">
          <div className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-lime to-[#9fd12f] text-[12px] font-semibold text-ink">
            KN
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-[13px] text-white/85">Kacper Nagadowski</p>
            <p className="truncate text-[11px] text-white/35">konto demonstracyjne</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink text-paper">
      <div className="pointer-events-none fixed inset-x-0 top-0 z-0 h-[420px] bg-[radial-gradient(60%_100%_at_20%_0%,rgba(217,246,90,0.09),transparent_70%)]" />

      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[264px] border-r border-white/[0.07] bg-[#0c0d10]/95 backdrop-blur-xl lg:block">
        {nav}
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            aria-label="Zamknij menu"
            className="absolute inset-0 bg-ink/70 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[290px] border-r border-white/10 bg-[#0c0d10]">
            <button
              aria-label="Zamknij"
              onClick={() => setOpen(false)}
              className="absolute right-3 top-5 rounded-full p-2 text-white/50 hover:bg-white/10 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            {nav}
          </div>
        </div>
      )}

      <div className="relative z-10 lg:pl-[264px]">
        <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-3 lg:hidden">
          <Link href="/">
            <Logo />
          </Link>
          <div className="flex items-center gap-2">
            <Link href="/create">
              <Button variant="lime" size="sm" className="gap-1.5">
                <Plus className="h-3.5 w-3.5" /> Nowa
              </Button>
            </Link>
            <button
              onClick={() => setOpen(true)}
              aria-label="Menu"
              className="rounded-lg border border-white/10 p-2 text-white/70"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
