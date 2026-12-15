# Candidates — One Spreadsheet Formula That Saves an Hour

Kit gate: `/output/entry.txt`, UTF-8, 1–1000 characters. Judge order: (1) one reusable formula saving an hour, with example table, when-to-use line, error checklist; (2) formula works exactly as written, pastes cleanly, returns the example result; (3) real manual work saved (long steps / drag down hundreds of rows / repeated chore), saving plain in when-to-use; (4) example table small and clear, rule at a glance; (5) checklist catches wrong ranges, text-where-numbers, empty cells, with quick fixes. Length for its own sake does not count.

Decision slots listed first (appendix H completeness gate): platform/compatibility, input layout, exact formula, paste/fill rule, quantified saving (rows × minutes), when-to-use, example resolving slots into a new concrete case, edge cases (blank row, blank key, duplicate, same-amount-different-key, text number, trailing space, text date, sorting, new rows), adaptation rule, second-party final hit, codename+version title (appendix I), compact core locks only.

Lenses: Lu Xun — strip "productivity hack" talk; the real structure is who gets paid twice and who answers for it. Zhang Xuefeng — spend characters only where the judge pays: exact syntax first, saving second, no decoration. Feynman — naming a function is not proving it: simulate the formula on the example rows, including blanks, before claiming it works. Trump — codename plus number (PAYGUARD-3 v2) is memorable and claim-shaped; no hype inside the formula. meme_lookup: "重复付款" NO_HIT, "VLOOKUP" NO_HIT, "对账" hit an unrelated social-media meme — collision noted, no meme used.

Cluster check (appendices G/H): live titles already cluster on FILTER-unpaid-invoices and QUERY-pivot replacements (the obvious first layer, ≥4 of the earliest titles). Both clusters down-weighted whole; winner changes family to duplicate-payment guarding and adds an external actor (supplier) plus a second-party final hit (boss). Axes /10: Works-exactly (W), Saving (S), Example clarity (E), Checklist (C), Cluster differentiation (D), External actor/final hit (X), Slot completeness (L).

## Twelve candidates, 12 families

### A. PAYGUARD-3 v2 — duplicate-payment guard, COUNTIFS expanding range (TOP PICK)
Family: duplicate detection. Three keys (invoice+amount+date), expanding-range COUNTIFS flags only later copies, blank row stays blank, blank key reads CHECK, identical in Excel and Sheets. Example resolves dupe, same-amount-new-invoice, blank amount, blank row. 1,500 rows × 3 sec = 75 min.
W10 S9 E10 C9 D9 X10 L10 = 67/70.

### B. FILTER unpaid invoices past due
Family: filter/report. Clean spill list, but it is the saturated cluster in the live feed; same premise as many entries, wording-only fight.
W9 S8 E8 C7 D3 X7 L7 = 49/70.

### C. QUERY group-by pivot replacement
Family: aggregation/pivot. Sheets-only, also saturated ("Monday pivot hour" titles); Excel readers cannot paste it.
W8 S9 E7 C6 D3 X5 L6 = 44/70.

### D. XLOOKUP bank-vs-ledger reconciliation
Family: lookup/reconcile. Real pain, but XLOOKUP availability and exact-match arguments vary by version; example needs two tables, eating the cap.
W7 S9 E6 C7 D7 X8 L6 = 50/70.

### E. SUMIFS monthly rollup by category
Family: conditional sum. Works everywhere, but generic: every entrant can write it, saving claim is soft, no external actor.
W10 S7 E8 C7 D4 X4 L7 = 47/70.

### F. TEXTJOIN roster per team
Family: text aggregation. Neat, narrow: saves minutes for team leads, not an hour for most readers; delimiter edge cases crowd the checklist.
W9 S5 E8 C6 D7 X5 L6 = 46/70.

### G. REGEXEXTRACT order IDs from email subjects
Family: regex extraction. Sheets-only (Excel has no REGEXEXTRACT in older versions); pattern correctness is hard for a judge to verify at a glance.
W7 S8 E7 C6 D8 X6 L6 = 48/70.

### H. MAP/LAMBDA phone-number cleaner
Family: array lambda. Powerful, but syntax and error behaviour differ between Excel and Sheets; high "does it paste?" risk under criterion 2.
W6 S8 E6 C6 D8 X5 L6 = 45/70.

### I. NETWORKDAYS SLA deadline calculator
Family: date arithmetic. Correct and clear, but replaces a calendar glance, not an hour of rows; holiday-list slot is a second table in disguise.
W9 S5 E8 C7 D6 X6 L6 = 47/70.

### J. BYROW row-total audit (parts vs invoice total)
Family: row audit. Strong external actor (supplier overbilling), but BYROW/LAMBDA/FILTER stack is the hardest to prove exact inside 1000 chars.
W6 S9 E6 C7 D9 X9 L6 = 52/70.

### K. UNIQUE dedupe mailing list with counts
Family: dedupe list. Useful, but UNIQUE alone is a one-word trick many entries will share; counts need a second mechanism.
W9 S7 E8 C6 D5 X5 L6 = 46/70.

### L. TEXTSPLIT address into columns
Family: text split. Satisfying demo, one-off chore; TEXTSPLIT is Excel-365-only, so half the named audience cannot paste it.
W7 S6 E8 C6 D6 X4 L6 = 43/70.

Top 3: A PAYGUARD-3 v2 (67), J BYROW audit (52), D XLOOKUP reconciliation (50).

## Revisions of the top pick (agent pick; Chris unavailable for the judge pick — judge fallback)

- Rev 1 (1018 chars, over gate): cut secondary prose, shortened when-to-use and checklist phrasing, kept every core lock (3 keys, blank-row, blank-key CHECK, fill rule, adaptation). No slot was thinned to fit (appendix I).
- Rev 2 (final, 975 chars): added the CHECK example row (blank amount resolves to CHECK, not a silent blank) so every formula branch is proven in the example table; kept codename+anchor-count+version title; final line is the second-party hit, not a summary. Logic simulated in Python against the six example rows: OK / OK / DUPE-DO NOT PAY / OK / CHECK / blank — exact match.

Final entry is in `output/entry.txt`, generated by `main.ts`.
