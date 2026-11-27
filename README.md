[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/NftArt7/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/NftArt7/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

# Indonesia in Numbers

A national statistics site for Indonesia: population 283.5m (2024), GDP $1.40tn, GDP per capita $4,925, growth 5.03%, poverty 8.57% — with six linked pages (Home, Population, Economy, Provinces, People, About), hand-drawn SVG charts, a searchable/sortable table of all 38 provinces with a working CSV download, and every figure sourced (World Bank WDI 2024, BPS, Bank Indonesia, UN WPP 2024, ILO). All figures were verified against live sources before they were typed in; the About page lists all 7 sources and notes where sources disagree (BPS 4.91% vs ILO-modelled 3.3% unemployment).

The site is plain static files in `app/` (index.html, style.css, ES modules, no build step, no libraries, no network requests) and runs offline in a desktop or phone browser. `main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. Two runs produce byte-identical output.

Built for the [best-national-statistics-site-20261126-0539 bounty on make.fun](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Then open `out/app/index.html` in a browser (or serve `out/` statically).

## Referral

Try make.fun yourself: https://make.fun/r/7q6eysa2
