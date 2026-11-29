import { type Deck, type Slide, uid } from "@/data/decks";

export type Tone = "profesjonalny" | "konwersacyjny" | "inspirujacy" | "analityczny";

export const toneLabels: Record<Tone, string> = {
  profesjonalny: "Profesjonalny",
  konwersacyjny: "Konwersacyjny",
  inspirujacy: "Inspirujący",
  analityczny: "Analityczny",
};

export const audiences = ["Zarząd", "Zespół", "Klienci", "Inwestorzy", "Studenci"] as const;

export const slideCountOptions = [6, 8, 10, 12] as const;

export const topicSuggestions = [
  "Strategia AI na 2027 rok",
  "Rebranding marki premium",
  "Wyniki kwartalne dla inwestorów",
  "Nowy proces onboardingu klienta",
  "Kultura feedbacku w zespole",
  "Plan launchu aplikacji mobilnej",
];

type ThesisCopy = {
  thesis: string;
  thesisSub: string;
  closing: string;
  closingSub: string;
  quote: string;
};

const toneCopy: Record<Tone, ThesisCopy> = {
  profesjonalny: {
    thesis: "Temat wymaga decyzji, nie kolejnej prezentacji.",
    thesisSub: "Cztery slajdy kontekstu i jedna jasna rekomendacja na koniec.",
    closing: "Decyzja jest prostsza, niż wygląda",
    closingSub: "Wybierz kierunek, resztę dopiszemy razem.",
    quote: "Dobra decyzja nie wymaga idealnych danych. Wymaga wspólnego języka.",
  },
  konwersacyjny: {
    thesis: "Zacznijmy od pytania, które wszyscy mają w głowie.",
    thesisSub: "Bez żargonu, bez slajdów, których nikt nie czyta.",
    closing: "Mamy wszystko, żeby zacząć",
    closingSub: "Jedno pytanie, jedna decyzja, jeden właściciel.",
    quote: "Najlepsze rozmowy zaczynają się tam, gdzie kończy się prezentacja.",
  },
  inspirujacy: {
    thesis: "Największa szansa rzadko wygląda jak plan.",
    thesisSub: "Wygląda jak pytanie, na które nikt wcześniej nie odpowiedział.",
    closing: "Zmiana zaczyna się od odwagi",
    closingSub: "Reszta to już tylko harmonogram.",
    quote: "Nie potrzebujemy więcej slajdów. Potrzebujemy jednej historii, w którą uwierzymy.",
  },
  analityczny: {
    thesis: "Trzy zmienne wyjaśniają więcej niż cała narracja.",
    thesisSub: "Dane, które zmieniają decyzję — i te, które tylko ją ozdabiają.",
    closing: "Wnioski są policzone",
    closingSub: "Zostało wybrać kierunek i przypisać odpowiedzialność.",
    quote: "Każda liczba na slajdzie powinna mieć właściciela i pytanie, na które odpowiada.",
  },
};

function topicShort(topic: string): string {
  const clean = topic.trim().replace(/\s+/g, " ");
  return clean.length > 90 ? `${clean.slice(0, 87)}…` : clean;
}

function makeSlide(layout: Slide["layout"], data: Omit<Slide, "id" | "layout">): Slide {
  return { id: uid("sl"), layout, ...data };
}

