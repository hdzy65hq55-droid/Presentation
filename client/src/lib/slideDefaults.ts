import { type Slide, type SlideLayout, uid } from "@/data/decks";

export function newSlide(layout: SlideLayout = "title"): Slide {
  const base: Slide = { id: uid("sl"), layout };

  switch (layout) {
    case "section":
      return {
        ...base,
        kicker: "Nowa sekcja",
        title: "Rozdział bez tytułu",
        subtitle: "Dodaj jedno zdanie, które zapowiada resztę.",
      };
    case "bullets":
      return {
        ...base,
        kicker: "Punkty",
        title: "Trzy rzeczy do zapamiętania",
        bullets: ["Pierwszy argument", "Drugi argument", "Trzeci argument"],
      };
    case "quote":
      return {
        ...base,
        quote: "Jedno zdanie, które zostaje w głowie dłużej niż slajd.",
        author: "Imię i nazwisko",
      };
    case "image":
      return {
        ...base,
        kicker: "Obraz",
        title: "Slajd z mocnym kadrem",
        subtitle: "Krótki opis tego, na co patrzy odbiorca.",
      };
    case "stats":
      return {
        ...base,
        kicker: "Liczby",
        title: "Trzy liczby, które robią robotę",
        stats: [
          { value: "42%", label: "pierwszy miernik" },
          { value: "3×", label: "drugi miernik" },
          { value: "12", label: "trzeci miernik" },
        ],
      };
    case "comparison":
      return {
        ...base,
        kicker: "Porównanie",
        title: "Dwie drogi, jeden wybór",
        columns: [
          { title: "Dziś", items: ["Pierwszy punkt", "Drugi punkt", "Trzeci punkt"] },
          { title: "Po zmianie", items: ["Pierwszy efekt", "Drugi efekt", "Trzeci efekt"] },
        ],
      };
    case "timeline":
      return {
        ...base,
        kicker: "Oś czasu",
        title: "Jak dojdziemy do celu",
        steps: [
          { title: "01", text: "Pierwszy krok" },
          { title: "02", text: "Drugi krok" },
          { title: "03", text: "Trzeci krok" },
        ],
      };
    default:
      return {
        ...base,
        kicker: "Nowy slajd",
        title: "Tytuł, który mówi coś nowego",
        subtitle: "Podtytuł dopowiada kontekst — jedno zdanie wystarczy.",
      };
  }
}

export function withLayout(slide: Slide, layout: SlideLayout): Slide {
  if (slide.layout === layout) return slide;

  const next: Slide = { ...slide, layout };

  if (layout === "bullets" && !next.bullets?.length) {
    next.bullets = ["Pierwszy argument", "Drugi argument", "Trzeci argument"];
  }
  if (layout === "stats" && !next.stats?.length) {
    next.stats = [
      { value: "42%", label: "pierwszy miernik" },
      { value: "3×", label: "drugi miernik" },
      { value: "12", label: "trzeci miernik" },
    ];
  }
  if (layout === "comparison" && !next.columns?.length) {
    next.columns = [
      { title: "Dziś", items: ["Pierwszy punkt", "Drugi punkt", "Trzeci punkt"] },
      { title: "Po zmianie", items: ["Pierwszy efekt", "Drugi efekt", "Trzeci efekt"] },
    ];
  }
  if (layout === "timeline" && !next.steps?.length) {
    next.steps = [
      { title: "01", text: "Pierwszy krok" },
      { title: "02", text: "Drugi krok" },
      { title: "03", text: "Trzeci krok" },
    ];
  }
  if (layout === "quote" && !next.quote) {
    next.quote = "Jedno zdanie, które zostaje w głowie dłużej niż slajd.";
    next.author = next.author ?? "Imię i nazwisko";
  }
  if (layout === "title" && !next.title) {
    next.title = "Tytuł, który mówi coś nowego";
    next.subtitle = next.subtitle ?? "Podtytuł dopowiada kontekst.";
  }
  if (layout === "section" && !next.title) {
    next.title = "Nowa sekcja";
    next.subtitle = next.subtitle ?? "Krótkie zaproszenie do rozdziału.";
  }

  return next;
}
