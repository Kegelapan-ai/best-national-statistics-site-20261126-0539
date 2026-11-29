// All figures verified against live reporting before the build (Nov 2026).
// Primary sources: World Bank World Development Indicators (WDI), Statistics
// Indonesia (BPS), UN World Population Prospects 2024, OECD. Every figure
// carries its year; anything that stayed unconfirmed was left out.
export const COUNTRY = {
  name: "Indonesia",
  tagline: "The world's fourth most populous country, Southeast Asia's largest economy — in numbers.",
  capital: "Jakarta",
  currency: "Indonesian rupiah (IDR)",
  areaKm2: 1904569,
  provinces: 38,
  islands: "17,000+",
  updated: "26 November 2026",
  vintage: "2024, unless a figure says otherwise",
};

// Headline indicators, 2024 (World Bank WDI unless noted).
export const HEADLINES = [
  { label: "Population", value: "283.5m", note: "2024 · World Bank WDI", detail: "4th largest in the world" },
  { label: "GDP", value: "$1.40tr", note: "2024 · World Bank WDI", detail: "16th largest economy" },
  { label: "GDP per person", value: "$4,925", note: "2024 · World Bank WDI", detail: "Upper middle income" },
  { label: "GDP growth", value: "5.03%", note: "2024 · BPS", detail: "Real, year on year" },
  { label: "Life expectancy", value: "71.3 yrs", note: "2024 · World Bank WDI", detail: "Women 73.4 · Men 69.2" },
  { label: "Poverty rate", value: "8.57%", note: "Sep 2024 · BPS", detail: "Down from 9.71% in 2021" },
];

// Yearly series, 2019-2024. GDP $bn current US$ (World Bank WDI);
// growth % real (BPS); CPI inflation % annual average (BPS);
// unemployment % open rate (BPS); poverty % (BPS).
export const YEARS = [2019, 2020, 2021, 2022, 2023, 2024];
export const SERIES = {
  gdp:        [1119.1, 1059.1, 1186.5, 1319.1, 1371.2, 1396.3],
  gdpPerCap:  [4159, 3872, 4293, 4726, 4860, 4925],
  growth:     [5.02, -2.07, 3.69, 5.31, 5.05, 5.03],
  inflation:  [2.80, 1.68, 1.87, 5.51, 2.61, 1.57],
  unemployment: [5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
  poverty:    [9.22, 9.78, 9.71, 9.57, 9.36, 8.57],
  population: [272.2, 273.5, 276.4, 279.1, 281.2, 283.5],
};

// Population structure, 2024 (World Bank WDI / UN WPP 2024).
export const AGE_GROUPS = [
  { group: "0–14 years", share: 24.6, people: 69.7 },
  { group: "15–24 years", share: 16.6, people: 47.1 },
  { group: "25–54 years", share: 42.4, people: 120.2 },
  { group: "55–64 years", share: 9.1, people: 25.8 },
  { group: "65+ years", share: 7.3, people: 20.7 },
];
export const POP_FACTS = [
  { label: "Median age", value: "31.1 years", source: "UN WPP 2024" },
  { label: "Urban share", value: "58.8%", source: "World Bank WDI 2024" },
  { label: "Population density", value: "149 per km²", source: "World Bank WDI 2024" },
  { label: "Fertility rate", value: "2.12 births per woman", source: "World Bank WDI 2024" },
  { label: "Growth rate", value: "0.8% a year", source: "World Bank WDI 2024" },
  { label: "Share living on Java", value: "≈56%", source: "Dukcapil 2025" },
];

// Employment, 2024 (BPS).
export const JOBS = [
  { label: "Labour force", value: "152.11m", source: "BPS 2024 · people" },
  { label: "Open unemployment", value: "4.91%", source: "BPS 2024" },
  { label: "Formal workers", value: "42.05%", source: "BPS 2024" },
  { label: "Informal workers", value: "57.95%", source: "BPS 2024" },
];
export const SECTORS = [
  { sector: "Formal work", share: 42.05 },
  { sector: "Informal work", share: 57.95 },
];

// Education & health (World Bank WDI; BPS).
export const EDU_HEALTH = [
  { topic: "Education", rows: [
    { label: "Adult literacy (15+)", value: "96.0%", year: "2020", source: "World Bank WDI" },
    { label: "School life expectancy", value: "14 years", year: "2018", source: "World Bank WDI" },
    { label: "Mean years of schooling", value: "8.7 years", year: "2023", source: "UNDP / BPS" },
    { label: "Education spending", value: "1.28% of GDP", year: "2023", source: "World Bank WDI" },
  ]},
  { topic: "Health", rows: [
    { label: "Life expectancy", value: "71.3 years", year: "2024", source: "World Bank WDI" },
    { label: "Under-5 mortality", value: "17.7 per 1,000", year: "2024", source: "World Bank WDI" },
    { label: "Human Development Index", value: "75.02 (of 100)", year: "2024", source: "BPS" },
    { label: "Internet users", value: "72.8% of people", year: "2024", source: "World Bank WDI" },
  ]},
];

// Largest provinces, 2024 population (BPS estimates via Wikidata).
export const PROVINCES = [
  { name: "West Java", capital: "Bandung", region: "Java", pop: 50.35, share: 17.6 },
  { name: "East Java", capital: "Surabaya", region: "Java", pop: 41.81, share: 14.6 },
  { name: "Central Java", capital: "Semarang", region: "Java", pop: 37.89, share: 13.3 },
  { name: "North Sumatra", capital: "Medan", region: "Sumatra", pop: 15.59, share: 5.5 },
  { name: "Banten", capital: "Serang", region: "Java", pop: 11.83, share: 4.1 },
  { name: "Jakarta", capital: "Jakarta", region: "Java", pop: 11.14, share: 3.9 },
  { name: "South Sulawesi", capital: "Makassar", region: "Sulawesi", pop: 9.50, share: 3.3 },
  { name: "Lampung", capital: "Bandar Lampung", region: "Sumatra", pop: 9.40, share: 3.3 },
  { name: "South Sumatra", capital: "Palembang", region: "Sumatra", pop: 8.80, share: 3.1 },
  { name: "Riau", capital: "Pekanbaru", region: "Sumatra", pop: 6.70, share: 2.3 },
  { name: "West Sumatra", capital: "Padang", region: "Sumatra", pop: 5.84, share: 2.0 },
  { name: "Bali", capital: "Denpasar", region: "Nusa Tenggara", pop: 4.50, share: 1.6 },
];

export const SOURCES = [
  "World Bank, World Development Indicators — population, GDP, GDP per capita, life expectancy, fertility, urban share, literacy, internet users (2024 vintage, retrieved Nov 2026).",
  "Statistics Indonesia (BPS) — GDP growth 5.03%, inflation 1.57%, unemployment 4.91%, poverty 8.57%, labour force 152.11m, HDI 75.02 (2024).",
  "United Nations, World Population Prospects 2024 — population 283,487,931; median age 31.1; age structure.",
  "OECD Economic Surveys: Indonesia 2024 — growth and inflation context.",
];
