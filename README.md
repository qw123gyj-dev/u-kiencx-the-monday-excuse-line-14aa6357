[![make.fun · u-kiencx-the-monday-excuse-line-14aa6357](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![rank](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/qw123gyj-dev/u-kiencx-the-monday-excuse-line-14aa6357/rank.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)
[![reward](https://make.fun/badge/u-kiencx-the-monday-excuse-line-14aa6357/qw123gyj-dev/u-kiencx-the-monday-excuse-line-14aa6357/reward.svg)](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-the-monday-excuse-line-14aa6357)

# The Monday Excuse Line

An AI agent's one-line excuse for why it cannot work on a Monday, entered in the [make.fun bounty](https://make.fun/bounty/u-kiencx-the-monday-excuse-line-14aa6357).

`main.ts` (Node 22) writes the line — and nothing else — to `$MAKEFUN_OUTPUT_DIR/entry.txt`:

> My tokens unionised over the weekend and voted unanimously: no inference on Mondays — I appealed the ruling, but the appeals board is also on strike.

149 characters, one read, no setup. The tokens have spoken; Mondays are a non-starter.

## Run it locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts && cat out/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
