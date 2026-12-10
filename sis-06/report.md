# SIS #06 — Report

**Name:** Yestay Ali
**Group:** practice time 18:00-19:00
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | Late Submission Calculator: a teacher's tool that turns a raw assignment score and the hours late into the final score |
| The feature (one line) | apply the course late-submission policy to one submission and show the final score, a status code and a message |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | plain HTML and JavaScript (ES modules), no framework, no dependencies; tests with node --test |
| Low-code platform and plan | Google Sheets, free personal Google account |
| Assistant (tool) | GitHub Copilot Chat (Agent mode) in Codespaces |
| Exact model (with its version, or `not displayed`) | <заполните, когда Copilot ответит> |
| Environment (OS, browser, editor, runtime versions) | Windows 11, Google Chrome, VS Code in GitHub Codespaces (Linux), Node v24.22.2, Python Python 3.14.2 |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

<!-- 150-250 words: who uses it, what problem it solves, what the feature does, what is in scope
     and what is out of scope. Write below this line -->
The user is a teaching assistant who grades assignments for a course with a fixed late-submission policy. Today the assistant applies the policy by hand: looks at how many hours late a submission was, works out the percentage, and rounds the result. This is slow and easy to get wrong near the band edges, for example at exactly 24 or 25 hours late.

The feature is one calculation. The assistant enters the maximum points of the assignment, the raw score the student earned, and the number of whole hours the submission was late. The tool returns the final score, a status code and a short message. On time keeps the full score. One to 24 hours late loses 10 percent, 25 to 48 hours loses 20 percent, and 49 to 72 hours late is not accepted and scores 0. Invalid or missing input is rejected with a message that names the field to fix, and no score is shown.

In scope: one submission at a time, whole hours, fictional scores, the same rules in source code and in a Google Sheet. Out of scope: storing grades, student names or IDs, logins, partial hours, extensions, and any connection to a real grading system.

### 2.2 Acceptance criteria

Four to six, AC1–AC6. **Kind:** `normal`, `invalid input` or `failure`. At least one `invalid input`
and one `failure`.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | A submission 0 hours late shows status on_time and the final score equal to the raw score | normal | enter 100 / 80 / 0 and read the result: on_time, 80 |
| AC2 | 1-24 hours late shows late_penalty and the score minus 10 percent; 25-48 hours shows late_penalty and minus 20 percent, rounded to a whole number | normal | enter 100 / 80 / 24 (expect 72) and 100 / 80 / 25 (expect 64) |
| AC3 | 49-72 hours late shows too_late and a final score of 0 | normal | enter 100 / 80 / 49 and read too_late, 0 |
| AC4 | Hours late outside 0-72 or not a whole number, max points outside 1-100, or a score above max points shows invalid_input, a message naming the field, and no final score | invalid input | enter 100 / 80 / 73 and 100 / 120 / 0 and read the message |
| AC5 | An empty or non-numeric field shows invalid_input with a message naming that field; the page keeps working and the previous result is cleared | failure | calculate a valid case, then clear the score and calculate again |
| AC6 | Calculating the same input twice gives the same result: the penalty is never applied twice | normal | enter 100 / 80 / 10, press Calculate twice, read 72 both times |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | maxPoints: whole number 1-100; score: whole number 0 to maxPoints; hoursLate: whole number 0-72 |
| Outputs | finalScore (whole number, or empty when invalid); status: on_time, late_penalty, too_late or invalid_input; message (one sentence) |
| Rules | in this order: 1) any input empty, not a whole number or out of range, or score above maxPoints: invalid_input; 2) hoursLate = 0: on_time, finalScore = score; 3) 1-24: late_penalty, finalScore = round(score x 0.9); 4) 25-48: late_penalty, finalScore = round(score x 0.8); 5) 49-72: too_late, finalScore = 0. The calculation stores nothing. |
| Error feedback | "Enter max points as a whole number from 1 to 100." / "Enter a score from 0 to max points." / "Enter hours late as a whole number from 0 to 72." |

Example data, at least three rows:

| # | Input | Expected result |
| --- | --- | --- |
| 1 | maxPoints 100, score 80, hoursLate 0 | on_time, finalScore 80, "Submitted on time: 80 / 100." |
| 2 | maxPoints 100, score 80, hoursLate 25 | late_penalty, finalScore 64, "25 hours late: 20% penalty, 64 / 100." |
| 3 | maxPoints 100, score 80, hoursLate 49 | too_late, finalScore 0, "More than 48 hours late: not accepted, 0 / 100." |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

