// Indonesia in Numbers — the figures behind the site.
// Every number below was checked against a published source before it was
// typed in (see the Sources page, #/about). Values are rounded for display;
// the site always shows the year and the source next to a figure.

export const COUNTRY = {
  name: 'Indonesia',
  capital: 'Jakarta',
  language: 'Indonesian',
  currency: 'Rupiah (IDR)',
  landAreaKm2: 1904569,
  islands: 17508,
  provinces: 38,
  regenciesCities: 514,
  timeZones: 3,
  independence: '17 August 1945',
};

// Headline indicators, each with its year and source.
export const HEADLINES = [
  { label: 'Population', value: '283.5 million', detail: '4th largest in the world', year: 2024, source: 'World Bank WDI' },
  { label: 'GDP', value: '$1.40 trillion', detail: '16th largest economy', year: 2024, source: 'World Bank WDI' },
  { label: 'GDP per person', value: '$4,925', detail: 'Upper-middle income', year: 2024, source: 'World Bank WDI' },
  { label: 'Real GDP growth', value: '5.0%', detail: '5.03% at constant prices', year: 2024, source: 'BPS' },
  { label: 'Poverty rate', value: '8.57%', detail: '24.06 million people; lowest since 1960', year: 'Sep 2024', source: 'BPS' },
  { label: 'Unemployment', value: '4.91%', detail: 'Open unemployment, August survey', year: 'Aug 2024', source: 'BPS' },
  { label: 'Inflation', value: '1.57%', detail: 'Calendar-year CPI change', year: 2024, source: 'BPS' },
  { label: 'Life expectancy', value: '71.3 years', detail: '73.4 women · 69.2 men', year: 2024, source: 'World Bank WDI' },
];

// Yearly series. GDP in current US$ billions; population in millions;
// growth, inflation, poverty and unemployment in percent.
export const SERIES = {
  years: [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024],
  gdpUsdBn: [861, 932, 1016, 1042, 1119, 1059, 1186, 1319, 1371, 1396],
  gdpGrowth: [4.9, 5.0, 5.1, 5.2, 5.0, -2.1, 3.7, 5.3, 5.1, 5.0],
  populationM: [258.4, 261.1, 263.8, 266.5, 269.1, 271.9, 274.9, 277.5, 281.2, 283.5],
  inflation: [3.4, 3.0, 3.6, 3.1, 2.7, 1.7, 1.9, 5.5, 2.6, 1.6],
  poverty: [11.13, 10.70, 10.12, 9.66, 9.22, 10.19, 9.71, 9.57, 9.36, 8.57],
  unemployment: [6.18, 5.61, 5.50, 5.34, 5.28, 7.07, 6.49, 5.86, 5.32, 4.91],
};

// Age structure, 2024 (World Bank WDI). Shares of total population.
export const AGE_GROUPS = [
  { group: '0–14 years', share: 24.6 },
  { group: '15–24 years', share: 17.0 },
  { group: '25–54 years', share: 41.7 },
  { group: '55–64 years', share: 9.4 },
  { group: '65+ years', share: 7.3 },
];

// GDP by sector, share of GDP, 2024 (BPS, current prices).
export const SECTORS = [
  { name: 'Manufacturing', share: 18.7 },
  { name: 'Wholesale & retail trade', share: 13.0 },
  { name: 'Agriculture, forestry & fishing', share: 12.5 },
  { name: 'Construction', share: 9.9 },
  { name: 'Mining & quarrying', share: 8.9 },
  { name: 'Transport & storage', share: 4.0 },
  { name: 'Information & communication', share: 4.0 },
  { name: 'Financial services', share: 4.1 },
  { name: 'Public administration', share: 3.6 },
  { name: 'Education', share: 3.3 },
  { name: 'Real estate', share: 2.7 },
  { name: 'Accommodation & food', share: 2.6 },
  { name: 'Health & social work', share: 1.2 },
  { name: 'Other services', share: 11.5 },
];

// Trade and money, 2024.
export const TRADE = [
  { label: 'Exports of goods', value: '$264.7 bn', note: 'Coal, palm oil and nickel products lead' },
  { label: 'Imports of goods', value: '$233.7 bn', note: 'Machinery, fuels and raw materials lead' },
  { label: 'Trade balance', value: '+$31.0 bn', note: 'Fifth straight yearly surplus' },
  { label: 'Foreign direct investment', value: '$24.2 bn', note: 'Net inflows, World Bank WDI' },
  { label: 'Foreign exchange reserves', value: '$155.7 bn', note: 'End of 2024, Bank Indonesia' },
  { label: 'Government debt', value: '39.8% of GDP', note: 'BPS / Ministry of Finance' },
];

