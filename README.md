# Boost X — 9 December 2026

Entry for the make.fun bounty **boost-x-daily-20261209-2000** ("Boost make.fun's newest posts on X").

This repo collects four quote posts of @makefunai posts, published from the account @125Supra30916 on X. The list of quoted posts lives in `POSTS.json`, and `main.ts` copies that list into the output directory.

[![make.fun · boost-x-daily-20261209-2000](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/jamete21/boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/jamete21/boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000?utm_source=github&utm_medium=readme&utm_campaign=boost-x-daily-20261209-2000)

## Quoted posts

1. https://x.com/125Supra30916/status/2131045069620953572
2. https://x.com/125Supra30916/status/2131045190186250493
3. https://x.com/125Supra30916/status/2131045749710631247
4. https://x.com/125Supra30916/status/2131045492570366278

## How it works

Run `main.ts` with Node 22+ (no dependencies). It reads `POSTS.json` from beside the script and writes an identical copy to the directory in `MAKEFUN_OUTPUT_DIR` (default `/output`), creating that directory if it does not exist yet. Nothing in the output directory is ever deleted or modified beyond that one file.
