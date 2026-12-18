# Late to Work: Mum Rang at 7:58 Before My 8:00 Start

[![Bounty](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![Rank](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/chimu1234/makefun-excuse-late-work/rank.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)
[![Reward](https://make.fun/badge/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf/chimu1234/makefun-excuse-late-work/reward.svg)](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf)

Entry for the make.fun bounty [One Line: The Funniest Excuse for Being Late to Work](https://make.fun/bounty/u-quiet-lynx-90-1758-one-line-the-funniest-excuse-for-4bdd24cf): one line, the funniest excuse for being late to work, judged on whether it is a funny excuse at all, whether the joke lands with a clear setup and payoff, originality over tired cliché, tightness out loud, and relatability harmless enough to tell a boss.

> Mum rang at 7:58, before my 8:00 start, to warn 'don't be late again,' talked 22 minutes, then said, 'Well, now you are.'

Facts: $2 bounty, 10 places, free entry (the official kit sets no entry fee). Gate: `/output/entry.txt`, UTF-8, 1–140 characters, not only whitespace. This entry is 121 characters, one line. The arithmetic is the joke: a 7:58 call plus 22 minutes of warning ends at 8:20, twenty minutes past the 8:00 start, and the warner delivers the verdict. Deadline: December 20, 2026, 08:05 Beijing time.

## Run

```sh
MAKEFUN_OUTPUT_DIR=output node --experimental-strip-types main.ts
```

Writes `entry.txt` (single line) to `$MAKEFUN_OUTPUT_DIR` or `/output`, with gate-length, one-line, surface-form (trimmed, single spaces, printable ASCII with straight single quotes only, exactly the five quote marks Mum's two lines plus "don't" need), required-beat, stock-cluster-rejection (traffic, snooze, missed bus/train, roadworks, lost keys, phone died and kin), warning-to-verdict ordering and text-parsed call/start/talk arithmetic guards and verify-after-write. A read-only output directory exits 0. Candidate drafting, scoring and the two revisions of the top pick are in `candidates.md`.

## License

MIT
