# Week 12 — Lab report

**Name:** Yestay Ali
**Group:** practice time 18:00-19:00
**Date:** 2026-12-02

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | e95cf8a |
| Code-based stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Low-code builder | Google Sheets (free Google account) |
| Assistant (tool) | GitHub Copilot Chat (Agent mode) in Codespaces |
| Its exact model (with its version, or `not displayed`) | Copilot Fusion ( gpt-6-luna ) |
| Where the code build ran (Bolt.new / my computer / Codespace) | Codespace |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | e95cf8a |
| The availability function (file and name) | `app/src/booking.ts`, `availabilityReason` and `canBook` (the page uses `checkAvailability`) |
| The booking data the page holds now | Room A-101: one booking 10:00-11:00 (B1); <вторая комната и её брони, если есть> |
| The behaviour I expect, in one sentence | Given a start, an end and the current time, the page shows Available or Unavailable for the chosen room, and an end before the start shows only an error. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
  RUN  v3.2.7 /workspaces/se-practice/week-12/app

 ✓ src/booking.test.ts (24 tests) 9ms
 ✓ src/explain.test.ts (11 tests) 59ms

 Test Files  2 passed (2)
      Tests  35 passed (35)
   Start at  13:38:27
   Duration  772ms (transform 98ms, setup 0ms, collect 116ms, tests 69ms, environment 0ms, prepare 142ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->
The Week 11 checker before any Week 12 change: Room A-101 selected, start and end fields, current time 09:00, the Check availability and Explain availability buttons, and the existing booking 11:00-12:00.

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share:As a student, I want to enter a start time and a duration for Room A-101 and see Available or Unavailable with a clear reason, so that I know whether I can book the room before I try. -->

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | `start` field compared with the `now` field (09:00); start not after now gives `past_time` and "Choose a start time later than now." | cell `start` compared with cell `now` (09:00) in the IFS formula; gives `past_time` and the same message |
| SC2 | Duration must be greater than zero and at most 120 minutes. | `durationMinutes` number field; 0, negative, not whole or ending after 24:00 gives `invalid_time`; more than 120 gives `too_long` | `durationMinutes` cell checked first in the formula: `invalid_time` for 0 / not whole / past 24:00, `too_long` for more than 120 |
| SC3 | Overlapping bookings are unavailable. | the rule `start < booking.end` and `end > booking.start` against B1 and B2 gives `overlap` | COUNTIFS over the Bookings sheet with the same rule gives `overlap` |
| SC4 | Blocked room is unavailable. | "Room blocked" checkbox gives `room_blocked` | `roomBlocked` yes/no dropdown gives `room_blocked` |
| SC5 | Display a clear decision without changing existing bookings. | a status line Available / Unavailable with the reason code and message; the bookings list is a constant and is only read | output cells isAvailable, reasonCode, message; the Bookings sheet is only read by formulas, never written |
| SC6 | Invalid input receives understandable feedback. | the message names what to fix, e.g. "Enter a duration from 1 to 120 minutes." | the message cell shows the same sentences for each code |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | time HH:MM, the same day | `<input type="time">` Start | cell B2 (time format) on the Check sheet |
| `durationMinutes` | whole number of minutes | `<input type="number">` Duration (minutes) | cell B3 (number) |
| `roomBlocked` | yes / no | checkbox "Room blocked" | cell B4, dropdown yes / no |
| `now` | time HH:MM, 09:00 in the tests | `<input type="time">` Current time | cell B5 (time format), set to 09:00 |
| `bookings` | fixed list B1 10:00-11:00, B2 14:00-15:00 | constant array in the source, shown under Existing bookings | Bookings sheet, rows B1 and B2, read only by formulas |
| `isAvailable` | true / false | status line Available / Unavailable | cell B8, TRUE / FALSE formula |
| `reasonCode` | one of the six codes | shown under the status line | cell B9, IFS formula |
| `message` | the sentence the student sees | shown under the reason code | cell B10, formula from the reason code |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | `app/src/validation.ts` (validation functions) | parses start and now as HH:MM and checks the duration: whole number, more than 0, end not after 24:00 (invalid_time), at most 120 minutes (too_long) |
| Availability calculation | `app/src/booking.ts`, `checkContract` | applies the six rules in the contract order and returns { isAvailable, reasonCode, message }; reads the bookings B1 and B2 and never changes them |
| UI display | `app/src/App.tsx`, `App` | the inputs (start, duration, room blocked, current time), the Check availability button, and the decision, reason code and message shown as plain text |

### 4.2 How to run it

```text
cd week-12/app
npm install
npx vitest run
npm run dev
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
Context: the project is in week-12/app (React + TypeScript, Vite, Vitest). Contract (follow it exactly, keep these names and codes):
- Fixed data: Room A-101 (fictional). Bookings B1 10:00-11:00 and B2 14:00-15:00, the same day. Current time is an input on the page (09:00 in the tests). Room status blocked = no unless the checkbox is ticked.
- Inputs: start ("HH:MM"), durationMinutes (whole number), roomBlocked (boolean), now ("HH:MM"), bookings (the fixed list, never changed by a check). Outputs: isAvailable (boolean), reasonCode, message (string).
- Rules in this order, end = start + durationMinutes: 1) durationMinutes not a whole number, or 0 or less, or end after 24:00 -> 'invalid_time' ("Enter a duration from 1 to 120 minutes."); 2) start not after now -> 'past_time' ("Choose a start time later than now."); 3) durationMinutes more than 120 -> 'too_long' ("A booking can last at most 120 minutes."); 4) roomBlocked -> 'room_blocked' ("Room A-101 is blocked."); 5) start < booking.end and end > booking.start for any booking -> 'overlap' ("Overlaps the booking 10:00-11:00." with that booking's times); 6) otherwise 'available' ("Room A-101 is available 11:30-12:30." with the real times). Touching (end == booking.start) is not an overlap.
- Put input validation in a new file src/validation.ts (parse "HH:MM" and the duration, return the invalid_time / too_long errors), the availability calculation in src/booking.ts as a new exported function checkContract({ start, durationMinutes, roomBlocked, now, bookings }) returning { isAvailable, reasonCode, message }, and the UI display in src/App.tsx. Keep canBook, availabilityReason and checkAvailability in booking.ts exactly as they are, and do not change booking.test.ts or explain.test.ts.
- App.tsx: replace the End input with a "Duration (minutes)" number input; show Room A-101 with bookings B1 and B2; on Check availability show Available/Unavailable, the reasonCode and the message as plain text (no innerHTML). The Explain availability button may stay if it keeps working. The page must be usable at phone width (inputs wrap, no horizontal scroll).
- Add src/contract.test.ts with one test per case, titles starting with the ID: T1 11:30 60 min -> available; T2 10:30 60 min -> overlap; T3 11:30 60 min blocked -> room_blocked; T4 11:30 0 min -> invalid_time; T5 11:30 121 min -> too_long; T6 08:00 30 min -> past_time; T7 13:00 60 min -> available; T8 after T1-T7 the bookings are still exactly B1 and B2. now = 09:00 in every test.

Act as a software engineering assistant. Implement the Smart Campus availability contract in my GitHub Codespaces project week-12/app (React + TypeScript, Vite, Vitest). Keep all six acceptance criteria unchanged. Use fictional data only. Separate deterministic booking rules from presentation. Explain limitations and provide tests. Do not invent successful test results.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
I’ll inspect the app’s current booking logic, UI, tests, and working-tree state first, then make the contract changes and run the focused Vitest suite.

Ran terminal command: git status --short && git branch --show-current

Find files matching `week-12/app/**/*`

Search for `canBook|availabilityReason|checkAvailability|Explain availability|Duration|End`

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/AGENTS.md"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/booking.ts"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/App.tsx"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/index.css"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/package.json"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/booking.test.ts"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/explain.ts"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/explain.test.ts"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/tsconfig.json"
}

Read 
Completed with input: {
  "path": "/workspaces/se-practice/week-12/app/src/main.tsx"
}

The existing legacy booking APIs and their regression tests are independent of this new contract, so I’ll preserve them verbatim and add the contract alongside them. The current UI has a second room and end-time inputs; I’ll replace those with the required single fictional room and duration-based form, while keeping the optional explanation feature for valid intervals.

Edit , , 

Edit , , 

Ran terminal command: npm test
Tool execution failed with exit code 1

Ran terminal command: npm run build
Tool execution failed: This tool call was not run because the user rejected another tool call in the same batch. User feedback: The user denied permission.
Re-plan with the user's response in mind before retrying this call.

Ran terminal command: git --no-pager diff -- week-12/app/src/booking.ts week-12/app/src/validation.ts week-12/app/src/App.tsx week-12/app/src/index.css week-12/app/src/contract.test.ts

Edit , 

Ask User
Completed with input: {
  "message": "The earlier request to run the test suite and build was denied, so I have not run either. May I run the app’s `npm test` and `npm run build` checks now?",
  "requestedSchema": {
    "properties": {
      "run_checks": {
        "type": "boolean",
        "title": "Run tests and build",
        "description": "Authorize running the two local validation commands",
        "default": true
      }
    }
  }
}

Ran terminal command: cd /workspaces/se-practice/week-12/app && npm test

Ran terminal command: cd /workspaces/se-practice/week-12/app && npm run build
Tool execution failed with exit code 2

The new contract tests passed (8/8), and the unchanged legacy suites passed too (43 total). The build surfaced a TypeScript narrowing issue in the validation result union; I’m correcting that type and will rerun the build and tests.

Edit 

Edit 

Ran terminal command: cd /workspaces/se-practice/week-12/app && npm test

Ran terminal command: cd /workspaces/se-practice/week-12/app && npm run build

The corrected implementation now passes all 43 tests and the production TypeScript/Vite build. I’m doing a final worktree and whitespace check, including confirming the pre-existing lab-report change remains untouched.

Ran terminal command: git status --short && git diff --check

Search for `export function checkContract|export function validateDuration|T[1-8] |Durati...`

Implemented the availability contract using fictional Room A-101 data. Added time/duration validation in `validation.ts`, the deterministic `checkContract` function in `booking.ts`, and updated the duration-based UI and mobile layout in `App.tsx` and `index.css`. Added the T1–T8 contract tests in `contract.test.ts`.

**Verification:** all 43 tests passed; `npm run build` passed; `git diff --check` passed. The existing booking and explanation tests/APIs remain unchanged.

**Limitations:** bookings are fixed, fictional, and in memory; checking availability does not create or persist a booking. The explanation feature remains a mock, not a live service. The pre-existing change to `lab-report.md` was left untouched.
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/src/validation.ts` | new file: HH:MM parsing and duration checks | accept | it implements rule 1 and the too_long limit exactly as the contract says, and is kept apart from the rules and the UI |
| `app/src/booking.ts` | added checkContract with the six rules in order and the bookings B1 and B2; canBook, availabilityReason and checkAvailability unchanged | accept | I checked the order and the strict overlap test start < end and end > start, so T7 (touching B2) stays available; the old functions were not touched, so the old suite still passes |
| `app/src/App.tsx` | replaced End with Duration, shows B1 and B2, shows isAvailable, reasonCode and message as plain text | accept | the decision comes only from checkContract; no innerHTML; the layout wraps at phone width |
| `app/src/contract.test.ts` | new tests T1-T8 | accept | each test uses now = 09:00 and the real checkContract, no mocks; the titles start with the case ID |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->
     code-desktop.png shows the checker at desktop width after T1 (11:30, 60 min): Available, the reason code available and the message. code-narrow.png shows the same page in Chrome DevTools at iPhone 12 Pro width: the inputs wrap onto separate lines and nothing scrolls sideways.

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | Google Sheets (a spreadsheet with formulas, no form) |
| Plan (must be a free one: say so) | free personal Google account, no paid plan |
| Built-in AI used (`no`, or `yes` and for what) | no |
| Export (what is in `lowcode/`) | `lowcode/smart-campus-a101.xlsx`: the Check and Bookings sheets with every formula, downloaded with File > Download > Microsoft Excel |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | Check!B2, a time cell (HH:MM) |
| Duration control | Check!B3, a number cell (minutes) |
| Room-status control | Check!B4, a dropdown yes / no (data validation) |
| Current-time control | Check!B5, a time cell set to 09:00 |
| Bookings data (where B1 and B2 live) | the Bookings sheet, rows 2-3: B1 10:00-11:00 and B2 14:00-15:00, with minutes in D and E; formulas only read it, so a check never adds a row |
| Availability workflow (the rules, in order) | Check!B9 is one nested IF: invalid_time (not a number, 0 or less, not whole, end after 24:00), past_time (start not after now), too_long (more than 120), room_blocked (B4 = yes), overlap (SUMPRODUCT of start < booking end and end > booking start), otherwise available; B8 = isAvailable, B10 = message |
| Expressions or scripts (paste each one) | B12 `=IF(ISNUMBER(B2),ROUND(B2*1440),"")`; B13 `=IF(AND(ISNUMBER(B2),ISNUMBER(B3)),B12+B3,"")`; B14 `=ROUND(B5*1440)`; B8 `=B9="available"`; B9 `=IF(OR(NOT(ISNUMBER(B2)),NOT(ISNUMBER(B3))),"invalid_time",IF(OR(B3<=0,B3<>INT(B3),B13>1440),"invalid_time",IF(B12<=B14,"past_time",IF(B3>120,"too_long",IF(B4="yes","room_blocked",IF(SUMPRODUCT((Bookings!D2:D3<B13)*(Bookings!E2:E3>B12))>0,"overlap","available"))))))`; B10 builds the message from B9 (full formula in the export) |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| a "Check availability" button that runs the check on demand | a sheet has no button without a script; the formulas recalculate as soon as an input cell changes, so the decision is always shown for the current inputs |
| type checks on the inputs (a time field, a whole-number field) | the cells accept any text; the B9 formula treats anything that is not a number as invalid_time, so `abc` or `-5` gives invalid_time instead of an error |
### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->
Nothing in the low-code decision is simulated: B8-B10 are computed by the formulas from the input cells and the Bookings sheet. The only fixed value is the current time, typed as 09:00 in Check!B5 instead of the real clock, as the contract asks. There is no booking action: the sheet only checks, it never saves a request.

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | 11:30, 60 min | Available · `available` | Available · available · "Room A-101 is available 11:30-12:30." | PASS | TRUE · available · "Room A-101 is available 11:30-12:30." | PASS |
| T2 | 10:30, 60 min | Unavailable · `overlap` | Unavailable · overlap · "Overlaps the booking 10:00-11:00." | PASS | FALSE · overlap · "Overlaps the booking 10:00-11:00." | PASS |
| T3 | 11:30, 60 min, blocked = yes | Unavailable · `room_blocked` | Unavailable · room_blocked · "Room A-101 is blocked." | PASS | FALSE · room_blocked · "Room A-101 is blocked." | PASS |
| T4 | 11:30, 0 min | validation error · `invalid_time` | Unavailable · invalid_time · "Enter a duration from 1 to 120 minutes." | PASS | FALSE · invalid_time · "Enter a duration from 1 to 120 minutes." | PASS |
| T5 | 11:30, 121 min | validation error · `too_long` | Unavailable · too_long · "A booking can last at most 120 minutes." | PASS | FALSE · too_long · "A booking can last at most 120 minutes." | PASS |
| T6 | 08:00, 30 min | validation error · `past_time` | Unavailable · past_time · "Choose a start time later than now." | PASS | FALSE · past_time · "Choose a start time later than now." | PASS |
| T7 | 13:00, 60 min (ends when B2 starts) | Available · `available` | Available · available · "Room A-101 is available 13:00-14:00." | PASS | TRUE · available · "Room A-101 is available 13:00-14:00." | PASS |
| T8 | run T1–T7, then look at the bookings | still exactly B1 and B2 · `unchanged` | Existing bookings still 10:00-11:00 and 14:00-15:00 · unchanged | PASS | the Bookings sheet still has only B1 and B2 with the same times · unchanged | PASS |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 18:18 | 18:53 |
| Implementation | 18:54 | 19:09 |
| Debugging | 0 | 0 |
| Testing | 20:21 | 20:28 |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | 8/8 | 8/8 |
| Unresolved defects (a number) | 0 | 0 |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | a git diff and a pull request on GitHub, plus the Vitest suite (43 tests) run before each commit | by opening the sheet and reading the formulas cell by cell; Google keeps a version history, but there is no diff or pull request |
| How it is exported | it is already plain source files in the repository (week-12/app) | File > Download > Microsoft Excel (.xlsx), copied by hand into week-12/lowcode/ |
| How it is version-controlled | git commits on the week-12 branch | only Google's own version history inside the sheet; the .xlsx in git is a manual snapshot |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| Both builds passed 8/8 of T1-T8 with the same reason codes. | measured |
| Implementation took 5 minutes in code and 19 minutes in Google Sheets. | measured |
| The nested IF formula in the sheet is harder to read and change than checkContract in booking.ts. | impression |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
