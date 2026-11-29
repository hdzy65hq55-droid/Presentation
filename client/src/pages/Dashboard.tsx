import { useMemo, useState } from "react";
import { Link, useLocation, useSearchParams } from "wouter";
import { toast } from "sonner";
import {
  ArrowUpRight,
  ChevronDown,
  Copy,
  MoreHorizontal,
  Plus,
  Search,
  Sparkles,
  Star,
  Trash2,
  X,
} from "lucide-react";
import { AppShell } from "@/components/app/AppShell";
import { SlideCanvas } from "@/components/slides/SlideCanvas";
import { Button } from "@/components/ui-kit/Button";
import { Modal } from "@/components/ui-kit/Modal";
import { type Deck, demoDecks, uid } from "@/data/decks";
import { getTheme } from "@/data/themes";
import { pluralSlides, relativeDate } from "@/lib/format";
import { cn } from "@/lib/utils";
import { useDecks } from "@/store/decks";

type StatusFilter = "all" | "ready" | "draft";

const viewMeta: Record<string, { title: string; subtitle: string }> = {
  all: {
    title: "Prezentacje",
    subtitle: "Wszystkie decki w Twojej przestrzeni roboczej.",
  },
  ostatnie: {
    title: "Ostatnie",
    subtitle: "Wracasz do tego, co ostatnio zmieniałeś.",
  },
  ulubione: {
    title: "Ulubione",
    subtitle: "Decki, do których wracasz najczęściej.",
  },
  szablony: {
    title: "Szablony",
    subtitle: "Zacznij od sprawdzonej struktury i zmień tylko treść.",
  },
};

function DeckCard({
  deck,
  onStar,
  onDuplicate,
  onDelete,
  onMore,
}: {
  deck: Deck;
  onStar: () => void;
  onDuplicate: () => void;
  onDelete: () => void;
  onMore: () => void;
}) {
  const theme = getTheme(deck.themeId);

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] transition-all duration-300 hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_24px_60px_-30px_rgba(0,0,0,0.8)]">
      <Link href={`/editor/${deck.id}`} className="block">
        <div className="relative overflow-hidden border-b border-white/[0.07]">
          <div className="transition-transform duration-500 group-hover:scale-[1.015]">
            <SlideCanvas
              slide={deck.slides[0]}
              theme={theme}
              page={{ index: 0, total: deck.slides.length }}
            />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
          <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/35 px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-white/75 backdrop-blur">
            {pluralSlides(deck.slides.length)}
          </span>
          {deck.status === "draft" && (
            <span className="absolute bottom-3 left-3 rounded-full bg-ember/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-white">
              Szkic
            </span>
          )}
          <span className="absolute bottom-3 right-3 flex translate-y-1 items-center gap-1 rounded-full bg-lime px-2.5 py-1 text-[10.5px] font-medium text-ink opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            Otwórz <ArrowUpRight className="h-3 w-3" />
          </span>
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between gap-3">
            <h3 className="truncate font-display text-[16.5px] tracking-[-0.02em] text-paper">
              {deck.title}
            </h3>
            {deck.starred && <Star className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-lime text-lime" />}
          </div>
          <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-white/40">
            {deck.description}
          </p>
          <div className="mt-3.5 flex items-center justify-between border-t border-white/[0.06] pt-3">
            <span className="flex items-center gap-1.5 text-[11px] text-white/45">
              <span className="h-2 w-2 rounded-full" style={{ background: theme.accent }} />
              {theme.name}
            </span>
            <span className="text-[11px] text-white/30">{relativeDate(deck.updatedAt)}</span>
          </div>
        </div>
      </Link>

      <button
        aria-label="Więcej akcji"
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          onMore();
        }}
        className="absolute right-2 top-2 grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-black/50 text-white/75 backdrop-blur sm:hidden"
      >
        <MoreHorizontal className="h-4 w-4" />
      </button>

      <div className="absolute right-2.5 top-2.5 hidden gap-1 sm:flex sm:opacity-0 sm:transition-opacity sm:group-hover:opacity-100">
        {[
          { icon: Star, label: deck.starred ? "Usuń z ulubionych" : "Dodaj do ulubionych", action: onStar, active: deck.starred },
          { icon: Copy, label: "Duplikuj", action: onDuplicate },
          { icon: Trash2, label: "Usuń", action: onDelete },
        ].map((item) => (
          <button
            key={item.label}
            aria-label={item.label}
            title={item.label}
            onClick={(event) => {
              event.preventDefault();
              event.stopPropagation();
              item.action();
            }}
            className={cn(
              "grid h-7 w-7 place-items-center rounded-full border border-white/15 bg-black/45 text-white/65 backdrop-blur transition-colors hover:bg-black/70 hover:text-white",
              item.active && "text-lime",
            )}
          >
            <item.icon className={cn("h-3.5 w-3.5", item.active && "fill-lime")} />
          </button>
        ))}
      </div>
    </article>
  );
}

