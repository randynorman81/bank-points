# APCSP Unit 5 pay-ready audit report (2026-11-28)

Done by Claude following tools/qa/PAYREADY_PLAYBOOK.md. Working log: tools/qa/UNIT5_AUDIT_LOG.md.

## What was checked, and how
| Step | What | Result |
|---|---|---|
| 1 | 6 notes pages: every code sample run, 42 `# value` comments compared | 0 wrong |
| 2 | Practice test, 68 questions (62 re-derived by code, 6 idea questions read) | 0 wrong |
| 3 | Bonus games: 7,200 questions generated, 4,418 checked by running code, 47 concept questions read | 1 typo, fixed |
| 4 | Parsons: 310 problems, 396,086 orderings, page grader 411,372 arrangements | 0 problems |
| 5 | Code tracing: 310 problems | 0 problems |
| 6 | Concept order: 620 programs | nothing uses later material |
| 7 | Walkthroughs a29 to a34: variants, wrong-answer tests, every "Try it" claim | 0 wrong |
| 8 | Assignments a151 to a156 scorer: variants, negatives | 3 scorer gaps, fixed |
| 9 | Full student flow on a fresh local server | 0 failures |
| 10 | Study guide questions (6 re-derived, 17 read) | 0 wrong |
| 11 | Spelling and grammar rules over 4,554 strings; all six notes pages and every walkthrough and assignment read in full | 2 text defects, fixed |
| 12 | Real Chrome: editor at 1500px and 390px, hand-off, Parsons and tracing pages, training pages, 6 games played through | 0 problems |
| 13 | Unit page compared with Unit 4 | same parts, same layout |

## Every change
1. pybank4.js: a game answer choice `return(n %% 2)` (invalid Python) is now `return n // 2`.
2. a154: the "return after the loop" checks failed for tabs and 2-space indents (scored 90). Now accepts any indent.
3. a154: "a loop that runs through n" now also accepts `range(1, 1 + n)`.
4. a152: "multiplying both parameters" now also accepts `width * length`.
5. a153: "return of the amount plus 5" now also accepts `5 + amount`.
6. Study guide u05.py: "never prints prints nothing" is now "never calls print shows nothing".
7. Notes pages functions-parameters, multiple-parameters, return-decisions-loops: removed stray backticks that showed inside `<code>` tags.
8. Study guide PDFs for Unit 5 rebuilt (unit PDF 45 pages, six lesson PDFs, the Unit 5 file inside the all-units ZIP).
9. **Bug found in the guide tools:** today's IST change that removes practice questions and the answer key was switched on for every guide, so rebuilding any APCSP guide would have silently dropped them. It is now on only for IST builds (gl.py default off, ist_lib.py turns it on). The published Unit 5 PDFs keep Check Yourself and the Answer Key. No other APCSP PDF was touched.

## Randy decides
- The scorer stays strict about reversed comparisons (`0 == x`, `a > b` for `b < a`) and string order (`first[0] + last` is different from `last + first[0]`). Same rule as Units 3 and 4.
- Parsons u5l6 #3 reads "runs times times" because the parameter is named `times`. Parsons u5l1 #5 has "ETA:," wording. Both left as written.
- Study guide 5.2 question 3 shows only the `def` line; its answer (70.0) is correct.

## Could not verify
- Walkthrough records a1 to a34 live only in the grading server database; I checked them through the live scorer and a cached copy, not by reading the database.
- Real student sign-in, your private Google Docs, CodeHS.
- The sentence-level read is mine, not a grammar tool's. I read every instruction sentence in the notes, walkthroughs and assignments; the hint boxes, workplace emails, and training text were checked by rules and by sampling, not word by word.
- One run of the editor check showed 20 React #418 console warnings at 1500px; three later runs showed none. I could not reproduce it.

## Final gate
teacher-settings/python-records.js differs from the last commit only in a152, a153 and a154. Deployed after push.
