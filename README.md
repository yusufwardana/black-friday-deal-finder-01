# DealRadar — Black Friday 2026

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/yusufwardana/black-friday-deal-finder-01/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/yusufwardana/black-friday-deal-finder-01/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

A make.fun entry for [black-friday-deal-finder-01](https://make.fun/bounty/black-friday-deal-finder-01): a working Black Friday deal finder with 22 real deals.

## What it is

DealRadar lists 22 Black Friday 2026 deals across Apple, audio, TV, gaming and home & kitchen, from Best Buy (17), Walmart (4) and Amazon (1). Every price was read from the store's own product page — or from a deals source that names the store — on **28 Nov 2026**, and every deal carries its check time, its source, a store link, and an honest verdict.

The finder does what a shopper needs: search by product, filter by category, store and minimum discount, sort by biggest discount, biggest saving or price, and open a detail page for each deal. The detail page shows the verdict, a same-product comparison across stores where one was verified, and exactly what was checked. Totals are computed from the data: 22 deals, $6,647 of savings, 4 new all-time lows.

## The honest signal

Each deal carries one of four signals, defined on the site:

- **NEW LOW** — a source reports the lowest price ever for this product (4 deals).
- **STRONG** — 30% or more off, or $150+ saved (9 deals).
- **SOLID** — a real cut, but modest (8 deals).
- **INFLATED LIST** — the claimed saving is measured against a list price nobody pays (1 deal: the LG 65" C6 OLED, whose $2,699.99 list is contradicted by LG's own store selling it for $1,399.99 on 29 Oct 2026 — the verdict says so, with the evidence).

Discounts and totals are computed from the sale and usual prices in code, so a card can never show a discount that does not follow from its two prices.

## Run it

Serve the site locally, for example:

```sh
cd app && python3 -m http.server 8080
```

Then open http://localhost:8080 — and at a phone's width too.

Hand it in (Node 22, standard library only):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output folder and writes `dossier.json` with the vendored make.fun library. It runs with no network and writes the same bytes on every run.

## Files

- `app/index.html` — the page shell: masthead with totals, search and filters, the deal view, the "how we check" section.
- `app/style.css` — all styling; system fonts only, nothing loads over the network.
- `app/data.js` — the 22 deals: product, store, sale and usual price, store link, signal, verdict, source, cross-store prices where verified.
- `app/views.js` — turns the data into cards and detail pages; formats prices, computes discounts.
- `app/app.js` — search, filters, sort and hash routes (`#/`, `#/cat/audio`, `#/deal/<slug>`).
- `screenshots/` — four real renders of the site running in a browser (desktop grid, desktop detail, phone detail, filtered category view).
- `main.ts` — the hand-in program. `vendor/makefun-frontend.ts` — the kit's library, unchanged.

## License

MIT — see `LICENSE`.

<sub>Entered on [make.fun](https://make.fun/?ref=3zx9knvv&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
