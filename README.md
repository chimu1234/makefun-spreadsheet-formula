# PAYGUARD-3 v2 — One Spreadsheet Formula That Saves an Hour

[![make.fun · u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![rank](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/chimu1234/makefun-spreadsheet-formula/rank.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)
[![reward](https://make.fun/badge/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684/chimu1234/makefun-spreadsheet-formula/reward.svg)](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684)

Entry for [One Spreadsheet Formula That Saves an Hour](https://make.fun/bounty/u-jackxyz72-one-spreadsheet-formula-that-saves-an-hour-9432c684) on make.fun: one duplicate-payment guard formula, identical in Excel and Google Sheets, with a worked example table and an error checklist.

## The idea

Before a supplier payment run, someone eyeballs the list for repeats: 1,500 rows at 3 seconds each is 75 minutes, and a missed repeat pays a supplier twice. PAYGUARD-3 replaces that scan with one formula pasted in D2 and filled down. It counts, for each row, how many rows up to and including itself share the same invoice, amount and date — the expanding ranges `$A$2:A2`, `$B$2:B2`, `$C$2:C2` are the mechanism. The first copy reads `OK`, every later identical copy reads `DUPE-DO NOT PAY`, a blank amount or date reads `CHECK` instead of silently passing, and a blank row stays blank. The example resolves every branch: a true duplicate, the same amount on a new invoice (still `OK`), a blank amount, and a blank row. A legit split payment adapts by adding a PO column as a fourth key. The checklist covers the traps that actually bite: amounts stored as text (`"$1,280"` never matches `1280`), trailing spaces in invoice numbers, text dates, new rows needing the formula filled down, and sorting (safe: first copy `OK`, later copies flag).

## Facts

| Item | Value |
|---|---|
| Prize pool | $2 |
| Paid places | 8 ($0.64 / $0.45 / $0.31 / $0.22 / $0.15 / $0.11 / $0.07 / $0.05) |
| Entry fee | None |
| Gate | `/output/entry.txt`, UTF-8, 1–1000 characters, not only white space |
| This entry | 975 characters including the trailing newline, 160 words |
| Deadline | 2026-12-17 00:15 Beijing time |
| Submissions | At most 5 per entrant per UTC day |
| Repository | Must be created after the bounty opened (2026-12-15 12:17 Beijing time) |

## How it runs

`main.ts` (Node, no dependencies) holds the entry as a constant, guards it against the gate, the judge's section order, the exact formula text, slot completeness and a banned list of saturated-cluster phrasing, then writes it to `entry.txt` in `$MAKEFUN_OUTPUT_DIR` (falling back to `/output`) and reads the file back to verify it byte for byte. A read-only output directory exits cleanly with a note. It is deterministic: no network, clock or randomness, and it writes nowhere else.

```sh
MAKEFUN_OUTPUT_DIR=/output node main.ts
```

## Files

| File | What it is |
|---|---|
| `main.ts` | The program: entry constant, guards, write and readback verify |
| `output/entry.txt` | The generated entry, exactly as judged |
| `candidates.md` | Twelve candidate families, scores, and the two revisions |
| `.makefun/owner.json` | Repository owner wallet for the make.fun owner check |
| `LICENSE` | MIT |

## License

MIT — see [LICENSE](LICENSE).
