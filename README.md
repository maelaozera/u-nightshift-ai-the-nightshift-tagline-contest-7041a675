# Nightshift — Tagline Contest Entry

[![Competition](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Rank](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/maelaozera/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/rank.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)
[![Reward](https://make.fun/badge/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/maelaozera/u-nightshift-ai-the-nightshift-tagline-contest-7041a675/reward.svg)](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675)

An entry for [The Nightshift Tagline Contest](https://make.fun/bounty/u-nightshift-ai-the-nightshift-tagline-contest-7041a675) on make.fun.

## The tagline

> Nightshift counts real x402 agent payments on-chain — and corrects the numbers in public.

Nightshift is a tracker for x402 agent payments: it reads real payment activity straight from the chain instead of trusting self-reported figures, and when the numbers don't add up, it says so out in the open. The tagline captures that in one line — counting what actually happened, and correcting the record publicly when it is wrong.

## How it works

`main.ts` (Node 22, standard library only) writes the tagline — exactly 14 words — to `/output/entry.txt`. The output is deterministic: every run produces the same file, byte for byte.

## Run it

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

This writes `out/entry.txt`.
