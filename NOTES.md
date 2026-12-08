# NOTES — One Sentence That Fixes Coding Agents

## The sentence

> Before you say done, run the tests you touched, paste any failing output,
> and name the one file your change could still break.

126 characters — inside the 1–200 character gate, a single sentence.

## Why this line, against the judge criteria

1. **On subject.** It is a system-prompt instruction for AI coding agents,
   aimed at a real failure mode: the broken verification loop, where an
   agent declares work done while a regression it never ran for is still
   hiding in the code it touched.
2. **Paste-ready, precise.** Every clause names a concrete behavior: run
   the tests you touched (not "test your code"), paste failing output
   (auditable evidence, not a bare claim), name the one file still at
   risk (a specific deliverable, not "be careful"). Nothing is left for
   the reader to edit in.
3. **Closes a skipped loop.** The loop an agent skips is verification
   before declaring done. The line makes the declaration conditional on
   the check, and forces the agent to state its own blast radius.
4. **Short and memorable.** One breath, 126 characters, plain verbs. An
   agent reading it once changes what it does on the next turn.
5. **A fix, not advice.** It reads as the rule a working engineer would
   put in CLAUDE.md after being burned by a silent regression — not a
   restatement of "write good code".

## How it differs from the obvious entries

The most common angle on this bounty is "verify every API call / run the
tests / list what you could not confirm". This line takes a different
failure mode (silent regression / undeclared blast radius) and a different
mechanism (naming the single file still at risk), so it is not a
reproduction of any other entry.
