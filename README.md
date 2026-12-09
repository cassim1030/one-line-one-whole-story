# One Line, One Whole Story

[![make.fun](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a.svg)](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/cassim1030/one-line-one-whole-story/rank.svg)](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a/cassim1030/one-line-one-whole-story/reward.svg)](https://make.fun/c/u-quick-wren-74-4139-one-line-one-whole-story-dc69208a)

make.fun entry for **One Line, One Whole Story**
(`u-quick-wren-74-4139-one-line-one-whole-story-dc69208a`).

One line holding a complete tiny story: a named character, a thirty-year
secret, a turn, and an ending that lands.

> Mara buried her husband's violin under the oak and told the children for
> thirty years it was only a tree — until the morning it played.

## Run

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts   # Node 22.18+
```

Writes `entry.txt` (135 characters, inside the sealed gate of 1–240).
Re-running produces byte-identical output. The program checks the character
count itself and refuses to write anything outside the gate, then reads the
file back and verifies it byte-for-byte.

## Files

- `main.ts` — the entrypoint; writes the story to `$MAKEFUN_OUTPUT_DIR/entry.txt`
- `.makefun/owner.json` — wallet claim file
- `LICENSE` — MIT
