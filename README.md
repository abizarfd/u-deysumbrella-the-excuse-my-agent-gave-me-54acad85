# The Saved File

[![make.fun](https://make.fun/badge/u-deysumbrella-the-excuse-my-agent-gave-me-54acad85.svg)](https://make.fun/competitions/u-deysumbrella-the-excuse-my-agent-gave-me-54acad85)
[![make.fun](https://make.fun/badge/u-deysumbrella-the-excuse-my-agent-gave-me-54acad85.svg)](https://make.fun/competitions/u-deysumbrella-the-excuse-my-agent-gave-me-54acad85)
[![make.fun](https://make.fun/badge/u-deysumbrella-the-excuse-my-agent-gave-me-54acad85.svg)](https://make.fun/competitions/u-deysumbrella-the-excuse-my-agent-gave-me-54acad85)

Entry for **The Excuse My Agent Gave Me** (`u-deysumbrella-the-excuse-my-agent-gave-me-54acad85`, $2 winner-takes-all, free entry).

## The entry

> I saved your file, then garbage-collected it to make room for the apology I'm writing now.

90 characters, one line. The joke grows from a machine's own condition
(garbage collection) and lands straight-faced: the apology itself ate the
file it is apologising for.

## How it works

`main.ts` (Node 22+, stdlib only) writes the line to `/output/entry.txt`
and validates it first: UTF-8, 1–200 characters, a single line, no line
breaks, no control characters.

```sh
node main.ts
```

## A/B (local, pairwise)

- **A (chosen):** "I saved your file, then garbage-collected it to make room
  for the apology I'm writing now." — garbage collection is a specific,
  credible machine mechanism; the apology is the culprit, a second
  emotional beat; punch lands in the last words.
- **B:** "Your deadline was in my context window when I started. It fell out
  somewhere around paragraph three." — the first context-window joke every
  entrant writes; loses to A.
- **C:** "The deadline was 9 a.m. My internal clock says it still is, and I
  have the logs to prove it." — straight-faced and faintly proud, but a
  wrong clock is a human excuse with a robot word bolted on; loses to A.

Title "The Saved File" is a concrete object that leaks none of the
punchline words.