export default function Dashboard() {
  const [, navigate] = useLocation();
  const [searchParams] = useSearchParams();
  const { decks, toggleStar, duplicateDeck, removeDeck, createDeck } = useDecks();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<StatusFilter>("all");
  const [sort, setSort] = useState("updated");
  const [pendingDelete, setPendingDelete] = useState<Deck | null>(null);
  const [actionsDeck, setActionsDeck] = useState<Deck | null>(null);

  const view = searchParams.get("view") ?? "all";
  const meta = viewMeta[view] ?? viewMeta.all;

  const filtered = useMemo(() => {
    let list = [...decks];

    if (view === "ulubione") list = list.filter((deck) => deck.starred);
    if (status !== "all") list = list.filter((deck) => deck.status === status);

    const needle = query.trim().toLowerCase();
    if (needle) {
      list = list.filter(
        (deck) =>
          deck.title.toLowerCase().includes(needle) ||
          deck.description.toLowerCase().includes(needle),
      );
    }

    switch (sort) {
      case "oldest":
        list.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt));
        break;
      case "title":
        list.sort((a, b) => a.title.localeCompare(b.title, "pl"));
        break;
      case "slides":
        list.sort((a, b) => b.slides.length - a.slides.length);
        break;
      default:
        list.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }

    return list;
  }, [decks, query, sort, status, view]);

  const ready = decks.filter((deck) => deck.status === "ready").length;
  const drafts = decks.length - ready;
  const today = new Date().toLocaleDateString("pl-PL", {
    weekday: "long",
    day: "numeric",
    month: "long",
  });

  const useTemplate = (template: Deck) => {
    const copy: Deck = {
      ...template,
      id: uid("deck"),
      title: template.title,
      slides: template.slides.map((slide) => ({ ...slide, id: uid("sl") })),
      updatedAt: new Date().toISOString(),
      starred: false,
    };
    createDeck(copy);
    toast.success("Szablon dodany do biblioteki", {
      description: "Otwieramy go w edytorze — zmień treść na swoją.",
    });
    navigate(`/editor/${copy.id}`);
  };

  const isEmpty = filtered.length === 0;
  const noDecksAtAll = decks.length === 0;

  return (
    <AppShell>
      <div className="mx-auto max-w-[1320px] px-4 pb-16 pt-7 sm:px-7 lg:px-10">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="mono-label text-white/30">{today}</p>
            <h1 className="display mt-2 text-[32px] text-paper sm:text-[38px]">{meta.title}</h1>
            <p className="mt-2 max-w-[440px] text-[13px] text-white/45">{meta.subtitle}</p>
          </div>

          <div className="hidden items-center gap-2 sm:flex">
            <Link href="/create">
              <Button variant="lime" className="h-10 gap-2 px-4 text-[13px]">
                <Plus className="h-4 w-4" strokeWidth={2.4} />
                Nowa prezentacja
              </Button>
            </Link>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/[0.07] py-3 text-[11.5px] text-white/40">
          <span>
            <span className="text-paper/80">{decks.length}</span> w bibliotece
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span>
            <span className="text-lime/90">{ready}</span> gotowych do pokazania
          </span>
          <span className="h-3 w-px bg-white/10" />
          <span>
            <span className="text-paper/80">{drafts}</span> szkiców
          </span>
          <span className="ml-auto hidden font-mono text-[10px] uppercase tracking-[0.14em] text-white/25 sm:block">
            Dane zapisane lokalnie
          </span>
        </div>

        {view === "szablony" ? (
          <section className="mt-8">
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              <button
                onClick={() => navigate("/create")}
                className="group flex min-h-[220px] flex-col items-start justify-between rounded-2xl border border-dashed border-lime/35 bg-lime/[0.04] p-5 text-left transition-colors hover:bg-lime/[0.08]"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full bg-lime text-ink">
                  <Sparkles className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-[19px] tracking-[-0.02em] text-paper">
                    Zaczynamy od promptu
                  </h3>
                  <p className="mt-1.5 max-w-[260px] text-[12.5px] leading-relaxed text-white/45">
                    Opisz temat i pozwól kreatorowi zbudować strukturę od zera.
                  </p>
                </div>
                <span className="flex items-center gap-1 text-[12px] text-lime">
                  Otwórz kreator <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </button>

              {demoDecks.map((template) => {
                const theme = getTheme(template.themeId);
                return (
                  <article
                    key={template.id}
                    className="group overflow-hidden rounded-2xl border border-white/[0.09] bg-white/[0.025] transition-all hover:border-white/20"
                  >
                    <div className="relative overflow-hidden border-b border-white/[0.07]">
                      <SlideCanvas
                        slide={template.slides[0]}
                        theme={theme}
                        page={{ index: 0, total: template.slides.length }}
                      />
                    </div>
                    <div className="p-4">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="truncate font-display text-[16px] tracking-[-0.02em]">
                          {template.title}
                        </h3>
                        <span className="shrink-0 font-mono text-[10px] uppercase tracking-[0.12em] text-white/30">
                          {template.slides.length} sl.
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-white/40">
                        {template.description}
                      </p>
                      <div className="mt-3.5 flex items-center justify-between">
                        <span className="flex items-center gap-1.5 text-[11px] text-white/45">
                          <span
                            className="h-2 w-2 rounded-full"
                            style={{ background: theme.accent }}
                          />
                          {theme.name}
                        </span>
                        <Button
                          variant="dark"
                          size="sm"
                          className="h-8 gap-1.5 px-3 text-[11.5px]"
                          onClick={() => useTemplate(template)}
                        >
                          Użyj szablonu
                          <ArrowUpRight className="h-3 w-3" />
                        </Button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ) : (
          <>
            <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative w-full lg:max-w-[340px]">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/30" />
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Szukaj prezentacji…"
                  className="h-10 w-full rounded-full border border-white/10 bg-white/[0.04] pl-10 pr-10 text-[13px] text-paper outline-none transition-colors placeholder:text-white/25 focus:border-lime/40 focus:bg-white/[0.06]"
                />
                {query ? (
                  <button
                    aria-label="Wyczyść wyszukiwanie"
                    onClick={() => setQuery("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/40 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                ) : (
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded border border-white/10 px-1.5 py-0.5 font-mono text-[9px] text-white/25">
                    ⌘K
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex rounded-full border border-white/10 bg-white/[0.03] p-0.5">
                  {(
                    [
                      ["all", "Wszystkie"],
                      ["ready", "Gotowe"],
                      ["draft", "Szkice"],
                    ] as [StatusFilter, string][]
                  ).map(([value, label]) => (
                    <button
                      key={value}
                      onClick={() => setStatus(value)}
                      className={cn(
                        "rounded-full px-3 py-1.5 text-[11.5px] transition-colors",
                        status === value
                          ? "bg-white/10 text-paper"
                          : "text-white/40 hover:text-white/70",
                      )}
                    >
                      {label}
                    </button>
                  ))}
                </div>

                <div className="relative">
                  <select
                    value={sort}
                    onChange={(event) => setSort(event.target.value)}
                    aria-label="Sortowanie"
                    className="h-9 appearance-none rounded-full border border-white/10 bg-white/[0.03] pl-3.5 pr-8 text-[11.5px] text-white/60 outline-none transition-colors hover:border-white/25 focus:border-lime/40"
                  >
                    <option value="updated" className="bg-[#12141a]">
                      Ostatnio edytowane
                    </option>
                    <option value="oldest" className="bg-[#12141a]">
                      Najstarsze
                    </option>
                    <option value="title" className="bg-[#12141a]">
                      Tytuł A–Z
                    </option>
                    <option value="slides" className="bg-[#12141a]">
                      Liczba slajdów
                    </option>
                  </select>
                  <ChevronDown className="pointer-events-none absolute right-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-white/35" />
                </div>
              </div>
            </div>

            {isEmpty ? (
              <div className="mt-10 flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/12 bg-white/[0.015] px-6 py-20 text-center">
                <span className="grid h-14 w-14 place-items-center rounded-full border border-white/10 bg-white/[0.04]">
                  {noDecksAtAll ? (
                    <Sparkles className="h-5 w-5 text-lime" />
                  ) : (
                    <Search className="h-5 w-5 text-white/40" />
                  )}
                </span>
                <h2 className="mt-5 font-display text-[22px] tracking-[-0.02em]">
                  {noDecksAtAll ? "Twoja biblioteka jest pusta" : "Brak wyników dla tych filtrów"}
                </h2>
                <p className="mt-2 max-w-[380px] text-[13px] leading-relaxed text-white/40">
                  {noDecksAtAll
                    ? "Zacznij od jednego zdania — kreator zbuduje strukturę i pierwszy szkic w kilkanaście sekund."
                    : "Zmień frazę wyszukiwania albo wyczyść filtry, żeby zobaczyć wszystkie prezentacje."}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
                  {!noDecksAtAll && (
                    <Button
                      variant="dark"
                      className="h-9 px-4 text-[12.5px]"
                      onClick={() => {
                        setQuery("");
                        setStatus("all");
                      }}
                    >
                      Wyczyść filtry
                    </Button>
                  )}
                  <Link href="/create">
                    <Button variant="lime" className="h-9 gap-1.5 px-4 text-[12.5px]">
                      <Plus className="h-3.5 w-3.5" />
                      Nowa prezentacja
                    </Button>
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mt-6 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  {filtered.map((deck) => (
                    <DeckCard
                      key={deck.id}
                      deck={deck}
                      onStar={() => {
                        toggleStar(deck.id);
                        toast(deck.starred ? "Usunięto z ulubionych" : "Dodano do ulubionych");
                      }}
                      onDuplicate={() => {
                        const copy = duplicateDeck(deck.id);
                        toast.success("Utworzono kopię", {
                          description: copy ? `„${copy.title}” jest gotowa do edycji.` : undefined,
                        });
                      }}
                      onDelete={() => setPendingDelete(deck)}
                      onMore={() => setActionsDeck(deck)}
                    />
                  ))}
                </div>
                <p className="mt-6 text-[11px] text-white/25">
                  Pokazano {filtered.length} z {decks.length} prezentacji · sortowanie:{" "}
                  {sort === "updated"
                    ? "ostatnio edytowane"
                    : sort === "oldest"
                      ? "najstarsze"
                      : sort === "title"
                        ? "tytuł A–Z"
                        : "liczba slajdów"}
                </p>
              </>
            )}
          </>
        )}
      </div>

      <Modal open={Boolean(pendingDelete)} onClose={() => setPendingDelete(null)}>
        <p className="mono-label text-white/30">Usuwanie</p>
        <h2 className="mt-2 pr-8 font-display text-[24px] tracking-[-0.02em]">
          Usunąć „{pendingDelete?.title}”?
        </h2>
        <p className="mt-2 text-[13px] leading-relaxed text-white/45">
          Prezentacja zniknie z biblioteki razem ze wszystkimi slajdami. Tej operacji nie można
          cofnąć.
        </p>
        <div className="mt-6 flex justify-end gap-2">
          <Button variant="dark" className="h-9 px-4 text-[12.5px]" onClick={() => setPendingDelete(null)}>
            Anuluj
          </Button>
          <Button
            variant="lime"
            className="h-9 px-4 text-[12.5px]"
            onClick={() => {
              if (pendingDelete) {
                removeDeck(pendingDelete.id);
                toast.success("Prezentacja usunięta");
              }
              setPendingDelete(null);
            }}
          >
            Usuń prezentację
          </Button>
        </div>
      </Modal>

      <Modal open={Boolean(actionsDeck)} onClose={() => setActionsDeck(null)}>
        <p className="mono-label text-white/30">Prezentacja</p>
        <h2 className="mt-2 pr-8 font-display text-[22px] tracking-[-0.02em]">
          {actionsDeck?.title}
        </h2>
        <div className="mt-5 space-y-1.5">
          {[
            {
              icon: Star,
              label: actionsDeck?.starred ? "Usuń z ulubionych" : "Dodaj do ulubionych",
              action: () => {
                if (actionsDeck) {
                  toggleStar(actionsDeck.id);
                  toast(actionsDeck.starred ? "Usunięto z ulubionych" : "Dodano do ulubionych");
                }
                setActionsDeck(null);
              },
            },
            {
              icon: Copy,
              label: "Duplikuj prezentację",
              action: () => {
                if (actionsDeck) {
                  duplicateDeck(actionsDeck.id);
                  toast.success("Utworzono kopię");
                }
                setActionsDeck(null);
              },
            },
            {
              icon: Trash2,
              label: "Usuń prezentację",
              danger: true,
              action: () => {
                setPendingDelete(actionsDeck);
                setActionsDeck(null);
              },
            },
          ].map((item) => (
            <button
              key={item.label}
              onClick={item.action}
              className={cn(
                "flex w-full items-center gap-3 rounded-lg border border-white/[0.07] px-3 py-2.5 text-left text-[12.5px] transition-colors",
                item.danger
                  ? "text-white/55 hover:border-ember/40 hover:text-ember"
                  : "text-white/70 hover:border-white/20 hover:bg-white/[0.04]",
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </button>
          ))}
        </div>
      </Modal>
    </AppShell>
  );
}
