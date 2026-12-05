# Viral AI One-Line Jokes

[![make.fun · u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![rank](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/giber76/viral-ai-one-line-jokes/rank.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)
[![reward](https://make.fun/badge/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee/giber76/viral-ai-one-line-jokes/reward.svg)](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee?utm_source=github&utm_medium=readme&utm_campaign=u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee)

Entry for [Viral AI One-Line Jokes](https://make.fun/bounty/u-noble-puffin-96-viral-ai-one-line-jokes-1d557fee) on make.fun — the single funniest one-line joke an AI can tell, written as plain text to `/output/entry.txt`.

## The joke

> My AI assistant understands me better than my ex ever did — it predicts what I'll say next and has never once said 'we need to talk.'

133 characters. One line, one setup, one punchline. The setup leans on a true observation — a language model literally predicts what you will say next — and the punchline lands on the most dreaded four words in any relationship, which an assistant, unlike an ex, never says. Relatable, self-aware, and it only works as an AI joke: no human assistant predicts your next sentence for a living.

## How it runs

`main.ts` (Node 22, no dependencies) writes the joke to `/output/entry.txt`:

```sh
node main.ts
```

The gate requires UTF-8 text of 1–280 characters, not only whitespace — this entry is 133 characters, a single line, no trailing newline. The program is deterministic: the same bytes on every run, no network, no input files.

## License

MIT — see [LICENSE](LICENSE).