The file in `code/` for each part (add the function name if you like: `code/logic.js: decide`).

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | `code/validation.js: validateInput` | checks the three raw form values: whole numbers, maxPoints 1-100, score 0 to maxPoints, hoursLate 0-72; returns the values or the message for the first wrong field |
| Core logic | `code/logic.js: calculatePenalty` | applies the late policy in order (on_time, 10%, 20%, too_late) and returns finalScore, status and message; stores nothing |
| User-facing output | `code/output.js: renderResult` | writes the status, final score and message into the page with textContent and clears the old result on invalid input |

### 3.2 Build and run

The commands, exactly as in `code/README.md`:

```text
cd sis-06/code
node --test
python3 -m http.server 8000
```

### 3.3 Demonstration

<!-- Name the screenshot(s) in evidence/ (code-....png) and say what each shows. Write below this line -->
evidence/code-demo.png shows the page after 100 / 80 / 25: status late_penalty, final score 64 and the message "25 hours late: 20% penalty, 64 / 100.", unchanged after pressing Calculate a second time.

### 3.4 AI prompts, edits and my own decisions

**Kind:** `prompt` (what you asked), `edit` (a substantive change to the AI's output) or `decision`
(a choice you made yourself). At least three rows, at least one `prompt` and one `decision`.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | asked Copilot for validation.js, logic.js, output.js, index.html and node:test tests from the §2.3 contract, with no dependencies | the contract had to be the only source of the rules, and no dependencies means nothing for npm audit to flag |
| 2 | decision | plain HTML and JavaScript with node --test instead of React and Vitest | the feature is one calculation; a framework would add dependencies and setup time without changing the result |
| 3 | decision | I checked the band edges in logic.js (=== 0, <= 24, <= 48) and the 0-72 limit in validation.js, and searched output.js for innerHTML before accepting | T1, T3, T4 and T5 sit exactly on those edges, T6 (73) must be stopped by validation, and the output must be plain text |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Google Sheets (a spreadsheet with formulas, no form) |
| Plan (`free` and its name) | free personal Google account |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | `lowcode/late-penalty.xlsx`: the Calculator and Examples sheets with every formula |

### 4.2 Configuration

How each part of the contract (§2.3) is configured in the builder.

| Part | How I configured it |
| --- | --- |
| Inputs | Calculator!B2 maxPoints, B3 score, B4 hoursLate: plain number cells, typed by the user |
| Rules | B11-B13 check each input (whole number and range, score not above maxPoints); B7 applies the contract order: invalid_input, then on_time (0), late_penalty (1-48), too_late (49-72) |
| Outputs | B7 status, B8 finalScore (empty when invalid), B9 message |
| Sample data | the Examples sheet: the three example rows of §2.3 with the expected result |
| Expressions | B11 `=IF(ISNUMBER(B2),AND(B2=INT(B2),B2>=1,B2<=100),FALSE)`; B12 `=IF(AND(ISNUMBER(B3),B11),AND(B3=INT(B3),B3>=0,B3<=B2),FALSE)`; B13 `=IF(ISNUMBER(B4),AND(B4=INT(B4),B4>=0,B4<=72),FALSE)`; B7 `=IF(NOT(B11),"invalid_input",IF(NOT(B12),"invalid_input",IF(NOT(B13),"invalid_input",IF(B4=0,"on_time",IF(B4<=48,"late_penalty","too_late")))))`; B8 `=IF(B7="invalid_input","",IF(B7="on_time",B3,IF(B7="too_late",0,IF(B4<=24,ROUND(B3*0.9),ROUND(B3*0.8)))))`; B9 builds the message from B7 (full formula in the export) |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| no Calculate button without Apps Script | the formulas recalculate as soon as an input cell changes; for T7 I typed the same input a second time |
| no input types: a cell accepts any text or a formula | B11-B13 treat anything that is not a whole number in range as invalid_input |

### 4.4 Incomplete, mocked or simulated

<!-- Everything in the low-code version that is incomplete, mocked or simulated, clearly labelled.
     "None" only if it is true. Write below this line -->
     Nothing in the low-code decision is simulated: B7-B9 are computed by the formulas from the input cells. The Examples sheet is static reference data (the §2.3 rows), not results; the real results are always read from the Calculator sheet.

---

## 5. Task 4 — common test suite

At least eight cases, T1–T8, written **before** either version was built. **Category:** `normal`,
`boundary`, `invalid`, `repeated`, `error`, every one at least once. **Verdict:** `PASS`, `FAIL`,
`SIMULATED` or `NOT RUN`. A simulated result is never `PASS`.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | maxPoints 100, score 80, hoursLate 0 | on_time, finalScore 80 | on_time, 80, "Submitted on time: 80 / 100." | PASS | on_time, 80, "Submitted on time: 80 / 100." | PASS |
| T2 | normal | maxPoints 100, score 80, hoursLate 10 | late_penalty, finalScore 72 | late_penalty, 72, "10 hours late: 10% penalty, 72 / 100." | PASS | late_penalty, 72, "10 hours late: 10% penalty, 72 / 100." | PASS |
| T3 | boundary | maxPoints 100, score 80, hoursLate 24 (last hour of the 10% band) | late_penalty, finalScore 72 | late_penalty, 72, "24 hours late: 10% penalty, 72 / 100." | PASS | late_penalty, 72, "24 hours late: 10% penalty, 72 / 100." | PASS |
| T4 | boundary | maxPoints 100, score 80, hoursLate 25 (first hour of the 20% band) | late_penalty, finalScore 64 | late_penalty, 64, "25 hours late: 20% penalty, 64 / 100." | PASS | late_penalty, 64, "25 hours late: 20% penalty, 64 / 100." | PASS |
| T5 | boundary | maxPoints 100, score 80, hoursLate 49 (first hour past 48) | too_late, finalScore 0 | too_late, 0, "More than 48 hours late: not accepted, 0 / 100." | PASS | too_late, 0, "More than 48 hours late: not accepted, 0 / 100." | PASS |
| T6 | invalid | maxPoints 100, score 80, hoursLate 73 (one past the range) | invalid_input, no finalScore, "Enter hours late as a whole number from 0 to 72." | invalid_input, empty final score, "Enter hours late as a whole number from 0 to 72." | PASS | invalid_input, B8 empty, "Enter hours late as a whole number from 0 to 72." | PASS |
| T7 | repeated | maxPoints 100, score 80, hoursLate 10, Calculate pressed twice | late_penalty, finalScore 72 both times (no double penalty) | late_penalty, 72 after the first and the second click | PASS | late_penalty, 72 after typing 10 the first and the second time | PASS |
| T8 | error | maxPoints 100, score left empty, hoursLate 0 | invalid_input, no finalScore, "Enter a score from 0 to max points." | invalid_input, empty final score, "Enter a score from 0 to max points." | PASS | invalid_input, B8 empty, "Enter a score from 0 to max points." | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

How you made sure the assistant made no automatic changes, and what it was given:

<!-- Write below this line -->

What you sent, exactly:

```text
You are a read-only reviewer for my Late Submission Calculator. Do not edit or change any files. Review the correctness, security, maintainability, testing and failure handling of code/validation.js, code/logic.js, code/output.js, code/index.html and code/logic.test.js against the contract above. For each finding give the file and line, the severity and how I can reproduce it. Say which findings you are sure about and which are guesses.
```

The answer, pasted unedited:

```text
I read the five files and checked them against the contract by reading the code. I could not run `node --test` or open the page in this session because I have no shell here, so treat the behaviour claims below as derived from the code, not observed. I changed no files.

**Overall:** The code matches the contract on the main path. Boundaries 0, 1, 24, 25, 48, 49 and 72 are handled correctly, the three example rows give the expected results, and the output is written with `textContent`, so I found no injection or storage issues. The findings are mostly validation looseness, a missing guard in `logic.js`, and test gaps.

## Findings

**1. `logic.js` line 10: negative hours fall into the 10% band.** *Severity: low (not reachable from the page).* `calculatePenalty` only checks `hoursLate === 0`, then `<= 24`, so `-5` is treated as a late submission.
- Reproduce: `calculatePenalty({ maxPoints: 100, score: 80, hoursLate: -5 })` returns `status: "late_penalty"`, `finalScore: 72`, and a message reading "-5 hours late".
- The page never reaches this because `validation.js` rejects it first.
- *Certain* (from reading the code).

**2. `validation.js` lines 7–13: `isWholeNumber` accepts non-decimal forms.** *Severity: low; a judgement call about the spec.* It uses `Number()`, so `"1e2"`, `"0x10"`, `"+5"`, `" 80 "` and `"80."` all pass.
- Reproduce: `validateInput({ maxPoints: "1e2", score: "80", hoursLate: "0" })` returns `ok: true` with `maxPoints` 100. `maxPoints: "0x10"` gives 16.
- The number input in the page does allow typing `e`, so `1e2` can be entered.
- *Certain* about the behaviour. Whether the spec means to reject it is your call.

**3. `logic.test.js` has no tests for several contract rules.** *Severity: medium.* Missing cases include:
- `score > maxPoints` (a contract rule, invalid_input)
- `maxPoints` 0 and 101
- negative score
- non-integer input such as `"80.5"`
- hours 48 (upper edge of the 20% band), 1, and 72
- the error text for `maxPoints` and `hoursLate`
- rounding at .5, e.g. `score 5` → 5

*Certain* (checked the test file).

**4. `logic.test.js` lines 7–17: `calculateRaw` re-implements the pipeline from `output.js`.** *Severity: medium.* The tests do not exercise `wireForm`, so the mapping at `output.js` lines 23–27 (invalid → `finalScore: null`, `status: "invalid_input"`) is untested. `output.js` and `index.html` have no tests at all. *Certain.*

**5. Rounding at .5 is not specified and is untested.** *Severity: low.* `Math.round(score * 0.9)` at `logic.js` line 11 gives `5 → 5` (4.5 rounds up). That result relies on `Math.round` rounding halves up and on the float value of 0.9 being slightly above 0.9. The contract says only "round", so the intended half-case rule is unstated.
- *Result: certain. Whether the spec means half-up: guess.*

**6. `output.js` line 6 and `index.html` line 103: users see raw status tokens.** *Severity: low (UX).* `textContent = result.status` shows strings like `invalid_input` and `late_penalty` on the page. *Certain that it shows them. Whether users find it confusing: guess.*

**7. Accessibility gaps in `index.html`.** *Severity: low.* Error text is not tied to its input (no `aria-describedby`, no `aria-invalid`), and focus does not move to the bad field. The inputs have no `min`/`max` hints (lines 90, 94, 98). *Certain about the markup. Impact on screen-reader users: guess.*

**8. `validation.js` line 16: `validateInput(undefined)` throws.** *Severity: low.* `raw.maxPoints` throws a TypeError. `wireForm` always passes an object, so this is not reachable from the page. *Certain.*

**9. Documentation and dev-server issues in `README.md`.** *Severity: low.*
- Line 6: `cd sis-06/code` only works from the repo root, not from inside `code/`.
- Line 8: `python3 -m http.server` binds to all interfaces by default, so the page is reachable from the local network during development.
- *Both certain.*

**10. Failure handling when the page is opened directly.** *Severity: low.* Opening `index.html` via `file://` silently fails to load the modules and shows an unchanged form with no message. The README mentions the HTTP requirement, but the page has no `<noscript>` or load-error text. *Certain about the behaviour. How often people hit it: guess.*

## Checked and found correct

- Security: no `innerHTML`, no network calls, no storage, no `eval`. Output is written with `textContent` only.
- Contract outputs: status values, `finalScore` as empty for invalid input, and the three example messages all match.
- Band logic: the 49–72 range maps to `too_late` via `> 48`, which matches the contract.

## Next steps

Running `node --test` and checking the page in a browser would confirm the items marked "certain" and settle the guesses. If you want, I can draft the missing test cases for finding 3 as a proposal (I would not edit the files without your go-ahead).
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | calculatePenalty treats negative hoursLate as a 10% late submission | correctness | ran calculatePenalty with hoursLate -5 in node | confirmed | code/logic.js: it returned late_penalty, 72 and "-5 hours late"; only validation.js stops this today |
| 2 | isWholeNumber accepts non-decimal numbers such as 1e2 and 0x10 | correctness | ran validateInput with maxPoints "1e2" in node | confirmed | code/validation.js: it returned ok: true with maxPoints 100 |
| 3 | the tests miss boundaries 48 and 72, maxPoints 0 and 101, and score above maxPoints | testing | searched code/logic.test.js for 48, 72 and 101 | confirmed | code/logic.test.js has none of these inputs; only T1-T8 are covered |
| 4 | validateInput(undefined) throws a TypeError | failure handling | ran validateInput(undefined) in node | confirmed | code/validation.js threw TypeError on raw.maxPoints; not reachable from the page because wireForm always passes an object |
| 5 | the dev server binds to all interfaces | security | ran python3 -m http.server 8000 and read its first line | confirmed | code/README.md command printed "Serving HTTP on 0.0.0.0 port 8000"; binding to 127.0.0.1 would limit it to this machine |

### 6.3 The first fix

**Finding:** #2

**What I changed, and why:** isWholeNumber in validation.js now accepts only decimal digits, so inputs like 1e2 or 0x10 are rejected as the contract asks for whole numbers typed as digits; I added a test that failed before the fix.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/logic.test.js b/sis-06/code/logic.test.js
index 4eeb42a..7a0ddba 100644
--- a/sis-06/code/logic.test.js
+++ b/sis-06/code/logic.test.js
@@ -76,3 +76,10 @@ test("T8 an empty score is invalid with the score message", () => {
     message: "Enter a score from 0 to max points.",
   });
 });
