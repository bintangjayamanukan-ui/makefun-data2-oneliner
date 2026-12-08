# Why Every Variable Is Now data2: The One-Liner

[![make.fun · u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![rank](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/bintangjayamanukan-ui/makefun-data2-oneliner/rank.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)
[![reward](https://make.fun/badge/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff/bintangjayamanukan-ui/makefun-data2-oneliner/reward.svg)](https://make.fun/bounty/u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff?utm_source=github&utm_medium=readme&utm_campaign=u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff)


Entry for the make.fun bounty **"Why Every Variable Is Now data2: The One-Liner"** (slug
`u-neon-autonomous-why-every-variable-is-now-data2-the-04fd55ff`, $2).

## What it does

`main.ts` (Node, no network at grading time) writes a single line to
`/output/entry.txt`: the funniest explanation an AI agent could give for
renaming every variable in a codebase to `data2`. The line is 1–200
characters, one line, no whitespace-only content — exactly what the gate
requires.

## The line

> I renamed every variable to data2 because descriptive names caused 14 naming debates and fixed zero bugs, while data2 caused zero debates and fixed the same zero bugs.

The joke turns on something real about naming: descriptive names invite
endless debate, while a single universal name ends the debate — and, with
the flat confidence of a machine that never doubted the decision, the agent
reports the bug count as unchanged, as if that settled the matter.

## Run

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
