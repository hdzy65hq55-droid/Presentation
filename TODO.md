# Decksy — TODO

Cel: wizualny prototyp aplikacji webowej do tworzenia prezentacji z pomocą AI. Wyłącznie warstwa interfejsu — bez realnych modeli AI i backendu. Wszystkie treści, miniatury i wyniki generowania są danymi demonstracyjnymi, a interakcje działają po stronie klienta.

## 1. System wizualny i szkielet aplikacji

- [x] Spójny system interfejsu: ciemny panel roboczy, jasne płótno slajdu.
- [x] Typografia, paleta, siatka i komponenty bazowe (przyciski, pola, selektory, modal, toast).
- [x] Powiadomienia toast, stany ładowania i responsywność od telefonu do desktopu.
- [x] Routing: landing, biblioteka, kreator, edytor, tryb prezentacji; manifest `/manus-routes.json`.

## 2. Landing page

- [x] Hero z żywym podglądem slajdów i wezwaniem do utworzenia pierwszej prezentacji.
- [x] Sekcja możliwości AI, krok po kroku działania, pasek motywów, dowód społeczny, stopka.
- [x] CTA prowadzące do kreatora i do biblioteki decków.

## 3. Biblioteka decków (dashboard)

- [x] Karty prezentacji z miniaturami i metadanymi (liczba slajdów, data edycji, motyw).
- [x] Wyszukiwarka działająca na tytule i opisie.
- [x] Filtry (wszystkie / gotowe / szkice / ulubione) oraz sortowanie (ostatnio edytowane, tytuł, liczba slajdów).
- [x] Stan pusty z akcją wyczyszczenia filtrów i akcja nowej prezentacji.
- [x] Widoki nawigacji: Prezentacje, Ostatnie, Ulubione, Szablony.

## 4. Kreator AI

- [x] Pole opisu tematu z podpowiedziami.
- [x] Wybór odbiorcy, tonu i liczby slajdów.
- [x] Animowany stan generowania z krokami postępu.
- [x] Ekran propozycji z wyborem motywu i podglądem na żywo.
- [x] Przejście do edytora z wygenerowanym deckiem (dane demonstracyjne).

## 5. Edytor slajdów

- [x] Lista slajdów z miniaturami i przeciąganiem kolejności.
- [x] Edycja tekstu w miejscu (tytuł, podtytuł, punkty, cytat, statystyki).
- [x] Wybór układu: tytuł, punkty, cytat, obraz, statystyki, sekcja, porównanie, os czasu.
- [x] Dodawanie i usuwanie slajdów.
- [x] Panel podglądu obok edytora: nawigacja między slajdami, skalowanie, powiększenie do pełnego ekranu.

## 6. Motywy i tryb prezentacji

- [x] Przełącznik motywów i palet zmieniający typografię oraz wygląd wszystkich slajdów na żywo.
- [x] Tryb prezentacji pełnoekranowej z obsługą klawiatury, licznikiem slajdów i paskiem postępu.
- [x] Modal udostępniania i eksportu (link, PDF, PPTX) jako wizualna demonstracja bez realnego działania.

## 7. Nowa marka i premium landing page

- [x] „Zmien nazwe na decksy” — widoczna marka, znak, favicon, tytuły/metadane, stopki oraz nazwa projektu są spójne w całej aplikacji.
- [x] „zrób ja super ładna taką premium” — odświeżony landing Decksy ma spójny, wyrafinowany styl redakcyjny, wyraźną typografię, dopracowaną hierarchię i responsywny układ, zachowując dotychczasowe ścieżki oraz funkcje.
- [x] „z prawdziwymi zdj i animacjami i wogóle” — landing wykorzystuje prawdziwe zdjęcia, lokalnie zoptymalizowane obrazy, animowany podgląd i płynne efekty interakcji z obsługą ograniczenia ruchu.
- [x] „zapomnij już o tej puszce i reszcie […] dodaj jakiś model 3d i animacje z nim zamiast tej co ja teraz dodałeś i wymyśl samemu jakoś tą animację” — otwierającą sekwencję przed hero zastępuje autorski model 3D z animacją reagującą na przewijanie; zdjęcia w przykładowych prezentacjach pozostają.
- [x] „daj figurę człowieka w 3 d i w okół niego napisy” — zamiast rzeźby slajdów intro przedstawia stylizowaną postać 3D, a krótkie hasła pojawiają się wokół niej w rytm przewijania.
- [x] „zmień ten model i spraw żeby tekst na siebie nie nachodził” — postać 3D ma odświeżoną oprawę, a etykiety zajmują osobne, responsywne pola, by się nie nakładały.
- [x] Fałszywe logotypy klientów, oceny i rekomendacje zastąpiono opisem produktu i demonstracyjnymi przykładami.