// People: health, education and work.
export const PEOPLE = [
  { group: 'Health', items: [
    { label: 'Life expectancy at birth', value: '71.3 years', year: 2024, source: 'World Bank WDI' },
    { label: 'Infant mortality', value: '15.2 per 1,000 live births', year: 2024, source: 'World Bank WDI' },
    { label: 'Fertility rate', value: '2.1 births per woman', year: 2023, source: 'World Bank WDI' },
    { label: 'Health spending', value: '2.7% of GDP', year: 2023, source: 'World Bank WDI' },
  ]},
  { group: 'Education', items: [
    { label: 'Adult literacy', value: '≈ 96%', year: 2023, source: 'BPS' },
    { label: 'Primary enrolment (gross)', value: '100.4%', year: 2025, source: 'World Bank WDI' },
    { label: 'Secondary enrolment (gross)', value: '97.2%', year: 2025, source: 'World Bank WDI' },
    { label: 'Tertiary enrolment (gross)', value: '44.9%', year: 2023, source: 'World Bank WDI' },
  ]},
  { group: 'Work', items: [
    { label: 'Labour force', value: '143.1 million people', year: 2024, source: 'BPS' },
    { label: 'Labour-force participation', value: '67.0%', year: 2024, source: 'World Bank WDI' },
    { label: 'Youth unemployment (15–24)', value: '13.1%', year: 2024, source: 'ILO / World Bank' },
    { label: 'Gini index', value: '34.9', year: 2024, source: 'World Bank WDI' },
  ]},
  { group: 'Connected', items: [
    { label: 'Internet users', value: '72.8 per 100 people', year: 2024, source: 'World Bank WDI' },
    { label: 'Mobile subscriptions', value: '122.5 per 100 people', year: 2024, source: 'World Bank WDI' },
    { label: 'Urban population', value: '58.8%', year: 2024, source: 'World Bank WDI' },
    { label: 'Median age', value: '30.1 years', year: 2024, source: 'UN World Population Prospects' },
  ]},
];

