export type SlideLayout =
  | "title"
  | "bullets"
  | "quote"
  | "image"
  | "stats"
  | "section"
  | "comparison"
  | "timeline";

export type Stat = { value: string; label: string };
export type Column = { title: string; items: string[] };
export type Step = { title: string; text: string };

export type Slide = {
  id: string;
  layout: SlideLayout;
  kicker?: string;
  title?: string;
  subtitle?: string;
  bullets?: string[];
  quote?: string;
  author?: string;
  stats?: Stat[];
  columns?: Column[];
  steps?: Step[];
  notes?: string;
  image?: string;
  imageAlt?: string;
};

export type Deck = {
  id: string;
  title: string;
  description: string;
  themeId: string;
  slides: Slide[];
  updatedAt: string;
  starred?: boolean;
  status: "draft" | "ready";
  audience?: string;
};

let counter = 0;
export function uid(prefix = "id"): string {
  counter += 1;
  return `${prefix}-${Date.now().toString(36)}-${counter.toString(36)}`;
}

function sl(layout: SlideLayout, data: Omit<Slide, "id" | "layout">): Slide {
  return { id: uid("sl"), layout, ...data };
}

export const demoDecks: Deck[] = [
  {
    id: "deck-ai-2026",
    title: "Strategia AI 2026",
    description: "Plan wdrożenia AI w organizacji — od pilotażu do skali.",
    themeId: "bauhaus",
    status: "ready",
    starred: true,
    audience: "Zarząd",
    updatedAt: "2026-11-28T16:20:00.000Z",
    slides: [
      sl("section", {
        kicker: "01 — Strategia",
        title: "AI w codziennej pracy",
        subtitle: "Plan wdrożenia na 2026 rok",
      }),
      sl("title", {
        kicker: "Kontekst",
        title: "Model AI nie jest projektem. Jest zdolnością.",
        subtitle: "Budujemy przewagę, której nie da się skopiować w jeden kwartał.",
      }),
      sl("bullets", {
        kicker: "Diagnoza",
        title: "Trzy miejsca, w których tracimy czas",
        bullets: [
          "Ofertowanie: 6–9 godzin na dokument, który powstaje z tych samych danych.",
          "Raporty: trzy zespoły liczą te same liczby w trzech plikach.",
          "Wiedza: odpowiedzi na powtarzalne pytania żyją w głowach pięciu osób.",
        ],
      }),
      sl("stats", {
        kicker: "Pilotaż",
        title: "Co pokazał test na 40 osobach",
        stats: [
          { value: "34%", label: "krótszy czas przygotowania oferty" },
          { value: "8 tyg.", label: "od pomysłu do pierwszego wdrożenia" },
          { value: "4,6", label: "ocena użyteczności w zespole sprzedaży" },
        ],
      }),
      sl("comparison", {
        kicker: "Zmiana",
        title: "Dziś i w 2026",
        columns: [
          {
            title: "Dziś",
            items: [
              "Wiedza w plikach i głowach",
              "Ręczne, powtarzalne formatowanie",
              "Decyzje po tygodniu analiz",
            ],
          },
          {
            title: "2026",
            items: [
              "Wspólna baza wiedzy z wyszukiwaniem",
              "Slajdy i oferty składane automatycznie",
              "Decyzje w oparciu o gotowe podsumowania",
            ],
          },
        ],
      }),
      sl("quote", {
        quote:
          "Najlepsze zespoły nie automatyzują chaosu. Najpierw porządkują to, co naprawdę powtarzalne.",
        author: "Marta Zielińska, COO",
      }),
      sl("timeline", {
        kicker: "Plan",
        title: "Cztery kroki do pierwszego wdrożenia",
        steps: [
          { title: "Q1", text: "Baza wiedzy i zasady dostępu" },
          { title: "Q2", text: "Pilotaż w sprzedaży i marketingu" },
          { title: "Q3", text: "Automatyzacja ofert i raportów" },
          { title: "Q4", text: "Skalowanie na całą organizację" },
        ],
      }),
      sl("image", {
        kicker: "Fundament",
        title: "Jedno źródło prawdy",
        subtitle:
          "Dokumenty, dane i decyzje w jednym miejscu — z jasnym właścicielem każdej sekcji.",
        image: "/images/decksy-stilllife.webp",
        imageAlt: "Ciepłe, redakcyjne martwe światło i starannie dobrane detale",
      }),
      sl("bullets", {
        kicker: "Ryzyka",
        title: "Czego pilnujemy",
        bullets: [
          "Dane klientów nie wychodzą poza zatwierdzone środowisko.",
          "Każdy wynik AI ma właściciela i ścieżkę weryfikacji.",
          "Mierzymy czas do decyzji, nie liczbę wygenerowanych dokumentów.",
        ],
      }),
    ],
  },
  {
    id: "deck-nordvia",
    title: "Rebranding Nordvia",
    description: "Kierunek nowej identyfikacji marki do decyzji zarządu.",
    themeId: "editorial",
    status: "ready",
    starred: true,
    audience: "Zarząd",
    updatedAt: "2026-11-27T10:05:00.000Z",
    slides: [
      sl("title", {
        kicker: "Nordvia",
        title: "Nowa twarz marki, ta sama obietnica",
        subtitle: "Kierunek rebrandingu — wersja do decyzji, listopad 2026",
      }),
      sl("bullets", {
        kicker: "Punkt wyjścia",
        title: "Marka wyprzedziła swój wygląd",
        bullets: [
          "Klienci opisują nas jako „solidnych, ale niewidocznych”.",
          "Znak traci czytelność poniżej 24 pikseli.",
          "Sprzedaż używa pięciu różnych wersji logo.",
        ],
      }),
      sl("quote", {
        quote:
          "Nie zmieniamy tego, kim jesteśmy. Zmieniamy sposób, w jaki to widać w pierwszej sekundzie.",
        author: "Brief wewnętrzny, październik 2026",
      }),
      sl("comparison", {
        kicker: "Kierunek",
        title: "Stara i nowa identyfikacja",
        columns: [
          {
            title: "Dziś",
            items: ["Trzy warianty znaku", "Paleta bez zasady", "Ton formalny, zdystansowany"],
          },
          {
            title: "Po zmianie",
            items: ["Jeden znak, trzy skale", "Dwie barwy i jeden akcent", "Ton konkretny, ludzki"],
          },
        ],
      }),
      sl("image", {
        kicker: "Znak",
        title: "Działa w 16 pikselach",
        subtitle: "Uproszczona forma, która nie traci charakteru na ekranie telefonu.",
        image: "/images/decksy-garden.webp",
        imageAlt: "Nowoczesna architektura otoczona zielenią",
      }),
      sl("timeline", {
        kicker: "Wdrożenie",
        title: "Trzy fale, sześć miesięcy",
        steps: [
          { title: "Fala 1", text: "Strona, oferty, social" },
          { title: "Fala 2", text: "Opakowania i materiały w punktach sprzedaży" },
          { title: "Fala 3", text: "Flota, wnętrza, komunikacja wewnętrzna" },
        ],
      }),
      sl("stats", {
        kicker: "Sukces",
        title: "Co uznamy za efekt",
        stats: [
          { value: "+18%", label: "rozpoznawalność bez podpowiedzi" },
          { value: "1", label: "wersja znaku w obiegu" },
          { value: "6 mies.", label: "pełne wdrożenie" },
        ],
      }),
    ],
  },
  {
    id: "deck-feedback",
    title: "Kultura feedbacku",
    description: "Warsztat dla liderów o informacji zwrotnej bez napięcia.",
    themeId: "sage",
    status: "ready",
    audience: "Zespół",
    updatedAt: "2026-11-25T08:40:00.000Z",
    slides: [
      sl("title", {
        kicker: "Warsztat",
        title: "Feedback, który nie rani",
        subtitle: "Trzy narzędzia dla zespołów, które chcą mówić wprost",
      }),
      sl("image", {
        kicker: "Perspektywa",
        title: "Rozmowa zaczyna się od przestrzeni",
        subtitle: "Dobre warunki pomagają zobaczyć więcej niż sam problem.",
        image: "/images/decksy-garden.webp",
        imageAlt: "Spokojny, zaprojektowany ogród przy współczesnym budynku",
      }),
      sl("bullets", {
        kicker: "Problem",
        title: "Dlaczego unikamy trudnych rozmów",
        bullets: [
          "Brakuje wspólnego języka — każdy rozumie „konstruktywny” inaczej.",
          "Informacja zwrotna przychodzi za późno, żeby cokolwiek zmienić.",
          "Oceniamy osobę, a nie zachowanie, które można poprawić.",
        ],
      }),
      sl("comparison", {
        kicker: "Zmiana ramy",
        title: "Zamiast oceny — obserwacja",
        columns: [
          {
            title: "Ocena",
            items: ["„Jesteś nieuważny”", "„Zawsze tak robisz”", "„Musisz się poprawić”"],
          },
          {
            title: "Obserwacja",
            items: ["„W raporcie brakuje dwóch liczb”", "„To trzecia wersja bez źródła”", "„Co zmienisz w kolejnej?”"],
          },
        ],
      }),
      sl("quote", {
        quote: "Feedback jest prezentem tylko wtedy, gdy ktoś wie, co ma z nim zrobić.",
        author: "Zasada nr 1 zespołu",
      }),
      sl("timeline", {
        kicker: "Praktyka",
        title: "Rytuał 10 minut co dwa tygodnie",
        steps: [
          { title: "1", text: "Co poszło dobrze — konkret" },
          { title: "2", text: "Co utrudniało pracę — bez winy" },
          { title: "3", text: "Jedna zmiana na kolejny okres" },
        ],
      }),
      sl("stats", {
        kicker: "Efekt",
        title: "Po dwóch kwartałach",
        stats: [
          { value: "2×", label: "więcej zgłoszonych ryzyk" },
          { value: "-30%", label: "czasu na poprawki" },
          { value: "10 min", label: "rytuał, który się utrzymał" },
        ],
      }),
    ],
  },
  {
    id: "deck-q3",
    title: "Raport Q3 — wzrost produktu",
    description: "Wyniki kwartału, retencja i plan na Q4.",
    themeId: "bauhaus",
    status: "ready",
    audience: "Inwestorzy",
    updatedAt: "2026-11-22T14:15:00.000Z",
    slides: [
      sl("section", {
        kicker: "Q3 2026",
        title: "Wzrost bez zwiększania budżetu",
        subtitle: "Raport produktowy dla zespołu i inwestorów",
      }),
      sl("stats", {
        kicker: "Wynik",
        title: "Kwartał w trzech liczbach",
        stats: [
          { value: "128%", label: "wzrost aktywnych zespołów" },
          { value: "41%", label: "retencja po 90 dniach" },
          { value: "2,1 mln", label: "przychodu powtarzalnego" },
        ],
      }),
      sl("bullets", {
        kicker: "Co zadziałało",
        title: "Trzy decyzje, które zmieniły trajektorię",
        bullets: [
          "Skróciliśmy onboarding z 14 do 4 minut.",
          "Wprowadziliśmy szablony zamiast pustego dokumentu.",
          "Przenieśliśmy płatność za pierwszy projekt, nie za konto.",
        ],
      }),
      sl("image", {
        kicker: "Retencja",
        title: "Krzywa, która przestała spadać",
        subtitle: "Największy skok w 6. dniu — dokładnie tam, gdzie zaczyna się współpraca zespołowa.",
        image: "/images/decksy-mountains.webp",
        imageAlt: "Górski brzeg i spokojna woda jako metafora trwałego wzrostu",
      }),
      sl("comparison", {
        kicker: "Kanały",
        title: "Skąd przyszli nowi użytkownicy",
        columns: [
          {
            title: "Q2",
            items: ["62% polecenia", "21% wyszukiwanie", "17% kampanie"],
          },
          {
            title: "Q3",
            items: ["48% polecenia", "34% wyszukiwanie", "18% kampanie"],
          },
        ],
      }),
      sl("quote", {
        quote: "Wzrost, który wymaga ciągłego dokładania budżetu, nie jest wzrostem. Jest zakupem.",
        author: "Notatka z przeglądu kwartału",
      }),
      sl("timeline", {
        kicker: "Q4",
        title: "Plan na kolejny kwartał",
        steps: [
          { title: "Paź", text: "Nowy model cenowy" },
          { title: "Lis", text: "Wersja zespołowa i uprawnienia" },
          { title: "Gru", text: "Podsumowanie roku i budżet" },
        ],
      }),
      sl("bullets", {
        kicker: "Ryzyka",
        title: "Na co uważamy",
        bullets: [
          "Koszt obsługi rośnie szybciej niż przychód z najtańszego planu.",
          "Nowy kanał wyszukiwania jest wrażliwy na jedną zmianę algorytmu.",
          "Zespół produktu jest o dwie osoby za mały na plan Q4.",
        ],
      }),
    ],
  },
  {
    id: "deck-launch",
    title: "Plan launchu aplikacji",
    description: "Harmonogram, kanały i mierniki startu aplikacji mobilnej.",
    themeId: "neon",
    status: "draft",
    audience: "Zespół",
    updatedAt: "2026-11-20T17:55:00.000Z",
    slides: [
      sl("title", {
        kicker: "Launch",
        title: "Start, który nie zależy od szczęścia",
        subtitle: "Plan wdrożenia aplikacji mobilnej — 6 tygodni do premiery",
      }),
      sl("bullets", {
        kicker: "Założenia",
        title: "Co musi być prawdą w dniu startu",
        bullets: [
          "Pierwszy projekt w aplikacji w mniej niż 90 sekund.",
          "Zero błędów blokujących w ścieżce płatności.",
          "Wsparcie odpowiada w ciągu 4 godzin w dni robocze.",
        ],
      }),
      sl("timeline", {
        kicker: "Harmonogram",
        title: "Sześć tygodni, cztery kamienie",
        steps: [
          { title: "T-6", text: "Zamknięcie zakresu i testy" },
          { title: "T-4", text: "Beta z 50 użytkownikami" },
          { title: "T-2", text: "Materiały i kampania" },
          { title: "T-0", text: "Premiera i dyżur" },
        ],
      }),
      sl("stats", {
        kicker: "Cele",
        title: "Liczby na pierwszy miesiąc",
        stats: [
          { value: "5 000", label: "instalacji" },
          { value: "38%", label: "aktywacja w 24 h" },
          { value: "4,5", label: "ocena w sklepie" },
        ],
      }),
      sl("comparison", {
        kicker: "Kanały",
        title: "Dwie ścieżki startu",
        columns: [
          {
            title: "Ciche otwarcie",
            items: ["50 testerów", "Zbieranie opinii", "Poprawki przez tydzień"],
          },
          {
            title: "Publiczna premiera",
            items: ["Kampania i media", "Press kit", "Dyżur wsparcia 7 dni"],
          },
        ],
      }),
      sl("image", {
        kicker: "Doświadczenie",
        title: "Pierwsze 90 sekund",
        subtitle: "Ekran startowy prowadzi do gotowego projektu — bez pytań, bez konfiguracji.",
        image: "/images/decksy-coast.webp",
        imageAlt: "Nadmorska miejscowość na klifie skąpana w ciepłym świetle",
      }),
      sl("bullets", {
        kicker: "Ryzyka",
        title: "Plan awaryjny",
        bullets: [
          "Opoźniamy kampanię, nie premierę — aplikacja zostaje w sklepie.",
          "Płatności wracają do wersji web na czas naprawy.",
          "Każdy incydent ma jednego właściciela i jedną godzinę na decyzję.",
        ],
      }),
    ],
  },
  {
    id: "deck-storytelling",
    title: "Storytelling w prezentacjach",
    description: "Warsztat: jak opowiadać o danych bez nudy.",
    themeId: "mono",
    status: "draft",
    starred: true,
    audience: "Studenci",
    updatedAt: "2026-11-18T09:30:00.000Z",
    slides: [
      sl("title", {
        kicker: "Warsztat / 60 min",
        title: "Dane są tłem. Decyzja jest historią.",
        subtitle: "Pięć zasad, które zamieniają raport w rozmowę",
      }),
      sl("image", {
        kicker: "Punkt widzenia",
        title: "Zobacz opowieść szerzej",
        subtitle: "Dane nabierają znaczenia, kiedy widać ich kontekst.",
        image: "/images/decksy-coast.webp",
        imageAlt: "Wybrzeże z małą miejscowością nad wodą",
      }),
      sl("bullets", {
        kicker: "Zasada 1",
        title: "Zacznij od zmiany, nie od tła",
        bullets: [
          "Nie „w tym kwartale badaliśmy rynek”, a „rynek skurczył się o 12%”.",
          "Slajd tytułowy to teza, nie etykieta projektu.",
          "Jeśli tytuł nie mówi nic nowego, slajd nie jest potrzebny.",
        ],
      }),
      sl("quote", {
        quote: "Prezentacja nie jest dokumentem. Nikt nie czyta jej dwa razy.",
        author: "Zasada nr 2",
      }),
      sl("stats", {
        kicker: "Uwaga",
        title: "Ile czasu masz naprawdę",
        stats: [
          { value: "8 s", label: "na pierwsze wrażenie slajdu" },
          { value: "1", label: "myśl na slajd" },
          { value: "3", label: "slajdy, które zapamięta sala" },
        ],
      }),
      sl("timeline", {
        kicker: "Struktura",
        title: "Cztery akty dobrej prezentacji",
        steps: [
          { title: "1", text: "Napięcie — co się zmieniło" },
          { title: "2", text: "Dowód — liczby i przykład" },
          { title: "3", text: "Wybór — dwie opcje" },
          { title: "4", text: "Decyzja — jedno pytanie" },
        ],
      }),
    ],
  },
];

export const layoutLabels: Record<SlideLayout, string> = {
  title: "Tytuł",
  bullets: "Punkty",
  quote: "Cytat",
  image: "Obraz",
  stats: "Statystyki",
  section: "Sekcja",
  comparison: "Porównanie",
  timeline: "Oś czasu",
};

export function countWords(deck: Deck): number {
  return deck.slides.reduce((total, slide) => {
    const text = [
      slide.title,
      slide.subtitle,
      slide.kicker,
      ...(slide.bullets ?? []),
      ...(slide.stats ?? []).map((stat) => `${stat.value} ${stat.label}`),
      ...(slide.columns ?? []).flatMap((column) => [column.title, ...column.items]),
      ...(slide.steps ?? []).map((step) => `${step.title} ${step.text}`),
    ]
      .filter(Boolean)
      .join(" ");
    return total + text.split(/\s+/).filter(Boolean).length;
  }, 0);
}
