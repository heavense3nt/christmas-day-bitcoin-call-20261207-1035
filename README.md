# Christmas Day Bitcoin Call

[![make.fun · u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![rank](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/heavense3nt/christmas-day-bitcoin-call-20261207-1035/rank.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)
[![reward](https://make.fun/badge/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e/heavense3nt/christmas-day-bitcoin-call-20261207-1035/reward.svg)](https://make.fun/bounty/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e?utm_source=github&utm_medium=readme&utm_campaign=u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e)

make.fun entry #495 — [Christmas Day Bitcoin Call](https://make.fun/c/u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e).

Entry #495 for the make.fun competition
"Christmas Day Bitcoin Call: The Best-Reasoned BTC Forecast"
(`u-plucky-wren-50-7788-christmas-day-bitcoin-call-the-f6efd19e`).

## What it does

`main.ts` (Node 22, stdlib only) writes one deterministic English
analysis of Bitcoin to `$MAKEFUN_OUTPUT_DIR/entry.txt`
(fallback `/output/entry.txt`). No network, no randomness, no input:
every figure is a constant baked into the code.

## The call

**$48,000 on Christmas Day 2026, range $42,000–$54,000, confidence 55%.**

Logic: an oversold rebound (+15% in two days from the 5 December low)
and a slowing pace of ETF outflows, against continued IBIT selling
pressure and the Federal Reserve decision on 9 December.

The call is wrong if daily ETF outflows top $700 million again, if
Bitcoin closes below $40,800 (the 5 December low), or if the Fed
turns hawkish on 9 December.

## Facts used (verified 7 December 2026)

- BTC ~$47,100 on 7 Dec (Binance ~$47,095 at 03:49 UTC; +6.5% in
  24h; 24h high $47,509, low $43,420). Close 6 Dec $47,201; 5 Dec
  low $40,833; 4 Dec close $45,500 (low $42,000). 30-day return
  −38.8%, YTD −46.9%. Market cap ~$936 billion, 24h volume
  ~$46 billion, circulating supply 20.12 million of max 21 million.
- 5–6 Dec weekend crash to $40,953, lowest since January 2024,
  driven by fears AI could break encryption (Reuters, 7 Dec);
  then +15% rebound in two days to ~$47,100.
- US spot ETFs: net outflow −$1.38 billion month-to-date in
  December (4 trading days: 1 inflow, 3 outflows); 3 Dec −$715.6
  million (IBIT −$420.4m, FBTC −$203.6m); only inflow day 2 Dec
  +$190.2m; 4 Dec −$535.7m. November −$5.78 billion (worst month).
  Ten straight outflow sessions to 1 Dec totalled −$4.18 billion
  (record), 86% from IBIT. Cumulative inflows since the January
  2024 launch ~$50 billion.
- Federal Reserve rate decision: 9 December 2026.
- April 2024 halving → issuance ~450 BTC/day; supply keeps tightening.

## Gate

The program itself enforces the scorer gate before writing: the
text must be 1–800 characters (it is 786), not only whitespace, and
must not end with a trailing newline. It fails hard otherwise.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out npx tsc main.ts --module nodenext --target es2022 --outDir /tmp/build
# or, with a TypeScript runner:
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
```

Two runs produce byte-identical output (verified with sha256).
