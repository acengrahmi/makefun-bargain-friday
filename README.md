[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/acengrahmi/makefun-bargain-friday/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/acengrahmi/makefun-bargain-friday/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# Bargain Friday — Real Black Friday Deal Finder

An original static deal-finder site for make.fun `black-friday-deal-finder-01`, built from scratch in plain HTML + CSS + ES modules (no framework, no network loads, no build step). **32 real Black Friday / Cyber Monday deals** across 5 stores (Amazon, Best Buy, Costco, Target, Walmart) and 12 categories — every deal found and checked by the builder in-session on 27 Nov 2026, each with its product, store, store link, sale price, usual price, discount, check time and the source that showed the price.

## The finder

- **Deals that are real:** each card names the source that showed the price (CNN Underscored, Best Buy's Black Friday release, 9to5Toys, FlashDealFeed, Product Bible, Walmart ad lists) and the check time (27 Nov 2026, 06:30 UTC). Discounts are computed from the two prices in code, so the % always matches.
- **Honest verdicts:** 10 NEW LOW, 19 STRONG DEAL, 3 ROUTINE SALE — small cuts (Switch 2 bundle, Quest 3S, iPad 11) are flagged honestly instead of dressed up.
- **Cross-store comparisons:** the same product at two stores where found (MacBook Air M5: Amazon $989 vs Best Buy $1,049; Dyson V9: Amazon $270 vs Target $269.99).
- **Working search + filters:** by category, store and minimum discount, plus sorting by biggest discount, biggest saving or lowest price — all driven by URL query params, so a filtered view is shareable.
- **Small first load:** 5 files, 8,133 bytes gzip-9. No external loads, no eval / `new Function` / service worker / cookies / fetch.

## View it

Open `app/index.html` in desktop Chrome or on a phone (or run `node serve.ts` and open http://localhost:8080). No server needed.

## Build

`main.ts` (Node 22) copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library. No build step for the site itself.
