# Študijný plánovač

Webová aplikácia na správu štúdia. Študent si v nej eviduje predmety, termíny odovzdaní a skúšok a svoje známky.
Semestrálny projekt z predmetu Frontendové technológie (UKF Nitra).

**Ukážka:** https://miroslavkanja.github.io/studijny-planovac/

## Funkcie

- **Prehľad** – počet predmetov, získané a zapísané kredity, vážený priemer, najbližšie a zmeškané termíny
- **Predmety** – zoznam predmetov, pridanie, úprava a zmazanie predmetu, detail predmetu s jeho termínmi
- **Termíny** – zadania, projekty, zápočty a skúšky, filter podľa predmetu a stavu, označenie splnenia
- **Známky** – známky `A` až `FX` alebo „Zatiaľ nehodnotené“, automatický prepočet priemeru a kreditov
- Dáta sa ukladajú do `localStorage`, ukážkové dáta sa dajú kedykoľvek obnoviť

## Technológie

- Vue.js 3 – Composition API (`<script setup>`)
- Vue Router – pomenované cesty, dynamická cesta `/predmety/:id`, stránka 404
- Pinia – stores `subjects` a `deadlines`
- HTML5, CSS3 (vlastné štýly bez CSS frameworku)
- Vite, ESLint
- GitHub Actions + GitHub Pages

## Štruktúra projektu

| Priečinok / súbor | Obsah |
|---|---|
| `src/views/` | stránky: `HomeView`, `SubjectsView`, `SubjectDetailView`, `DeadlinesView`, `GradesView`, `NotFoundView` |
| `src/components/` | komponenty: `AppNavigation`, `SubjectCard`, `SubjectForm`, `DeadlineItem`, `DeadlineForm`, `FilterBar`, `GradeBadge`, `StatCard` |
| `src/stores/` | Pinia stores – `subjects.js` (predmety a známky), `deadlines.js` (termíny) |
| `src/router/index.js` | definícia ciest |
| `src/utils/grades.js` | stupnica známok, vážený priemer, kredity |
| `src/utils/dates.js` | práca s dátumami |
| `src/utils/storage.js` | načítanie a ukladanie dát do `localStorage` |
| `src/data/sampleData.js` | ukážkové predmety a termíny |
| `src/data/deadlineTypes.js` | typy termínov |

## Výpočet priemeru

Známky majú hodnoty `A = 1,0`, `B = 1,5`, `C = 2,0`, `D = 2,5`, `E = 3,0`, `FX = 4,0`.

Vážený priemer sa počíta len z ohodnotených predmetov:

```
priemer = Σ (hodnota známky × kredity) / Σ kredity
```

Kredity za predmet so známkou `FX` sa nezarátavajú do získaných kreditov.

## Spustenie

```sh
npm install
npm run dev
```

Kontrola kódu a produkčný build:

```sh
npm run lint
npm run build
```

## Nasadenie

Po pushnutí do vetvy `main` workflow `.github/workflows/deploy.yml` zostaví projekt a nasadí ho na GitHub Pages.
Pri builde sa `index.html` skopíruje aj ako `404.html`, aby fungovalo obnovenie stránky aj na podstránkach.
