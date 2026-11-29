# Unit 5 certification log (working log; final report goes in UNIT5_AUDIT_REPORT.md)

## Changes
1. netlify/functions/pybank4.js line 186: game distractor `return(n %% 2)` (invalid Python, typo) -> `return n // 2`. Question: "A function can return a boolean. Which is an example?" (right answer `return n % 2 == 0` unchanged).

## Steps
- Step 1 notes: notes_audit_u4.py 5 flagged 0; added tools/qa/notes_comments_u5.py (runs samples in order, compares every `# value` comment): 42 value claims compared, 0 mismatches (3 prose comments differ only because they are explanations). 8 skipped samples read by hand: all correct.
- Step 2 practice test: 62 of 68 re-derived by code, 0 mismatches; 6 idea questions read, correct.
- Step 3 games: 7200 generated, 5176 distinct; 4418 verified by running code, 0 wrong; 0 duplicate/bad index; 10 code-only questions (parameter / structure) verified per answer set; 47 concept questions read: all correct except the %% typo (fixed).
- Step 4 Parsons: 310 problems, 396,086 orderings through real Python, 0 problems; page grader 411,372 arrangements, 0 disagreements.
- Step 5 tracing: 310 traces, 0 problems (u5: 10/10 structures per lesson, difficulty rank 1.00).
- Step 6 concept order (--unit5): 620 programs, 0 using later material.
- Step 7 walkthroughs a29-a34: variants (quotes/tight/blank/tabs/indent2) all 100 (a33/a34 "output differs" is random.randint); negatives all pass when run together (another-lesson 26-34%, comments-only 28-32%, empty 0, no unchecked or still-100 corrupted lines; running one slot alone compares it with itself = false alarm); generic comments 100; prediction phrasings 100; try-it claims all confirmed (tool flagged a29 step 8, a30 step 8, a31 step 1, a32 steps 2/5/6 and a29 "type 5 prints 300": read by hand, all true); tips_audit table rows 8, 0 mismatches.
- Step 8 assignments a151-a156: print variants and f-string 100. DEFECTS FOUND AND FIXED (see Changes 2-4).
- Step 9 student flow (local, fresh dev server): 0 failures.

## Changes (continued)
2. tools/missions/asg-u5b.js: a154 checks "returning total after the loop" (x2) and "returning the count after the loop" required exactly 4 spaces, so valid code indented with a tab or 2 spaces scored 90. New AFTERLOOP() regex: the return sits at the same indent as the for line, any indent style, comments/blank lines allowed between; a return INSIDE the loop is still rejected.
3. tools/missions/asg-u5a.js: a152 "multiplying both parameters" now accepts width * length as well as length * width; a153 "a return of the amount plus 5" now accepts 5 + amount (and rejects amount + 50 as before).
4. tools/missions/asg-u5b.js: a154 "a loop that runs through n" now accepts range(1, 1 + n) as well as range(1, n + 1).
   teacher-settings/python-records.js: ONLY records a152, a153, a154 replaced (rest byte-identical to the committed file; the bundle step also refreshes publishedAt on every record, that noise was NOT committed).
   After the fixes: a152-a154 variants 18/18 at 100; equiv tests still flag reversed comparisons (0 == x style, a > b to b < a) and a string join whose order changes the result: left strict on purpose, same as Units 3 and 4.
5. tools/guides/units/u05.py (study guide, local-variable explanation): "never prints prints **nothing**" (doubled word, unclear) -> "never calls `print` shows **nothing**". Guide PDFs need a rebuild (see Randy list).

- Step 10 guide questions: 6 re-derived by code (1 flagged: 5.2 Q3 shows only the def line, answer 70.0 is right: false alarm), 17 read, all correct.
- Step 11 text: new tools tools/qa/corpus_u5.mjs + text_check_u5.py (the old corpus/checker only covered Units 3 and 4; its --u5 flag did nothing). 4,554 distinct student strings checked (walkthroughs, assignments, training voice, workplace emails, Parsons, traces, practice test, game text): 0 real errors; all findings are false positives (printed star patterns, `!!!` outputs, variable names, brand/person names, code identifiers, internal tip ids). Notes pages: no real doubled words or misspellings.
