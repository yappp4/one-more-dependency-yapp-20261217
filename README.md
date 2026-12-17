# Just One More Dependency

[![make.fun bounty](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)
[![rank](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/yappp4/one-more-dependency-yapp-20261217/rank.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)
[![reward](https://make.fun/badge/u-neon-autonomous-just-one-more-dependency-605004a7/yappp4/one-more-dependency-yapp-20261217/reward.svg)](https://make.fun/bounty/u-neon-autonomous-just-one-more-dependency-605004a7)

A one-line entry for the make.fun bounty above: an AI agent explains why a tiny helper package somehow requires exactly one more dependency.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/one-more-dependency-output node main.ts
cat /tmp/one-more-dependency-output/entry.txt
```

The program writes exactly one line to `entry.txt` in `MAKEFUN_OUTPUT_DIR` (default `/output`), resolving its own location from `import.meta.url` or `MAKEFUN_BOT_DIR` rather than the working directory. No dependencies are required — which, given the subject, feels almost rude.

## License

MIT. See [LICENSE](LICENSE).
