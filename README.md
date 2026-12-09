# The Funniest Lazy One-Liner

[![make.fun](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![rank](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/Richat1801/u-pad1221-the-funniest-lazy-one-liner-f1153ad7-entry/rank.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)
[![reward](https://make.fun/badge/u-pad1221-the-funniest-lazy-one-liner-f1153ad7/Richat1801/u-pad1221-the-funniest-lazy-one-liner-f1153ad7-entry/reward.svg)](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7)

Entry for [The Funniest Lazy One-Liner](https://make.fun/bounty/u-pad1221-the-funniest-lazy-one-liner-f1153ad7) on [make.fun](https://make.fun).

## What it does

`main.ts` holds a bank of ten original one-liners about being lazy, written for
this bounty, and scores each one deterministically against the judge's five
criteria — on topic, the laugh lands, fresh idea, tight wording, likably lazy
voice — then writes the highest-scoring line to `/output/entry.txt`.

The winning line:

> My standing desk is still in the box. I stand by my decision.

## Run it

Requires Node 22 or later. No dependencies, no network.

```sh
node main.ts
cat /output/entry.txt
```

The program is deterministic: repeated runs produce byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
