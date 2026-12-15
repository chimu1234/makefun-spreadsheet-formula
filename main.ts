// PAYGUARD-3 v2: one duplicate-payment guard formula for Excel and
// Google Sheets, written once, byte for byte.
//
// The entry is a constant. This program guards it before writing:
// the official gate (1-1000 UTF-8 characters), the judge's section
// order (when, layout, formula, example, adaptation, checklist),
// the exact formula text, every example resolution, and a banned
// list of saturated-cluster phrasing. After writing it reads the
// file back and compares bytes, so a short write cannot pass.

import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `PAYGUARD-3 v2 (Excel + Sheets, identical)
WHEN: before paying suppliers. Eyeballing 1,500 rows at 3 sec each = 75 min; this flags repeats in seconds.
LAYOUT row1: A Invoice | B Amount | C Date | D Verdict
FORMULA paste in D2, fill down:
=IF(A2="","",IF(OR(B2="",C2=""),"CHECK",IF(COUNTIFS($A$2:A2,A2,$B$2:B2,B2,$C$2:C2,C2)>1,"DUPE-DO NOT PAY","OK")))
EXAMPLE
INV-1042 | 1280 | 2026-12-02 -> OK
INV-1043 | 640 | 2026-12-02 -> OK
INV-1042 | 1280 | 2026-12-02 -> DUPE-DO NOT PAY
INV-1044 | 1280 | 2026-12-02 -> OK (same amount, new invoice)
INV-1045 | (blank) | 2026-12-03 -> CHECK
(blank row) -> (blank)
ADAPT legit split payment, same 3 keys? Add PO in E as 4th key: ,$E$2:E2,E2 in COUNTIFS.
CHECKLIST text "$1,280" never matches 1280: store numbers. "INV-1042 " trailing space: TRIM on import. Text date vs real date: format C as date. New rows: fill D down; $ keeps start row 2. Sorting safe: first copy OK, later copies flag.
Supplier paid once. Boss never asks why twice.
`;

// The formula itself, exactly as a reader pastes it into D2. The
// expanding ranges ($A$2:A2) are the mechanism: each row counts only
// itself and the rows above, so the first copy reads OK and every
// later identical invoice+amount+date flags.
const FORMULA =
  '=IF(A2="","",IF(OR(B2="",C2=""),"CHECK",IF(COUNTIFS($A$2:A2,A2,$B$2:B2,B2,$C$2:C2,C2)>1,"DUPE-DO NOT PAY","OK")))';

// Sections in judge order: saving first, exact formula second,
// example third, checklist last.
const SECTIONS = [
  "PAYGUARD-3 v2",
  "WHEN:",
  "LAYOUT row1:",
  "FORMULA paste in D2, fill down:",
  "EXAMPLE",
  "ADAPT ",
  "CHECKLIST ",
];

// Saturated clusters in this bounty (FILTER-unpaid, QUERY-pivot)
// and generic filler: entries built on these fight their whole
// premise family on wording alone.
const BANNED = ["query", "pivot", "vlookup", "unpaid", "productivity hack", "game changer"];

function fail(reason: string): never {
  throw new Error(`entry rejected: ${reason}`);
}

const chars = [...ENTRY].length;
const bytes = Buffer.byteLength(ENTRY, "utf8");
const words = ENTRY.trim().split(/\s+/).length;

// Official gate: UTF-8 text of 1 to 1000 characters, not only white
// space. The trailing newline is part of ENTRY and counts.
if (chars < 1 || chars > 1000 || ENTRY.trim().length === 0) {
  fail(`gate length ${chars} outside 1-1000`);
}
if (!/^[\x20-\x7e\n]+$/.test(ENTRY)) {
  fail("not printable ASCII plus newlines");
}

// Formula verbatim, once, on its own line.
if (!ENTRY.includes(`\n${FORMULA}\n`)) {
  fail("formula line is not verbatim");
}

// Section order guard.
let cursor = -1;
for (const section of SECTIONS) {
  const at = ENTRY.indexOf(section);
  if (at < 0) fail(`missing section ${section}`);
  if (at <= cursor) fail(`section ${section} out of order`);
  cursor = at;
}

// Slot completeness: quantified saving, layout, fill rule, every
// example branch (OK, duplicate, same-amount-new-invoice, blank
// amount CHECK, blank row), adaptation, and each checklist trap
// with its fix must survive edits.
for (const slot of [
  "1,500 rows at 3 sec each = 75 min",
  "A Invoice | B Amount | C Date | D Verdict",
  "INV-1042 | 1280 | 2026-12-02 -> DUPE-DO NOT PAY",
  "INV-1044 | 1280 | 2026-12-02 -> OK (same amount, new invoice)",
  "INV-1045 | (blank) | 2026-12-03 -> CHECK",
  "(blank row) -> (blank)",
  ",$E$2:E2,E2 in COUNTIFS",
  'text "$1,280" never matches 1280: store numbers',
  "trailing space: TRIM on import",
  "format C as date",
  "fill D down; $ keeps start row 2",
  "Sorting safe: first copy OK, later copies flag",
]) {
  if (!ENTRY.includes(slot)) fail(`missing slot ${slot}`);
}

// Verdict-branch coverage: the example must prove all three
// formula outcomes, and the duplicate verdict must appear exactly
// twice (formula text plus its resolved example row) so a stray
// extra flag cannot creep into the example table.
const verdictCounts = {
  ok: (ENTRY.match(/-> OK/g) ?? []).length,
  check: (ENTRY.match(/-> CHECK/g) ?? []).length,
  dupe: (ENTRY.match(/DUPE-DO NOT PAY/g) ?? []).length,
};
if (verdictCounts.ok !== 3 || verdictCounts.check !== 1 || verdictCounts.dupe !== 2) {
  fail(`verdict coverage drifted: ${JSON.stringify(verdictCounts)}`);
}

// Second-party final hit stays last, not a summary.
if (!ENTRY.endsWith("Supplier paid once. Boss never asks why twice.\n")) {
  fail("final hit lost");
}

const lower = ENTRY.toLowerCase();
for (const phrase of BANNED) {
  if (lower.includes(phrase)) fail(`banned saturated phrase: ${phrase}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const outPath = join(outDir, "entry.txt");
// A read-only output directory is a clean no-op, not a crash: check
// the permission bits up front (root ignores them, so an access
// check alone would miss a deliberately read-only directory).
if (existsSync(outDir) && (statSync(outDir).mode & 0o222) === 0) {
  console.log(`output dir ${outDir} is read-only; entry not written, exiting cleanly`);
  process.exit(0);
}
try {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(outPath, ENTRY, "utf8");
} catch (err) {
  const code = (err as NodeJS.ErrnoException).code;
  if (code === "EACCES" || code === "EROFS" || code === "EPERM") {
    console.log(`output dir ${outDir} is read-only (${code}); entry not written, exiting cleanly`);
    process.exit(0);
  }
  throw err;
}

// Verify after write: bytes on disk equal the constant exactly.
const written = readFileSync(outPath, "utf8");
if (written !== ENTRY || Buffer.byteLength(written, "utf8") !== bytes) {
  fail("readback mismatch: entry.txt differs from the entry");
}

console.log(`wrote ${outPath}: ${chars} characters, ${bytes} bytes, ${words} words`);
