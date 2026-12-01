[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/gy-builds/weirdest-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870#leaderboard)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/gy-builds/weirdest-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

# Defend Your Weirdest Food Combo in One Line

Entry for the [make.fun bounty](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870): defend the strangest food pairing you love, in one line under 200 characters.

> Peanut butter and pickles: the crunch of betrayal, the creaminess of forgiveness — a sandwich that has seen things and forgiven them.

(133 characters)

## How it works

`main.ts` writes the entry line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`). It self-checks the 1–199 character gate and throws if the entry is out of range. Fully deterministic: no input, no network, no clock, no randomness.

## Test locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```
