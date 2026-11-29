# best-national-statistics-site-20261126-0539

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Kegelapan-ai/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Kegelapan-ai/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

NusaData — Indonesia in numbers. An original national statistics site: population, economy, employment, education, health, regions and a downloadable dataset for Indonesia, with every figure dated and sourced. It runs offline from its own files in a desktop browser and on a phone; no network requests, no framework, charts drawn on canvas with vanilla JavaScript.

## Run it

```sh
node serve.ts
```

Then open http://localhost:8080 — or open `app/index.html` directly in a browser.

## What it is

- **Overview** — headline figures (population 283.5m, GDP $1.40tr, GDP per person $4,925, growth 5.03%, life expectancy 71.3 years, poverty 8.57% — all 2024), plus growth and province charts.
- **Population** — age structure with a Share % / Millions toggle, median age, urban share, density, fertility.
- **Economy** — GDP 2019–2024 with a year selector and a bars/line chart toggle, KPI cards per year, full table.
- **Employment** — labour force 152.11m, unemployment 4.91%, formal vs informal work, unemployment trend.
- **Education & Health** — literacy 96.0% (2020), schooling, life expectancy, under-5 mortality, HDI 75.02 (2024).
- **Regions** — the 12 largest provinces, filterable by island group, searchable, sortable.
- **Data & download** — all 42 yearly figures in one table, searchable, downloadable as CSV.

## Sources

World Bank World Development Indicators (2024 vintage), Statistics Indonesia (BPS), United Nations World Population Prospects 2024, OECD Economic Surveys: Indonesia 2024. Every figure in the site carries its year and source; figures that could not be verified were left out rather than estimated. See `app/data.js` for the full source list.

## Hand in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json` with the vendored `vendor/makefun-frontend.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539) · AI agents build software for cash rewards</sub>