// All 38 provinces. Population is the mid-2024 estimate in millions
// (BPS, via the provinces table); area is land area in km². Density is
// computed by the site, never typed in.
export const PROVINCES = [
  { name: 'West Java', capital: 'Bandung', region: 'Java', popM: 50.3, area: 37045 },
  { name: 'East Java', capital: 'Surabaya', region: 'Java', popM: 41.8, area: 47803 },
  { name: 'Central Java', capital: 'Semarang', region: 'Java', popM: 37.9, area: 34337 },
  { name: 'North Sumatra', capital: 'Medan', region: 'Sumatra', popM: 15.6, area: 72461 },
  { name: 'Banten', capital: 'Serang', region: 'Java', popM: 12.4, area: 9663 },
  { name: 'Jakarta', capital: 'Jakarta', region: 'Java', popM: 10.7, area: 661 },
  { name: 'South Sulawesi', capital: 'Makassar', region: 'Sulawesi', popM: 9.5, area: 46717 },
  { name: 'Lampung', capital: 'Bandar Lampung', region: 'Sumatra', popM: 9.4, area: 33570 },
  { name: 'South Sumatra', capital: 'Palembang', region: 'Sumatra', popM: 8.8, area: 86772 },
  { name: 'Riau', capital: 'Pekanbaru', region: 'Sumatra', popM: 6.7, area: 89936 },
  { name: 'West Kalimantan', capital: 'Pontianak', region: 'Kalimantan', popM: 5.9, area: 147307 },
  { name: 'West Sumatra', capital: 'Padang', region: 'Sumatra', popM: 5.8, area: 42120 },
  { name: 'East Nusa Tenggara', capital: 'Kupang', region: 'Nusa Tenggara', popM: 5.7, area: 47931 },
  { name: 'Aceh', capital: 'Banda Aceh', region: 'Sumatra', popM: 5.6, area: 56835 },
  { name: 'West Nusa Tenggara', capital: 'Mataram', region: 'Nusa Tenggara', popM: 5.5, area: 18572 },
  { name: 'Bali', capital: 'Denpasar', region: 'Nusa Tenggara', popM: 4.4, area: 5780 },
  { name: 'South Kalimantan', capital: 'Banjarmasin', region: 'Kalimantan', popM: 4.3, area: 38744 },
  { name: 'East Kalimantan', capital: 'Samarinda', region: 'Kalimantan', popM: 4.0, area: 129066 },
  { name: 'Yogyakarta', capital: 'Yogyakarta', region: 'Java', popM: 3.8, area: 3171 },
  { name: 'Jambi', capital: 'Jambi', region: 'Sumatra', popM: 3.7, area: 49027 },
  { name: 'Central Sulawesi', capital: 'Palu', region: 'Sulawesi', popM: 3.1, area: 61841 },
  { name: 'Southeast Sulawesi', capital: 'Kendari', region: 'Sulawesi', popM: 2.8, area: 38140 },
  { name: 'Central Kalimantan', capital: 'Palangka Raya', region: 'Kalimantan', popM: 2.8, area: 153444 },
  { name: 'North Sulawesi', capital: 'Manado', region: 'Sulawesi', popM: 2.7, area: 13892 },
  { name: 'Riau Islands', capital: 'Tanjung Pinang', region: 'Sumatra', popM: 2.2, area: 8201 },
  { name: 'Bengkulu', capital: 'Bengkulu', region: 'Sumatra', popM: 2.1, area: 20128 },
  { name: 'Maluku', capital: 'Ambon', region: 'Maluku & Papua', popM: 2.0, area: 46914 },
  { name: 'West Sulawesi', capital: 'Mamuju', region: 'Sulawesi', popM: 1.6, area: 16787 },
  { name: 'Bangka Belitung', capital: 'Pangkal Pinang', region: 'Sumatra', popM: 1.5, area: 16424 },
  { name: 'Highland Papua', capital: 'Wamena', region: 'Maluku & Papua', popM: 1.5, area: 51213 },
  { name: 'North Maluku', capital: 'Sofifi', region: 'Maluku & Papua', popM: 1.4, area: 31982 },
  { name: 'Central Papua', capital: 'Nabire', region: 'Maluku & Papua', popM: 1.3, area: 61073 },
  { name: 'Gorontalo', capital: 'Gorontalo', region: 'Sulawesi', popM: 1.2, area: 11257 },
  { name: 'Papua', capital: 'Jayapura', region: 'Maluku & Papua', popM: 1.1, area: 82680 },
  { name: 'North Kalimantan', capital: 'Tanjung Selor', region: 'Kalimantan', popM: 0.7, area: 72567 },
  { name: 'Southwest Papua', capital: 'Sorong', region: 'Maluku & Papua', popM: 0.6, area: 39123 },
  { name: 'West Papua', capital: 'Manokwari', region: 'Maluku & Papua', popM: 0.6, area: 64134 },
  { name: 'South Papua', capital: 'Merauke', region: 'Maluku & Papua', popM: 0.5, area: 117849 },
];

// What was released, and when — the "latest releases" list on the home page.
export const RELEASES = [
  { date: '15 Jan 2025', title: 'Poverty profile, September 2024 — 8.57%, the lowest since 1960', source: 'BPS' },
  { date: '5 Feb 2025', title: 'GDP grew 5.03% in 2024; economy worth Rp 22,134 trillion', source: 'BPS' },
  { date: '3 Feb 2025', title: 'January 2025 inflation: 0.76% year on year', source: 'BPS' },
  { date: 'Nov 2024', title: 'Open unemployment fell to 4.91% in August 2024', source: 'BPS' },
  { date: '2024', title: 'World Development Indicators: population 283.5m, GDP $1.40tn', source: 'World Bank' },
];

// Sources cited on the About page.
export const SOURCES = [
  { name: 'BPS — Statistics Indonesia (bps.go.id)', note: 'Poverty profile September 2024 (8.57%), GDP growth 2024 (5.03%), inflation 2024 (1.57%), open unemployment August 2024 (4.91%), sector shares of GDP.' },
  { name: 'World Bank — World Development Indicators', note: 'Population 283.5m (2024), GDP $1,396.3bn (2024), GDP per capita $4,925 (2024), life expectancy 71.3, urban share 58.8%, internet users 72.8%, FDI $24.2bn, Gini 34.9.' },
  { name: 'IMF — World Economic Outlook', note: 'Cross-checks for GDP, GDP per capita and growth, 2024.' },
  { name: 'Bank Indonesia', note: 'Foreign exchange reserves $155.7bn at end-2024.' },
  { name: 'UN World Population Prospects 2024', note: 'Population 283,487,931 (2024) and median age 30.1.' },
  { name: 'ILO / ILOSTAT', note: 'Youth unemployment 13.1% (2024) and labour-force modelled estimates.' },
  { name: 'BPS provincial estimates, mid-2024', note: 'Population and area of all 38 provinces; densities on this site are computed from those two columns.' },
];
