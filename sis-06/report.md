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
(paste here)
```

The answer, pasted unedited:

```text
(paste here)
```

### 6.2 The findings, investigated

At least **five**. **Area:** `correctness`, `security`, `maintainability`, `testing` or
`failure handling`. **Label:** `confirmed`, `plausible` or `unsupported`. A confirmed finding's
evidence names a file in `code/` or a test case (T1…).

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | | | | | |
| 2 | | | | | |
| 3 | | | | | |
| 4 | | | | | |
| 5 | | | | | |

### 6.3 The first fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

### 6.4 The second fix

**Finding:** #?

**What I changed, and why:**

The diff (`git diff`), or `not feasible` and why:

```text
(paste here)
```

The re-test (the real output, or the T-cases run again and their results):

```text
(paste here)
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

### 7.2 Inspection

**Result:** `ok`, `issue` or `n/a`.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | | | |
| Injection or XSS | | | |
| Permissions | | | |
| Public sharing | | | |
| Secrets | | | |

### 7.3 SAST, DAST and SCA

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | | | |
| DAST | | | |
| SCA | | | |

### 7.4 Agent tool permissions and prompt-injection exposure

<!-- At least 30 words: what the coding assistant could read, run and change, and where text a
     user types could reach a model as instructions. Write below this line -->

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 8.2 Comparison matrix

Evidence, not opinions. **Test pass count** as `N/M`, exactly as your §5 table counts it.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | | | |
| Customization | | | |
| Maintainability | | | |
| Security controls | | | |
| Portability / versioning | | | |
| Cost | | | |

### 8.3 My selection

**Selected:** code-based / low-code

<!-- At least 40 words: why, for THIS feature, from the evidence above. Write below this line -->

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | |
| Fixes | |
| Remaining limitations | |
| Residual security risks | |

### 9.2 Release decision

**Decision:** Ready / Ready with conditions / Not ready

<!-- Keep one answer above. Ready is not allowed while a code-based case in section 5 is FAIL.
     Then at least 30 words: why, naming the findings or test cases it rests on. -->

<!-- Write your justification below this line -->

---

## 10. Reflection

<!-- 150-200 words, in your own words, without the assistant: how useful the AI was, which of its
     suggestions were wrong, and what you verified yourself.
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) found that seats=2.5 was accepted (finding 1,
     confirmed by T5). It also claimed the counter could go negative; T7 showed it cannot." -->

<!-- Write your reflection below this line -->

**Next improvement:**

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