export function buildDeck(input: {
  topic: string;
  audience: string;
  tone: Tone;
  count: number;
  themeId: string;
}): Deck {
  const topic = topicShort(input.topic);
  const copy = toneCopy[input.tone];
  const audience = input.audience.toLowerCase();
  const dateLabel = new Date().toLocaleDateString("pl-PL", { month: "long", year: "numeric" });

  const pool: Slide[] = [
    makeSlide("section", {
      kicker: "01 — Wprowadzenie",
      title: topic,
      subtitle: `Prezentacja dla: ${audience} · ${dateLabel}`,
    }),
    makeSlide("title", {
      kicker: "Teza",
      title: copy.thesis,
      subtitle: copy.thesisSub,
    }),
    makeSlide("bullets", {
      kicker: "Kontekst",
      title: "Co zmienia się wokół tematu",
      bullets: [
        `Oczekiwania: ${audience} porównuje nas z najlepszymi, nie z konkurencją.`,
        "Tempo: decyzje zapadają szybciej niż zdolność ich wdrożenia.",
        "Skala: temat dotyczy dziś całego zespołu, nie jednej osoby.",
      ],
    }),
    makeSlide("stats", {
      kicker: "Liczby",
      title: "Temat w trzech liczbach",
      stats: [
        { value: "68%", label: "pracowników wskazuje ten obszar jako priorytet" },
        { value: "3,4×", label: "szybszy cykl decyzyjny przy dobrym briefie" },
        { value: "12 tyg.", label: "realny czas pierwszego wdrożenia" },
      ],
    }),
    makeSlide("comparison", {
      kicker: "Różnica",
      title: "Stan obecny i stan docelowy",
      columns: [
        {
          title: "Dziś",
          items: ["Wiedza w plikach i głowach", "Ręczne, powtarzalne formatowanie", "Decyzje po tygodniu analiz"],
        },
        {
          title: "Po zmianie",
          items: ["Wspólna baza wiedzy", "Slajdy i raporty składane automatycznie", "Decyzje na jednym spotkaniu"],
        },
      ],
    }),
    makeSlide("quote", {
      quote: copy.quote,
      author: "Wniosek z warsztatu",
    }),
    makeSlide("image", {
      kicker: "Szczegół",
      title: "Jedno miejsce, w którym to działa",
      subtitle: "Najważniejszy element całej zmiany — i pierwszy, który warto pokazać zespołowi.",
    }),
    makeSlide("timeline", {
      kicker: "Plan",
      title: "Trzy kroki do pierwszego efektu",
      steps: [
        { title: "01", text: "Ustal zakres i właściciela" },
        { title: "02", text: "Zbuduj pierwszy działający fragment" },
        { title: "03", text: "Zmierz efekt i rozszerz" },
      ],
    }),
    makeSlide("bullets", {
      kicker: "Wnioski",
      title: "Co robimy inaczej od poniedziałku",
      bullets: [
        "Każda decyzja ma jednego właściciela i termin.",
        "Mierzymy czas do decyzji, nie liczbę spotkań.",
        "Eksperyment trwa dwa tygodnie, potem wracamy do danych.",
      ],
    }),
    makeSlide("section", {
      kicker: "02 — Decyzja",
      title: "Co wybieramy",
      subtitle: "Jedna rekomendacja, dwa warianty realizacji.",
    }),
    makeSlide("stats", {
      kicker: "Mierniki",
      title: "Jak poznamy, że to działa",
      stats: [
        { value: "90 dni", label: "pierwszy pełny pomiar" },
        { value: "2", label: "metryki, które raportujemy co tydzień" },
        { value: "1", label: "osoba odpowiedzialna za wynik" },
      ],
    }),
  ];

  const chosen = pool.slice(0, Math.max(2, input.count - 1));
  chosen.push(
    makeSlide("title", {
      kicker: "Na koniec",
      title: copy.closing,
      subtitle: copy.closingSub,
    }),
  );

  return {
    id: uid("deck"),
    title: topic.length > 46 ? `${topic.slice(0, 44)}…` : topic,
    description: `Prezentacja dla ${audience} · ${toneLabels[input.tone].toLowerCase()} ton · ${chosen.length} slajdów`,
    themeId: input.themeId,
    slides: chosen,
    updatedAt: new Date().toISOString(),
    status: "ready",
    audience: input.audience,
  };
}

export function outlineFor(count: number): string[] {
  const labels = [
    "Wprowadzenie i temat",
    "Teza prezentacji",
    "Kontekst w trzech punktach",
    "Temat w liczbach",
    "Stan obecny i docelowy",
    "Cytat przewodni",
    "Najważniejszy szczegół",
    "Plan w trzech krokach",
    "Wnioski operacyjne",
    "Decyzja do podjęcia",
    "Mierniki sukcesu",
    "Zamknięcie",
  ];
  return labels.slice(0, count);
}
