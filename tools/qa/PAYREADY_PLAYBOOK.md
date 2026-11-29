# Pay-ready playbook (APCSP Python units): how to check and fix a unit until it is certified

Written for another AI tool (for example Gemini CLI) working on this repo, to bring **APCSP Unit 5 (Functions and Parameters)** to the same standard as Units 3 and 4, which are already certified.
Read this whole file before touching anything. The teacher (Randy Norman) will sell access to other teachers, so one wrong answer or one confusing sentence is a real cost.
This folder (`tools/qa`) is listed in `.assetsignore`, so nothing here is published on the website. Keep it that way.

## 0. What "pay ready" means (Randy's definition)

Every walkthrough, auto-checker, assignment, model answer, Parsons problem, code-tracing problem, game question, practice-test question, study-guide question and every sentence of student-facing text has been verified accurate: run by code wherever code can decide, read by a person otherwise. Nothing found wrong.
It does **not** mean "I looked and it seemed fine". If something cannot be verified, say so in the report; never guess and never mark it verified.

You are the checker and fixer. A second reviewer (Claude) will re-run the key tests and spot-check your changes before anything is called pay ready. Do not tell Randy a unit is pay ready yourself.

## 1. Ground rules (read twice)

1. Work on a git branch, for example `unit5-audit`. Never push to `main`. Never run `npx wrangler deploy`. Deploying is done by Randy or Claude after review.
2. Never put a token, PIN or password in any file, command output you paste, or commit. Secrets live in Cloudflare, not in the repo.
3. Never run `pkill -f "Google Chrome"` or similar. It would close Randy's own browser. If a test Chrome hangs, close only the test window or the process you started.
4. Never run `tools/parsons/gen_u3.py`. It overwrites finished Unit 3 data.
5. Do not edit generated files by hand when a generator exists. Change the source, then run the generator (section 5). Hand edits to generated files are lost the next time it runs.
6. Student-facing wording: change only what is wrong (an error, a typo, an unclear step, a check that cannot be met by following the text). Do not "improve" style. Every change goes in the log (section 7) with the old text and the new text.
7. When two readings are possible, do not pick one silently. Put it on the "Randy decides" list (section 7) and leave it as it is.
8. Do not change what is intentionally strict. Known intentional strictness: two comment lines in a5/a6 must sit directly under each other (the text says so); Yoda comparisons like `0 == x` are not accepted.
9. Do not lock a unit. Locking (`lock:true` lines) happens only when Randy says so.
10. Be honest about limits. If a tool needs something you do not have (a real Chrome, the live grading server, the private Google Docs), say exactly which checks you could not run.

## 2. Setup

Paths are relative to the repo root `bank-points/`.

- Node: use the Node already installed. Python 3 is used for the audits. Study-guide tools need the venv: `tools/guides/.venv/bin/python` (it has `fitz` and `bs4`).
- Local dev server (leave it running in a second terminal): `node tools/missions/devserver.mjs 8124`.
  Several tests need it. The student-flow tests change dev state, so **restart the dev server, run `node tools/missions/bundle.mjs`, then run the flow test**, and afterwards run `git checkout teacher-settings/python-records.js` (the bundle step writes dev settings into that file; do not commit them).
