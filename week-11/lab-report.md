# Week 11 — Lab report

**Name:**
**Group:**
**Date:**

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Codex |
| Its exact model (with its version, or `not displayed`) | gpt-6.1-terra |
| Assistant I reviewed with (tool) | Codex read-only subagent |
| Its exact model (with its version, or `not displayed`) | gpt-6.1-terra |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | ff5bde3 (reconstructed after implementation from Week 10 source; not a contemporaneous checkpoint) |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | local computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.7 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 20 tests |
| `npm run build` | yes | pass | Browserslist data outdated warning |
| `npm run lint` | yes | pass | |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.7 /Users/Z1/Desktop/software_engineering/week-11/app

 ✓ src/lib/booking.test.ts (20 tests) 2ms

 Test Files  1 passed (1)
      Tests  20 passed (20)
   Start at  00:31:50
   Duration  249ms (transform 26ms, setup 0ms, collect 29ms, tests 2ms, environment 0ms, prepare 72ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | src/lib/booking.ts: canBook |
| The UI component | src/components/RoomAvailabilityChecker.tsx: RoomAvailabilityChecker |
| The repository instructions | app/AGENTS.md |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | string | Trimmed length 1–60; reject otherwise. |
| `start` | input | HH:MM | Reject malformed or out-of-day values. |
| `end` | input | HH:MM | Reject malformed or out-of-day values. |
| `isAvailable` | input | boolean | Reject non-booleans and inconsistency with reasonCode. |
| `reasonCode` | input | one of six codes | Reject unknown or inconsistent values. |
| `explanation` | output | string | Reject empty, over 280 characters, more than two sentences, inconsistent status or unsupported times; use fallback. |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

F1 Preserve existing rules. F2 Agree with the deterministic result and invent no booking details. F3 Reject empty, malformed or overly long input. F4 Use a safe fallback on timeout, error or unavailable key. F5 Distinguish generated text from confirmed status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | An input error; the adapter is not called. |
| The model times out | A deterministic fallback. |
| The model fails (error, no key) | A deterministic fallback. |
| The model's answer contradicts the decision, or invents a detail | A deterministic fallback. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
request -> availabilityReason / canBook (decides) -> mockAdapter -> validated explanation or deterministic fallback -> UI; the status stays separate.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
(paste here)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
(paste here)
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |
| | | | |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | |
| The timeout (milliseconds) | |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | available | available | pass | E1 F1: adjacent booking remains available and explanation agrees |
| E2 | overlap | overlap | overlap | pass | E2 F2: overlap is unavailable and explained |
| E3 | blocked room | room_blocked | room_blocked | pass | E3 F1: blocked room |
| E4 | invalid time | invalid_time | invalid_time | pass | E4 F1: invalid interval |
| E5 | past time | past_time | past_time | pass | E5 F1: past time |
| E6 | empty input | reject | rejected | pass | E6 F3: blank room is rejected before adapter |
| E7 | long input | reject | rejected | pass | E7 F3: long room is rejected |
| E8 | timeout | fallback | fallback | pass | E8 F4: timeout returns fallback |
| E9 | simulated API failure | fallback | fallback | pass | E9 F4: adapter failure returns fallback |
| UI | the UI never changes the deterministic decision | status unchanged | Available remained visible after normal and failing adapter | pass | manual: checked A101 10:30–11:30, explained, toggled failure and explained again |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
 RUN  v3.2.7 /Users/Z1/Desktop/software_engineering/week-11/app

 ✓ src/lib/booking.test.ts (20 tests) 2ms
 ✓ src/explain.test.ts (11 tests) 15ms

 Test Files  2 passed (2)
      Tests  31 passed (31)
   Start at  00:32:58
   Duration  307ms (transform 51ms, setup 0ms, collect 68ms, tests 17ms, environment 0ms, prepare 78ms)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

Codex gpt-6.1-terra subagent was instructed to review read-only, compare app with ../week-10/app, and read README, app/AGENTS.md and the tests including F1–F5 and AC1–AC6. No checkpoint diff existed at review time; it compared the directories. Read-only was an instruction, not a technical restriction, so this does not meet the required locked review mode.

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
Act as a read-only agentic code reviewer. Inspect the proposed diff in context, repository instructions, and tests. Review correctness, security, maintainability, and performance. For each issue, provide severity, affected file, evidence, reproduction or verification method, and a minimal recommendation. Do not edit files. Clearly distinguish confirmed findings from hypotheses.
```

The reviewer's answer, pasted unedited:

```text
Read-only review complete; no files edited. Confirmed findings: (1) Medium correctness, app/src/explain.ts:41–43: every adapter response other than the exact fallback is discarded, including valid `{explanation: "Available from 11:00 to 12:00."}`. Reproduce with that adapter and E1 input; result is fallback, violating the adapter's valid-output contract. Recommend accepting safely verifiable outputs, or explicitly restricting/documenting the adapter contract and adding valid-output coverage. (2) Medium correctness, app/src/explain.ts:27–32: accepts `{start:"12:30",end:"12:00",isAvailable:true,reasonCode:"available"}` and returns an available explanation despite the interval being deterministically invalid. Reproduce with a fake adapter or mockAdapter. Reject interval/reason combinations that can be proved inconsistent, preserving `invalid_time` inputs for E4. (3) Low maintainability, app/src/components/RoomAvailabilityChecker.tsx:138–140 and app/src/lib/decision.ts:24–60: UI computes the rule twice and decision.ts duplicates reason conditions, leaving three paths to drift when rules change. Verify by reading those lines. Return the reason code from the same deterministic decision and derive display text from it; preserve existing test-facing API. Hypothesis: asynchronous adapter work continues after timeout because there is no cancellation; this is not a practical issue with the mock, but a future network adapter should accept an AbortSignal. Scope note: app/src/lib/rooms.ts still contains five rooms and named sample bookings, inherited unchanged from Week 10, although README and AGENTS specify one fictional room.
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | Valid response discarded | correctness | medium | app/src/explain.ts | V1 regression failed before fix | confirmed | reviewer |
| V2 | Invalid interval accepted as available | correctness | medium | app/src/explain.ts | V2 regression failed before fix | confirmed | reviewer |
| V3 | Rule checks duplicated | maintainability | low | app/src/lib/decision.ts | inspected decision and UI code | confirmed | reviewer |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

Codex manually checked the browser status and fallback and ran the V1 and V2 regressions before fixing them; the reviewer did not operate the page. ESLint passes and would not detect these semantic contract errors or duplicated business rules. The student still needs to perform their own inspection.

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V1

**Why it is necessary:** A valid response should not always be discarded.

**What I rejected from the assistant's proposal, and why:** Nothing; accepted a restricted set of verifiable sentences to avoid accepting invented facts.

The diff (`git diff`):

```text
Accept the deterministic fallback and the exact available sentence containing only the requested start and end. See app/src/explain.ts; no separate commit diff exists.
```

### 8.2 The second fix

**Finding:** V2

**Why it is necessary:** A reversed interval cannot truthfully be available.

**What I rejected from the assistant's proposal, and why:** Nothing; the validation preserves invalid_time for reversed intervals.

The diff (`git diff`):

```text
Reject an interval whose ordering disagrees with invalid_time. See app/src/explain.ts; no separate commit diff exists.
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
 RUN  v3.2.7 /Users/Z1/Desktop/software_engineering/week-11/app

 ✓ src/explain.test.ts (13 tests) 14ms
 ✓ src/lib/booking.test.ts (20 tests) 4ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
   Start at  00:34:02
   Duration  426ms (transform 74ms, setup 0ms, collect 109ms, tests 18ms, environment 0ms, prepare 80ms)
```

### 8.4 Ready for demonstration?

**Ready:** no

**What remains unresolved:**

The feature runs locally, but screenshots, the prompt comparison, a technically read-only review and submission workflow remain incomplete. The checkpoint was reconstructed after implementation. The inherited data has five rooms rather than the specified one. Output validation intentionally accepts only a narrow set of safe sentences; it is not a general model-output verifier.

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| B2 | Dependencies were installed locally for testing; they are ignored by Git but must be removed from the export. |
| E1, E2 | The two screenshot files have not been saved. |
| L5 | The exact prescribed implementation prompt was not sent, and the changed-file decisions remain incomplete. |
| L6 | Three fresh prompt comparison chats were not run. |
| L7 | Screenshot descriptions are missing. |
| L9 | Student's own inspection is still needed. |
| L10 | Separate commit diffs were not recorded. |
| L12 | The student must write the required personal reflection. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
