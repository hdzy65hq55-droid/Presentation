# Plan i decyzje projektowe — Decksy

## Cel i sposób realizacji

Zmienić widoczną markę istniejącej aplikacji prezentacyjnej na Decksy oraz przeprojektować jej landing page na premium editorial. Zachować działające ścieżki `/`, `/app`, `/create`, `/editor/:id` i `/present/:id`; nie przebudowywać istniejących edytora, kreatora ani biblioteki. Zdjęcia Unsplash zapisać w `client/public/images/` jako zoptymalizowane WebP, aby nie uzależniać widoku od zewnętrznego hosta. W projekcie zachować jasne płótno papieru, głęboki atrament i limonkowy akcent. Dodać animowany kolaż fotograficzny, podgląd istniejących slajdów i wybór motywu; wszystkie przejścia mają być lekkie i respektować systemowe ustawienie ograniczenia ruchu. Usunąć zmyślone logotypy, oceny i cytaty klientów — pokazać przykładowe sceny i opis funkcji zamiast niepopartych dowodów społecznych. Podmienić widoczny branding, metadane oraz favicon. Zachować istniejący klucz localStorage dla decków, by nie zerwać zgodności zapisanych projektów. Aplikacja nadal jest demonstracją po stronie klienta; treści AI i eksport pozostają demonstracyjne.

## Projekt wizualny

- **Ruch estetyczny:** współczesny editorial dla studia projektowego, z wpływem luksusowych magazynów podróżniczych.
- **Zasady:** czytelna hierarchia; odważna typografia z kontrastem grotesku i szeryfu; rzeczywiste fotografie, nie abstrakcyjne placeholdery; subtelny ruch bez przeszkadzania w lekturze.
- **Filozofia koloru:** kremowe, lekko papierowe tło wprowadza ciepło i spokój; prawie czarny tekst daje kontrast; limonka pozostaje rozpoznawalnym akcentem marki.
- **Paradigm layout:** asymetryczne, redakcyjne bloki, kolaż zdjęć i karty nachodzące na główną fotografię; responsywny układ przechodzi do jednej kolumny na telefonie.
- **Elementy sygnaturowe:** znak z nakładających się plansz; wyraziste podpisy w monospacji; warstwowa fotografia z miniaturą żywego slajdu.
- **Interakcje i animacja:** łagodne zanikanie i zmiana ujęć, pojawianie sekcji przy wejściu na ekran, powiększenie fotografii przy najechaniu oraz minimalne unoszenie kart; krótkie, płynne przejścia i redukcja ruchu na żądanie systemu.
- **Typografia:** Bricolage Grotesque dla nagłówków produktu; Instrument Serif dla krótkich, emocjonalnych akcentów i tekstu na fotografii; Inter Tight dla treści; JetBrains Mono dla małych etykiet.
- **Istota marki:** Decksy pomaga osobom i zespołom szybko przejść od pomysłu do prezentacji, która wygląda spójnie. Osobowość: wyrazista, pomocna, dopracowana.
- **Głos marki:** krótkie, konkretne polskie zdania; CTA wprost i bez przesadnych obietnic. Przykłady: „Dobre pomysły zasługują na piękne slajdy.” „Jedno zdanie wystarczy, żeby ruszyć.”
- **Znak i wordmark:** autorski geometryczny znak dwóch nachodzących na siebie slajdów, obok lowercase „decksy” w kroju Bricolage Grotesque.
- **Kolor marki:** kwaśna limonka `#D9F65A` na atramentowym tle `#0A0B0D`.

## Struktura projektu

- `client/src/pages/Landing.tsx` — strona marketingowa, interaktywny podgląd, galerie zdjęć i CTA.
- `client/src/components/brand/Logo.tsx` i `client/public/favicon.svg` — współdzielony znak Decksy w aplikacji i przeglądarce.
- `client/src/components/slides/SlideCanvas.tsx` — płótno demo slajdów w podglądzie; zmieniony tylko tekst marki.
- `client/src/pages/Dashboard.tsx`, `Create.tsx`, `Editor.tsx`, `Present.tsx` — dotychczasowe funkcje aplikacji; zachowane.
- `client/public/images/` — zoptymalizowane zdjęcia i znak marki dla landing page oraz metadanych.
- `client/index.html`, `client/public/manus-routes.json`, `README.md`, `TODO.md` — metadane i dokumentacja projektu.