- Real Chrome tests use `tools/missions/testkit/cdp.js` and need Google Chrome installed. Do not kill other Chrome windows.
- Saved copy of the live assignment list (avoids hammering the live server): `node tools/qa/mkcache_u34.mjs` writes a JSON cache; use it as `QA_CACHE=/path/to/that.json python3 tools/qa/<tool>.py ...`. Use it for every `wt_*`, `tips_audit` and `tryit_*` tool.
- Some audits call the live site `https://schscomputerscience.com/api/pycode`. That is read-only scoring of model answers. Keep calls modest and retry once if the answer is empty (`wt_qa.call` already retries).
- Walkthrough records and answer keys for a1-a34 exist only on the grading server database, not in the repo. Read one with:
  `npx wrangler d1 execute bank-points --remote --json --command "SELECT key,value FROM blobs WHERE store='python-code' AND key='assign:a29'"` (needs Randy's Cloudflare login on this machine; if you cannot run it, say so).

## 3. Map of Unit 5

| Lesson | Title | Notes page (apcsp/) | Walkthrough | Assignment | Game |
|---|---|---|---|---|---|
| 5.1 | Functions and Parameters | functions-parameters.html | a29 | a151 | a185 |
| 5.2 | Multiple Parameters | multiple-parameters.html | a30 | a152 | a186 |
| 5.3 | Return Values | return-values.html | a31 | a153 | a187 |
| 5.4 | Return Values with Decisions and Loops | return-decisions-loops.html | a32 | a154 | a188 |
| 5.5 | Libraries and APIs | libraries-apis.html | a33 | a155 | a189 |
| 5.6 | Procedures and the Create Task | procedures-create-task.html | a34 | a156 | a190 |

Where the Unit 5 pieces live (all already built):
- Assignments: `tools/missions/asg-u5-clear.js` (also `asg-u5a.js`, `asg-u5b.js`); expected "finished program" data in `tools/missions/testkit/u5-see.json` and `verify.json`.
- Training (walkthrough wording): `tools/training/gen_u5.py` produces `python/training-u5.js`.
- Parsons: `tools/parsons/gen_u5pt.py` with `u5_shapes.py`, `u5_more.py`, plus `u4_core.py` (shared engine) produce `python/parsons-u5.js`. Page: `python/parsons.html?u=5`.
- Code tracing: the same generators produce `python/trace-u5.js`.
- Practice test (68 questions): `tools/practice/gen_u5_test.py` produces `apcsp/unit-5/unit-5-practice-test.html`.
- Study guide: `tools/guides/units/u05.py`; build and publish with the guide tools (see the guides folder).
- Game questions: `netlify/functions/gamebank.js` (generated questions per lesson).
- Wording patches and help-box fixes: `teacher-settings/python-fixes.js` (functions like `fixUiWords`) and `teacher-settings/python-editor.js`.
- Model answers for walkthroughs a29-a34: `tools/qa/model/a29.py` ... `a34.py`.

## 4. The audit, in order

Run each step, record the result in the log, fix what is wrong (section 5), then re-run the same step until it is clean. Do the steps in this order; later steps assume earlier ones are clean.
A command shown with `5` or `--u5` is the Unit 5 form according to the tool's own documentation; if a tool does not accept Unit 5, read its source, extend it the same way the Unit 4 version works, and note that you did.

### Step 1. Notes pages: every code sample runs and every printed output comment is true
`python3 tools/qa/notes_audit_u4.py 5`
Pass: every runnable sample behaves as the comments say. Samples meant to be broken (red "bad" boxes), pseudo-code, or code calling helper functions the page never defines are printed for a human read: read each one and decide, do not skip them.

### Step 2. Practice test (68 questions): re-derive every answer
`python3 tools/qa/practice_test_audit_u4.py 5`
Pass: every question that shows code or an expression has the marked answer that the script derives by running it. Questions that only ask for an idea are listed for a human read: read them against the lesson notes.

### Step 3. Game questions: re-run every generated question
```
node tools/qa/game_dump_u4.mjs u5
python3 tools/qa/game_audit_u4.py 5
python3 tools/qa/game_nopy_check.py 5     # questions with code but no "py" block (run node tools/qa/game_dump_u4.mjs u5 first)
```
Pass: 0 wrong. Unit 4 was checked across about 8,500 generated questions with 0 wrong; expect a similar number for Unit 5. Questions with no code are listed once each: read them.

### Step 4. Parsons problems (10 per lesson): exhaustive
```
python3 tools/qa/parsons_exhaustive.py       # real Python, every ordering, every wrong piece
node tools/qa/parsons_grade_test.mjs         # the page's own grader against what Python accepted
```
Pass: the printed "finished program prints" text equals the real output; the accepted orderings are exactly the page's `valid` list; every wrong piece breaks the program at EVERY line it could replace; no warnings about a wrong piece that still works. Distractors must break at every line (keep warnings at 0).
The 10 problems in each lesson must have structurally different programs (not the same shape with new names).

### Step 5. Code tracing (10 per lesson)
`python3 tools/qa/trace_audit.py`
Pass: each trace replays to the real final variables and real printed output; 10 different structures per lesson; difficulty rises from trace 1 to 10; no step description gives away the answer the student is asked for.

### Step 6. Concept order: nothing before it is taught
`python3 tools/qa/concept_order.py --unit5`
Pass: 0 problems. A Parsons or trace program may only use what its lesson and the earlier lessons have taught. Fix the program, not the audit. (If a lesson really does teach something earlier than the audit thinks, put that on the "Randy decides" list.)

### Step 7. Walkthroughs a29-a34: the scorer accepts the model answers and rejects wrong ones
Use the saved cache (section 2). For each of `a29 a30 a31 a32 a33 a34`:
```
python3 tools/qa/wt_auto_u4.py a29          # builds a first model answer from what the steps tell the student to type, scores it live, lists what is still missing
python3 tools/qa/wt_variants.py a29         # the same program typed other valid ways (quotes, spacing, blank lines, tabs, 2-space indents) must still score 100
python3 tools/qa/wt_negative.py a29         # empty/nonsense/wrong-lesson answers must not pass; deleting any one line should lower the score (a line that never matters is listed)
python3 tools/qa/wt_comments.py a29         # info: which checks really want comment CONTENT
python3 tools/qa/wt_predict.py a29          # info: prediction comments typed in other words
python3 tools/qa/tryit_u4.py a29            # "Try it" claims are confirmed by running the step's program
python3 tools/qa/tips_audit.py              # worked examples in the hint boxes are run
```
Pass: the hand-corrected model answers in `tools/qa/model/aNN.py` score 100 on the live scorer; every defect where a check cannot be met by following the instructions is fixed; variants score 100; negatives do not pass; every "Try it" claim is confirmed.
A check that insists on one exact way of typing something the text does not require is a defect (see the `widenPrint` and `widenAug` helpers in `tools/missions/core.js` for how Unit 3 and 4 handled this).

### Step 8. Assignments a151-a156
```
python3 tools/qa/asg_variants.py a151 a152 a153 a154 a155 a156
python3 tools/qa/asg_print_variants.py a151 ...
python3 tools/qa/asg_equiv.py a151 ...
```
Pass: the finished program (from `tools/missions/testkit/verify.json`) scores 100 on the live scorer; the same program typed in other valid ways, printed with `+ str()` or an f-string instead of commas, or rewritten in equivalent code (`x += 1` for `x = x + 1`, swapped operands), still scores 100. A score below 100 is a check that is too strict unless the step text says exactly that form is required.

### Step 9. Student flow on the local dev server
Restart the dev server, run `node tools/missions/bundle.mjs`, then:
`python3 tools/qa/student_flow_u4.py 5`
Pass: all steps pass (Unit 4 passed 36 of 36): a student signs in, sees the Unit 5 assignments, saves a draft, submits the finished program for every assignment, gets 100%, the submission is stored, the teacher list shows it, and a wrong program scores low and does not overwrite the better one.
Afterwards: `git checkout teacher-settings/python-records.js`.

### Step 10. Study guide questions
`tools/guides/.venv/bin/python tools/qa/guide_audit_u4.py 5`
Pass: every guide question that shows code is worked out by running it and matches the marked answer; the rest are listed for a human read.

### Step 11. Every sentence of student-facing text
```
node tools/qa/corpus_u34.mjs                                   # writes tools/qa/_corpus_u34.json (check that it includes Unit 5 strings; if not, extend the script the same way it handles Units 3 and 4)
tools/guides/.venv/bin/python tools/qa/text_check.py --u5      # spelling, punctuation and grammar rules, each distinct problem listed once
python3 tools/qa/structure_audit.py --u5                      # help links point at real help boxes, ** and ` balanced, no empty steps, its/it's, then/than, your/you're, there/their, a/an, double punctuation
python3 tools/qa/proofread.py                                  # words not in the dictionary, doubled words, double spaces, stray dashes (Unit 3 version: adapt the same way for Unit 5 if needed)
```
Then do the part no script can do: **read every instruction sentence of every Unit 5 walkthrough, assignment, hint box, Parsons step description and tracing step** (Unit 4 had about 3,240 distinct sentences). For each one ask: is it true, is it unambiguous, can a student who follows it meet the check, does it use a word or idea that has not been taught yet? Fix what is wrong; list what is a judgment call.

### Step 12. Browser checks in real Chrome
Run the existing Unit 5 browser scripts (they drive the page like a student) with the dev server up:
`tools/guides/work/chkui5.mjs`, `chkhand5.mjs`, `chkpars5.mjs`, `chktrain5.mjs` (run with `node`), and the games with `node tools/missions/arcplay.mjs shots a185,a186,a187,a188,a189,a190`.
Pass: no console errors, every Parsons and trace problem can be completed like a student would, the training walkthroughs and the help boxes show correctly, the game screens render.
Also load `apcsp/unit-5/index.html`, `apcsp/unit-5/unit-5-practice-test.html` and each of the six notes pages in Chrome and confirm no broken links or images.

### Step 13. Compare with Unit 4
Open `apcsp/unit-4/index.html` and `apcsp/unit-5/index.html` side by side. Unit 5 must have the same parts for every lesson: study guide (PDF), notes, walkthrough, assignment, bonus game; the Parsons and tracing buttons; the practice test link. Check page counts and links in the study-guide cards (`tools/guides/linkgen.py` writes them). List any difference.

## 5. How to fix things (and where the source lives)

| What is wrong | Fix it here | Then run |
|---|---|---|
| Walkthrough wording, a check that is too strict, a missing help box | `teacher-settings/python-fixes.js` (patch functions such as `fixUiWords`), or the training generator `tools/training/gen_u5.py` | `python3 tools/training/gen_u5.py`, then the Step 7 tools |
| An assignment step or check | `tools/missions/asg-u5-clear.js` (and `asg-u5a.js`, `asg-u5b.js`), core helpers in `tools/missions/core.js` | `node tools/missions/bundle.mjs` on a restarted dev server, then Steps 8 and 9 |
| A Parsons problem | `tools/parsons/u5_shapes.py` or `u5_more.py` (use `DROP` to remove a twin) | `python3 tools/parsons/gen_u5pt.py`, then Steps 4 and 6 |
| A tracing problem | the same Unit 5 generator inputs | the same generator, then Steps 5 and 6 |
| A practice-test question | `tools/practice/gen_u5_test.py` | `python3 tools/practice/gen_u5_test.py`, then Step 2 |
| A game question | `netlify/functions/gamebank.js` | Step 3 |
| A notes page (apcsp/*.html) | the page itself (these are hand-written) | Steps 1 and 12 |
| A study-guide sentence or question | `tools/guides/units/u05.py` | rebuild the Unit 5 guide with the guide tools, then Step 10 |

Rules for fixing:
- Fix one problem at a time, then re-run the step that found it. Do not batch unrelated fixes.
- After any generator runs, run `git diff --stat` and make sure only the files you meant to change changed.
- Never run `tools/parsons/gen_u3.py`. Unit 3 tracing data is made by `tools/parsons/u3_traces.py` + `gen_u3tr.py`; leave it alone.
- Do not weaken a check just to make a test pass. A check may be loosened only when the lesson text does not require the narrower form, and the change goes in the log.

## 6. Final gate before handing over

Run once more, in this order, and every one must be clean: Steps 1, 2, 3, 4, 5, 6, 7 (all six walkthroughs), 8, 9, 10, 11, 12.
Then: `git status` shows only intended files; `git diff` has no secrets, no `.env`, no `teacher-settings/python-records.js` changes; commit on your branch with a clear message. Do **not** merge to `main` and do **not** deploy.

## 7. The report you hand back (write it to `tools/qa/UNIT5_AUDIT_REPORT.md`)

Use exactly these sections:
1. **Commands run**: each step with the exact command, the date, and the result (pass, or the number of problems found and fixed).
2. **Every change**: file, old text or code, new text or code, and the reason. One line each.
3. **Randy decides**: judgment calls you did not change, with the two readings and the file/line. Include anything intentionally strict that you noticed.
4. **Could not verify**: every check you could not run or could not complete, and why. Typical items: the private Google Docs, the live grading database, a real student's Google sign-in, tests that need Chrome if you had none.
5. **Final gate result**: the full list from section 6 with pass or fail.

If any step could not be run or has unresolved failures, say so plainly. A short honest report is better than a long one that hides a gap.

## 8. Known traps

- The live API sometimes returns an empty answer; the tools retry. Do not read an empty answer as a failure of the content.
- One student-flow run changes dev state for the next: restart the dev server before every flow test.
- Walkthrough hint-box titles that end in "..." are the platform's own truncated titles, not typos.
- Unit 5 tracing and Parsons use the shared engine `u4_core.py` which handles returns, parameters and `None`. If you change the engine, re-run the Unit 3 and Unit 4 audits too, so nothing already certified breaks.
- `tools/qa`, `tools/parsons`, `tools/practice` and `tools/training` hold model answers and answer keys and must stay out of the deployed site (`.assetsignore`). Never move answer data into a served folder.
- "Pay ready" for Units 3 and 4 was certified on 2026-11-26. If you touch shared code (`core.js`, `u4_core.py`, `gamebank.js`, `python-fixes.js`), re-run the Unit 3 and Unit 4 versions of the audits you affected.
