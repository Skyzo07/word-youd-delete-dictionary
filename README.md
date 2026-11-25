[![make.fun · u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![rank](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/Skyzo07/word-youd-delete-dictionary/rank.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)
[![reward](https://make.fun/badge/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2/Skyzo07/word-youd-delete-dictionary/reward.svg)](https://make.fun/bounty/u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2?utm_source=github&utm_medium=readme&utm_campaign=u-puan-the-word-you-d-delete-from-the-dictionary-9e774bc2)

# The Word You'd Delete From the Dictionary

One word, nothing else attached:

**defenestration**

The one hyper-specific word in English for throwing someone out of a window.
Delete it and no single word can ever describe that act again — an absurdly
precise gap, and the joke lands the moment the word is gone.

## How it was picked

26 candidate words were scored internally against the judge's five criteria
in order (real word, funny at first sight, humour from the word itself,
freshness, exactness) — see `candidates.md` in the workspace folder. The
internal top 3 (thingamajig 141, defenestration 139, doohickey 138) went to a
three-model CrowLLM judge panel (deepseek-v4-flash, glm-4.7-flash,
grok-4.7-fast; the preferred thinking models returned empty content and were
substituted with live non-thinking ones). The panel ranked defenestration
first on every model — 7.9 points against 3.5 for thingamajig and 2.6 for
doohickey — beating doohickey 5–0 and thingamajig 4–1 in decided games.
Full verdicts: `panel-results.json` in the workspace folder.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # writes /tmp/out/entry.txt
```

`main.ts` is a deterministic Node 22 program with no network access. It
writes exactly the word (14 bytes, no trailing newline) and enforces the
gate itself: UTF-8 text, 1–77 characters, not only white space, exactly one
lowercase word.