+
+test("F2: maxPoints 1e2 is rejected as not a whole number", () => {
+  assert.deepEqual(validateInput({ maxPoints: "1e2", score: "80", hoursLate: "0" }), {
+    ok: false,
+    message: "Enter max points as a whole number from 1 to 100.",
+  });
+});
diff --git a/sis-06/code/validation.js b/sis-06/code/validation.js
index 35b96e1..381bfda 100644
--- a/sis-06/code/validation.js
+++ b/sis-06/code/validation.js
@@ -5,11 +5,7 @@ const messages = {
 };
 
 function isWholeNumber(raw) {
-  return (
-    typeof raw === "string" &&
-    raw.trim() !== "" &&
-    Number.isInteger(Number(raw))
-  );
+  return typeof raw === "string" && /^\s*\d+\s*$/.test(raw);
 }
 
 export function validateInput(raw) {
diff --git a/sis-06/report.md b/sis-06/report.md
index 4ef8fe5..4bcb3fe 100644
--- a/sis-06/report.md
+++ b/sis-06/report.md
@@ -177,13 +177,66 @@ How you made sure the assistant made no automatic changes, and what it was given
 What you sent, exactly:
 
 ```text
-(paste here)
+You are a read-only reviewer for my Late Submission Calculator. Do not edit or change any files. Review the correctness, security, maintainability, testing and failure handling of code/validation.js, code/logic.js, code/output.js, code/index.html and code/logic.test.js against the contract above. For each finding give the file and line, the severity and how I can reproduce it. Say which findings you are sure about and which are guesses.
 ```
 
 The answer, pasted unedited:
 
 ```text
-(paste here)
+I read the five files and checked them against the contract by reading the code. I could not run `node --test` or open the page in this session because I have no shell here, so treat the behaviour claims below as derived from the code, not observed. I changed no files.
+
+**Overall:** The code matches the contract on the main path. Boundaries 0, 1, 24, 25, 48, 49 and 72 are handled correctly, the three example rows give the expected results, and the output is written with `textContent`, so I found no injection or storage issues. The findings are mostly validation looseness, a missing guard in `logic.js`, and test gaps.
+
+## Findings
+
+**1. `logic.js` line 10: negative hours fall into the 10% band.** *Severity: low (not reachable from the page).* `calculatePenalty` only checks `hoursLate === 0`, then `<= 24`, so `-5` is treated as a late submission.
+- Reproduce: `calculatePenalty({ maxPoints: 100, score: 80, hoursLate: -5 })` returns `status: "late_penalty"`, `finalScore: 72`, and a message reading "-5 hours late".
+- The page never reaches this because `validation.js` rejects it first.
+- *Certain* (from reading the code).
+
+**2. `validation.js` lines 7–13: `isWholeNumber` accepts non-decimal forms.** *Severity: low; a judgement call about the spec.* It uses `Number()`, so `"1e2"`, `"0x10"`, `"+5"`, `" 80 "` and `"80."` all pass.
+- Reproduce: `validateInput({ maxPoints: "1e2", score: "80", hoursLate: "0" })` returns `ok: true` with `maxPoints` 100. `maxPoints: "0x10"` gives 16.
+- The number input in the page does allow typing `e`, so `1e2` can be entered.
+- *Certain* about the behaviour. Whether the spec means to reject it is your call.
+
+**3. `logic.test.js` has no tests for several contract rules.** *Severity: medium.* Missing cases include:
+- `score > maxPoints` (a contract rule, invalid_input)
+- `maxPoints` 0 and 101
+- negative score
+- non-integer input such as `"80.5"`
+- hours 48 (upper edge of the 20% band), 1, and 72
+- the error text for `maxPoints` and `hoursLate`
+- rounding at .5, e.g. `score 5` → 5
+
+*Certain* (checked the test file).
+
+**4. `logic.test.js` lines 7–17: `calculateRaw` re-implements the pipeline from `output.js`.** *Severity: medium.* The tests do not exercise `wireForm`, so the mapping at `output.js` lines 23–27 (invalid → `finalScore: null`, `status: "invalid_input"`) is untested. `output.js` and `index.html` have no tests at all. *Certain.*
+
+**5. Rounding at .5 is not specified and is untested.** *Severity: low.* `Math.round(score * 0.9)` at `logic.js` line 11 gives `5 → 5` (4.5 rounds up). That result relies on `Math.round` rounding halves up and on the float value of 0.9 being slightly above 0.9. The contract says only "round", so the intended half-case rule is unstated.
+- *Result: certain. Whether the spec means half-up: guess.*
+
+**6. `output.js` line 6 and `index.html` line 103: users see raw status tokens.** *Severity: low (UX).* `textContent = result.status` shows strings like `invalid_input` and `late_penalty` on the page. *Certain that it shows them. Whether users find it confusing: guess.*
+
+**7. Accessibility gaps in `index.html`.** *Severity: low.* Error text is not tied to its input (no `aria-describedby`, no `aria-invalid`), and focus does not move to the bad field. The inputs have no `min`/`max` hints (lines 90, 94, 98). *Certain about the markup. Impact on screen-reader users: guess.*
+
+**8. `validation.js` line 16: `validateInput(undefined)` throws.** *Severity: low.* `raw.maxPoints` throws a TypeError. `wireForm` always passes an object, so this is not reachable from the page. *Certain.*
+
+**9. Documentation and dev-server issues in `README.md`.** *Severity: low.*
+- Line 6: `cd sis-06/code` only works from the repo root, not from inside `code/`.
+- Line 8: `python3 -m http.server` binds to all interfaces by default, so the page is reachable from the local network during development.
+- *Both certain.*
+
+**10. Failure handling when the page is opened directly.** *Severity: low.* Opening `index.html` via `file://` silently fails to load the modules and shows an unchanged form with no message. The README mentions the HTTP requirement, but the page has no `<noscript>` or load-error text. *Certain about the behaviour. How often people hit it: guess.*
+
+## Checked and found correct
+
+- Security: no `innerHTML`, no network calls, no storage, no `eval`. Output is written with `textContent` only.
+- Contract outputs: status values, `finalScore` as empty for invalid input, and the three example messages all match.
+- Band logic: the 49–72 range maps to `too_late` via `> 48`, which matches the contract.
+
+## Next steps
+
+Running `node --test` and checking the page in a browser would confirm the items marked "certain" and settle the guesses. If you want, I can draft the missing test cases for finding 3 as a proposal (I would not edit the files without your go-ahead).
 ```
 
 ### 6.2 The findings, investigated
@@ -194,11 +247,11 @@ evidence names a file in `code/` or a test case (T1…).
 
 | # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
 | --- | --- | --- | --- | --- | --- |
-| 1 | | | | | |
-| 2 | | | | | |
-| 3 | | | | | |
-| 4 | | | | | |
-| 5 | | | | | |
+| 1 | calculatePenalty treats negative hoursLate as a 10% late submission | correctness | ran calculatePenalty with hoursLate -5 in node | confirmed | code/logic.js: it returned late_penalty, 72 and "-5 hours late"; only validation.js stops this today |
+| 2 | isWholeNumber accepts non-decimal numbers such as 1e2 and 0x10 | correctness | ran validateInput with maxPoints "1e2" in node | confirmed | code/validation.js: it returned ok: true with maxPoints 100 |
+| 3 | the tests miss boundaries 48 and 72, maxPoints 0 and 101, and score above maxPoints | testing | searched code/logic.test.js for 48, 72 and 101 | confirmed | code/logic.test.js has none of these inputs; only T1-T8 are covered |
+| 4 | validateInput(undefined) throws a TypeError | failure handling | ran validateInput(undefined) in node | confirmed | code/validation.js threw TypeError on raw.maxPoints; not reachable from the page because wireForm always passes an object |
+| 5 | the dev server binds to all interfaces | security | ran python3 -m http.server 8000 and read its first line | confirmed | code/README.md command printed "Serving HTTP on 0.0.0.0 port 8000"; binding to 127.0.0.1 would limit it to this machine |
```

The re-test (the real output, or the T-cases run again and their results):

```text
✔ T1 on time keeps the score (3.092153ms)
✔ T2 ten hours late applies the 10% penalty (0.215092ms)
✔ T3 24 hours late stays in the 10% band (0.178303ms)
✔ T4 25 hours late starts the 20% band (0.234087ms)
✔ T5 49 hours late is not accepted (0.293428ms)
✔ T6 hoursLate 73 is invalid (0.198641ms)
✔ T7 calculating the same input twice gives the same result (0.268471ms)
✔ T8 an empty score is invalid with the score message (0.259534ms)
✔ F2: maxPoints 1e2 is rejected as not a whole number (0.339444ms)
ℹ tests 9
ℹ suites 0
ℹ pass 9
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 101.59148
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:** calculatePenalty in logic.js now returns invalid_input for hoursLate below 0 or above 72 instead of treating it as late, so the logic is safe even if it is called without validation; I added a test that failed before the fix.

The diff (`git diff`), or `not feasible` and why:

```text
diff --git a/sis-06/code/logic.js b/sis-06/code/logic.js
index 35d76f8..cc6c819 100644
--- a/sis-06/code/logic.js
+++ b/sis-06/code/logic.js
@@ -1,4 +1,12 @@
 export function calculatePenalty({ maxPoints, score, hoursLate }) {
+  if (hoursLate < 0 || hoursLate > 72) {
+    return {
+      finalScore: null,
+      status: "invalid_input",
+      message: "Enter hours late as a whole number from 0 to 72.",
+    };
+  }
+
   if (hoursLate === 0) {
     return {
       finalScore: score,
diff --git a/sis-06/code/logic.test.js b/sis-06/code/logic.test.js
index 7a0ddba..f91147c 100644
--- a/sis-06/code/logic.test.js
+++ b/sis-06/code/logic.test.js
@@ -83,3 +83,10 @@ test("F2: maxPoints 1e2 is rejected as not a whole number", () => {
     message: "Enter max points as a whole number from 1 to 100.",
   });
 });
+
+test("F1: calculatePenalty rejects negative hoursLate", () => {
+  const result = calculatePenalty({ maxPoints: 100, score: 80, hoursLate: -5 });
+
+  assert.equal(result.status, "invalid_input");
+  assert.equal(result.finalScore, null);
+});

```

The re-test (the real output, or the T-cases run again and their results):

```text
✔ T1 on time keeps the score (3.005899ms)
✔ T2 ten hours late applies the 10% penalty (0.2031ms)
✔ T3 24 hours late stays in the 10% band (0.174936ms)
✔ T4 25 hours late starts the 20% band (0.219009ms)
✔ T5 49 hours late is not accepted (0.238415ms)
✔ T6 hoursLate 73 is invalid (0.194242ms)
✔ T7 calculating the same input twice gives the same result (0.25704ms)
✔ T8 an empty score is invalid with the score message (0.224549ms)
✔ F2: maxPoints 1e2 is rejected as not a whole number (0.303607ms)
✔ F1: calculatePenalty rejects negative hoursLate (0.398935ms)
ℹ tests 10
ℹ suites 0
ℹ pass 10
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 113.057156
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | the correctness of the final score a teaching assistant records, and the integrity of the late policy rules in logic.js and in the Calculator sheet |
| Trust boundaries | the user's typed values cross into validation.js (code) and into the input cells B2-B4 (sheet); everything after validation is trusted; the sheet's formulas are editable by whoever has edit rights |
| Attack surfaces | the three form inputs of index.html, the three input cells of the sheet, the sheet's sharing settings, and the dev server on port 8000 |
| Likely misuse | typing hostile or odd values (scripts, huge numbers, 1e2, a formula like =1+1) to get a wrong score shown, or someone with edit access changing a sheet formula to give a better score |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | validation.js and the sheet's B11-B13 checks; typed -5, 99999999999 and 1e2 into the page; typed =1+1 into the sheet's B3 | issue | code: all three give invalid_input (1e2 only after fix #2); sheet: =1+1 is evaluated as 2 and accepted as a valid score |
| Injection or XSS | grep for innerHTML, eval and document.write in code/; pasted <script>alert(1)</script> into the Score field and the sheet's B3 | ok | no matches in code/; output.js uses textContent; no alert ran; the sheet shows invalid_input and the text as plain text |
| Permissions | who can edit the sheet and the code | ok | the sheet is owned by my account only; the code is in my own repository and Codespace |
| Public sharing | the sheet's sharing dialog and the Codespace port visibility | ok | General access is Restricted (evidence/lowcode-sharing.png); port 8000 is Private in the Ports tab |
| Secrets | grep -rni for key, token, password and secret in code/; looked at the sheet | ok | no key, token or password anywhere in code/ or in the sheet; the app needs none |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Reading the source code while the program is not running, and looking for dangerous places in it| grep for innerHTML, eval( and document.write in code/*.js and index.html, and reading validation.js and logic.js by hand (the review findings #1 and #2) | no dangerous pattern; two logic findings, both fixed |
| DAST | Running the application with bad input and watching how the program behaves | ran my own page and my own sheet with -5, 99999999999, 1e2, <script>alert(1)</script> and =1+1 | page: all rejected with invalid_input; sheet: =1+1 accepted as 2 (issue) |
| SCA | Checking the third-party libraries the project uses for known vulnerabilities | read package.json | n/a: the project has no third-party dependencies, so there is nothing to audit |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 7 | 6 |
| Implementation | 16 | 15 |
| Debugging | 0 | 5 |
| Testing | 6 | 7 |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 8/8 | 8/8 | §5, T1-T8 on both builds |
| Customization | any rule, message or layout can be changed; two review fixes were added as code and tests | limited to formulas in cells; no button without Apps Script | §3.4, §4.3, §6.3-6.4 |
| Maintainability | rules split into validation.js, logic.js and output.js; 10 automated tests run with node --test | all rules sit in six nested formulas in B7-B13; every change is re-checked by hand | §3.1, §4.2 |
| Security controls | input validated and output written with textContent; review fixes #1 and #2; no dependencies | sharing Restricted; but a formula like =1+1 typed into an input cell is evaluated and accepted | §6.2, §7.2 |
| Portability / versioning | plain files in git with diffs and commits; runs anywhere with a browser and Node | Google's version history only; the .xlsx in lowcode/ is a manual export | §3.2, §4.1 |
| Cost | free: GitHub Codespaces free hours, no paid tools | free personal Google account | §1, §4.1 |

### 8.3 My selection

**Selected:** low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

I select the low-code build. Both versions passed all 8 test cases. The spreadsheet is more practical for this featurе: it works in any browser without Node, npm or a server, and anyone can read its rules in the cells. It was not faster, though: 33 minutes in total against 29 for the code. It also has weaknesses: the formula =1+1 typed into an input cell was calculated as 2 and accepted, and there are no automated tests.

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | review findings #1 (logic.js treated negative hoursLate as late), #2 (validation.js accepted 1e2 and 0x10), #3 (tests missed the 48, 72 and maxPoints 0/101 boundaries), #4 (validateInput(undefined) threw), #5 (dev server bound to 0.0.0.0); in the sheet, =1+1 typed into an input cell is evaluated and accepted (§7.2) |
| Fixes | #2: isWholeNumber accepts decimal digits only; #1: calculatePenalty returns invalid_input for hoursLate below 0 or above 72; each with a test that failed first (§6.3, §6.4) |
| Remaining limitations | #3 and #4 are not fixed; the sheet has no automated tests and no Calculate button; part of the minutes in §8.1 were logged by hand |
| Residual security risks | in the sheet, a formula in an input cell is run, and anyone given edit access could change the formulas in B7-B13; the code version has no third-party dependencies and writes output with textContent |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->
**Decision:** Ready with conditions

<!-- Write your justification below this line -->

Ready with conditions. All tests T1-T8 passed, but there is a problem with =1+1: the input cell calculated it as 2 and accepted it. This means a formula can be typed into an input cell instead of a number. Before release, data validation that allows only whole numbers must be added to the input cells B2-B4.

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->
Copilot wrote validation.js, logic.js, output.js, index.html and the tests T1–T8. I checked T1–T8 manually. Claude found 10 possible problems, and this saved me a lot of time on checking. Copilot's validation.js accepted 1e2 and 0x10 as whole numbers, and logic.js had no protection against negative hours: -5 gave a 10% penalty. I checked the old code manually. I ran the old validateInput with node and maxPoints: '1e2'. The result was ok: true, maxPoints: 100, which means the input was accepted, although it should have been rejected. I also ran calculatePenalty with hoursLate: -5. The result was status late_penalty, score 72 and the message -5 hours late: 10% penalty. It should have been invalid_input. T1–T8 checked normal cases, such as maxPoints 100, score 80 and hoursLate 10. But when I ran the code manually with 1e2 and -5, it gave wrong results. I understood that 8 out of 8 passed tests does not mean that everything is correct. I would add tests for the boundaries 48 and 72.

**Next improvement:**  I would add tests for the boundaries 48 and 72.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | |
| Exact model | |
| Prompt (summary) | |
| Output I used | |
| Problems I found in it | |
| Changes I made | |
| Verification sources | |

### 11.3 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |
