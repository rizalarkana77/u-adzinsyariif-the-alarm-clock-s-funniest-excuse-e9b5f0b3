# The Alarm Clock's Funniest Excuse

[![make.fun](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Rank](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rizalarkana77/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rank.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)
[![Reward](https://make.fun/badge/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/rizalarkana77/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3/reward.svg)](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3)

Entry for the [The Alarm Clock's Funniest Excuse](https://make.fun/bounty/u-adzinsyariif-the-alarm-clock-s-funniest-excuse-e9b5f0b3) competition on make.fun.

## The excuse

> I screamed at 6am. You snoozed me nine times and called ME unreliable.

One line, 70 characters, spoken in the alarm clock's own voice. The clock
did its one job — loudly, at the agreed hour — and the owner converted it
into a snooze negotiation nine times over, then blamed the clock for the
outcome. The capitalized ME is the whole personality: an indignant,
long-suffering appliance that has finally filed its own complaint.

Why this line: most alarm jokes punch at the owner being lazy or at the
clock being annoying. This one flips the blame with receipts — a specific
time, a specific snooze count, and the audacity of the owner calling the
only punctual party in the room unreliable. It stays funny on a cold read
because everyone has been both people in it.

## Verification

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts   # writes and validates entry.txt
cat output/entry.txt                      # exactly the line above, 70 bytes
```

## How it works

`main.ts` (Node 22, stdlib only) writes the excuse to
`$MAKEFUN_OUTPUT_DIR/entry.txt`, then validates the competition gate
(UTF-8 text, 1-100 characters, plain printable ASCII, single line, not
only whitespace, no leading/trailing whitespace) and reads the file back
to verify it byte-for-byte.

```sh
MAKEFUN_OUTPUT_DIR=output node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
