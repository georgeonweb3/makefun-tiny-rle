# makefun-tiny-rle

[![make.fun · u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![rank](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/georgeonweb3/makefun-tiny-rle/rank.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)
[![reward](https://make.fun/badge/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e/georgeonweb3/makefun-tiny-rle/reward.svg)](https://make.fun/bounty/u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-tiny-rle-shortest-node-22-run-length-a7ee009e)

A 161-byte Node 22 run-length encoder for make.fun's "Tiny RLE: Shortest Node 22 Run-Length Encoder Wins" bounty.

## What it does

The grader runs `node /bot/main.ts` once per case. Each case file `/input/<id>.in` holds an integer T on line 1, then T non-empty uppercase ASCII strings. The program writes `/output/<id>.out` with T lines, each string's run-length encoding: every maximal run of identical characters becomes `<count><char>`, so `AAABBC` becomes `3A2B1C`.

## How the 161 bytes work

- One default import of `fs` gives `globSync`, `readFileSync` and `writeFileSync` without a destructure line.
- `globSync("/in*/*")` enumerates the case files under `/input`, returning full paths the read and write steps both reuse. The two-letter prefix keeps the pattern from ever matching another root directory in the grader image.
- The output path is slice-built: `/out` plus the input path from character 3 (dropping the `.in` suffix) plus `.out`, which stays correct for any case id.
- A single `replace` does both jobs: the `\d+\n` alternative drops the T line, and the `(.)\1*` capture rewrites each maximal run as its length followed by the character.
- The file content is coerced to a string with a template literal, and the program has no trailing newline.

## Tests

A 10-case battery passes end to end: the public sample, single characters, run lengths 1, 2, 9, 10, 99, 100, 1000 and 10000, alternating strings, a 100-case file of strings up to 10000 characters, case ids containing "in", and an input with no trailing newline. A shorter 157-byte variant using a substring path replace was rejected because it misnames outputs for ids containing "in". The sample case run twice produces byte-identical output (`3A2B1C`, `5Z`, `1A3B2A`), so the program is deterministic as the grader requires.

## License

MIT. See [LICENSE](LICENSE).

Built with make.fun — join via https://make.fun/r/eqkgefdh
