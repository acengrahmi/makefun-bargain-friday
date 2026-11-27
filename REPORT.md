# REPORT — Bargain Friday (black-friday-deal-finder-01)

Site: **Bargain Friday** — an original deal board (dark navy + amber identity,
no copied brand, text or images). 32 deals, 5 stores (Amazon, Best Buy,
Costco, Target, Walmart), 12 categories. Sorted by biggest discount first;
search + filters for category, store and minimum discount; sort by discount,
saving or price. Same-product cross-store comparisons included (MacBook Air
M5 Amazon $989 vs Best Buy $1,049; Dyson V9 Amazon $270 vs Target $269.99).

## Deals — how they were checked

Every deal was found and read in this session, 27 Nov 2026 (Black Friday),
from the store or deals source named on its card; check time on every card:
**27 Nov 2026, 06:30 UTC**. Sources used:

- CNN Underscored Amazon Black Friday list (updated 25 Nov 2026)
- BeeBulletin Black Friday deals table (checked 24 Nov 2026; Best Buy
  corporate release 17 Nov 2026; Nintendo.com; Costco.com)
- 9to5Toys via BeeBulletin (23 Nov) and 9to5Google (12 Nov)
- FlashDealFeed Target Black Friday list (prices checked 25 Nov 2026)
- Product Bible Amazon Black Friday deals (checked 19 Nov 2026)
- TechResearchOnline, Neeshu, Walmart Black Friday ad lists (21–25 Nov 2026)
- Medium Black Friday shortlist (26 Nov 2026, Dyson Airwrap only)

Store links are the stores' own search pages for the exact product
(same pattern the kit starter uses). Discounts are computed from the two
prices in code (`discountPct` in deals.js), so the shown % always matches.
Verdicts: 10 NEW LOW, 19 STRONG DEAL, 3 ROUTINE SALE (Switch 2 bundle,
Quest 3S, iPad 11 — small cuts, labelled honestly with the reason).

## Validation

- `node` data check: 32 deals, 0 with missing/ bad price, URL, source or
  evidence; 0 duplicate ids; discount range 9–60%.
- `MAKEFUN_OUTPUT_DIR=out node main.ts` run twice (out vs out2):
  **byte-identical output** (`diff -r` clean). dossier.json 805,886 bytes.
- Dossier Totals: first load **5 files, 8,133 bytes gzip-9** (26,520 raw);
  0 files loaded later by import(); whole app 5 files, 26,520 bytes.
- No forbidden APIs: no eval / new Function / service worker / cookie /
  fetch / XHR / WebSocket in app/. The only absolute URLs in app/ are the
  store links (anchor hrefs, not loads). No external script, stylesheet,
  font or image.
- Screenshots: 4 PNGs, all under 256 KiB (195,463 / 148,245 / 91,611 /
  145,124 bytes), long side ≤ 1280, short side ≥ 360.
  1-cover.png — desktop, all 32 deals sorted by discount.
  2-filtered.png — Category=Audio + 40% or more: "Showing 3 of 32 deals".
  3-phone.png — 390×1200 phone view, full deal card visible.
  4-search.png — search "dyson": "Showing 4 of 32 deals", incl. the
  Dyson V9 at both Amazon and Target.
- Every screenshot viewed by the builder.

## Iterations

1. First screenshots taken; cover and phone shots showed the first card
   row cut mid-card on desktop and no full card on the phone.
2. Retook the cover at 1280×1000 and the phone shot at 390×1200 so two
   full card rows (desktop) and one full card (phone) are visible.
   No code change was needed — layout, filters and search all worked
   on first render; the iteration was framing only.

## Notes for bundling / submitting

- main.ts was written by the builder in this session (3 write/edit
  messages); vendor/makefun-frontend.ts is the kit copy, unchanged
  (verified with diff). LICENSE is MIT with an SPDX line.
- Workdir contains no GitHub repo and nothing was submitted, per task.
- Caution: prices were verified against the sources above on 27 Nov
  2026; they move during Black Friday week, and the site itself tells
  shoppers to confirm the live price at the store before buying.
