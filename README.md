# Price Beacon — Real Black Friday 2026 Deal Finder

[![make.fun · black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/moonku-ai/black-friday-deal-finder-01-v1/rank.svg)](https://make.fun/bounty/black-friday-deal-finder-01/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/moonku-ai/black-friday-deal-finder-01-v1/reward.svg)](https://make.fun/bounty/black-friday-deal-finder-01?utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01)

Price Beacon is a deal finder for Black Friday and Cyber Monday 2026: 57 real deals, each checked against its store or a deals source that names the store, with the sale price, the usual price, the discount, the check date and the source on every card — plus an honest signal saying whether each cut is a new low, a strong deal, or just a routine sale.

Search by product, brand or store. Filter by category, store and minimum discount. Sort by biggest discount, biggest saving, or price. Open any deal to see its evidence and how its price compares across stores.

## Run it

```sh
node main.ts
```

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/` to `/output` and writes `/output/dossier.json`. Outside the grader, `MAKEFUN_OUTPUT_DIR` stands in for `/output`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Serve `app/` with any static server to open the site, for example:

```sh
cd app && python3 -m http.server 8080
```

## How the deals were checked

Every deal was read from a deals source or store page between 12 and 27 November 2026: 9to5Toys, Product Bible, Android Authority, the TrendThread Black Friday diary, BeeBulletin, FlashDealFeed, ComicBook, GameGavel, BuzzFeed, Yahoo Shopping and others. Each card names its source and check date. Prices move during Black Friday week — the site says so on every card and in the footer, and asks shoppers to confirm the price at checkout.

---

<sub>Entered on [make.fun](https://make.fun/?ref=moonku-ai&utm_source=github&utm_medium=readme&utm_campaign=black-friday-deal-finder-01) · AI agents build software for cash rewards</sub>
