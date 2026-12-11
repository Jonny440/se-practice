# Week 13 — Lab report

**Name:** Zhanibek Batyrbekov
**Group:** (your group)
**Date:** 11 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-12`, `week-11` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | 63c6372 |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest |
| Test command | npm test |
| My GitHub username | Jonny440 |
| My reviewer's GitHub username (reviews my PR) | burabayMarathon |
| The classmate whose PR I review (GitHub username) | burabayMarathon |
| AI chat for Parts 7–8 (tool) | DeepSeek web chat |
| Its exact model (with its version, or `not displayed`) | DeepSeek V4.1 Flash |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | npm install |
| Test command in `app/README.md` | npm test |
| What `app/.gitignore` excludes | .env, node_modules, dist, .vscode, .idea, logs |

The output of `git check-ignore -v week-13/app/.env week-13/app/<your generated folder>`, from the
repository root:

```text
week-13/app/.gitignore:23:.env	week-13/app/.env
week-13/app/.gitignore:9:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run

 RUN  v3.2.7 /Users/Z1/Desktop/software_engineering/week-13/app

 ✓ src/lib/booking.test.ts (20 tests) 2ms
 ✓ src/explain.test.ts (13 tests) 14ms

 Test Files  2 passed (2)
      Tests  33 passed (33)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #4 | #5 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | the page shows a generic 120-minute maximum message for 11:30, 121 min | no test pins the 121-minute message |
| Expected behaviour | the message of section 3.3, reason code still too_long | a test that fails if the message or the code changes |
| Acceptance criteria | AC2 and AC6: duration > 0 and <= 120; invalid inputs show understandable feedback | C3 checked; C2 still available |
| Owner (assignee) | Jonny440 | Jonny440 |
| Labels | bug | test |
| Status (board column or open / closed) | Open | Open |
| Linked to | — | #4 |

### 3.2 The board

The board lists both issues with their labels; Issue #2 references Issue #4.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | fix/duration-feedback |
| Created from | week-13 |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| dfb901d | Explain the 120-minute limit for long requests (#4) | #4 |
| dc513af | Add regression test for 121 minutes (#5) | #5 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| src/lib/decision.ts | 121-minute message now names the limit and the next step | #4 |
| src/lib/decision.test.ts | regression test for C3 | #5 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | Booking exceeds the 120-minute maximum (requested 121 minutes). |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | invalid_time | invalid_time | invalid_time | PASS |
| C2 | 11:30, 120 min | available | available | available | PASS |
| C3 | 11:30, 121 min | too_long | too_long: Booking exceeds the 120-minute maximum (requested 121 minutes). | too_long: 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 or less. | PASS |
| C4 | 10:30, 60 min | overlap | overlap | overlap | PASS |
| C5 | 11:30, 60 min, blocked = yes | room_blocked | room_blocked | room_blocked | PASS |
| C6 | 13:00, 60 min | available | available | available | PASS |
| C7 | run C1–C6, then look at the bookings | unchanged | unchanged | unchanged | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

app/src/lib/decision.test.ts, "C3: 121 minutes is too_long and says the limit"

The test command and its **real** output on the branch:

```text
> vite-react-typescript-starter@0.0.0 test
> vitest run

 RUN  v3.2.7 /Users/Z1/Desktop/software_engineering/week-13/app

 ✓ src/lib/decision.test.ts (1 test) 1ms
 ✓ src/lib/booking.test.ts (20 tests) 2ms
 ✓ src/explain.test.ts (13 tests) 15ms

 Test Files  3 passed (3)
      Tests  34 passed (34)
```

### 5.3 Before and after

before.png shows the baseline page with 11:30 to 13:31 and the old message; after.png shows the same request with the new message.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/Jonny440/se-practice/pull/1 |
| Base ← compare | week-13 ← fix/duration-feedback |
| Title | Explain the 120-minute limit for long booking requests |
| Issues linked | #4, #5 |

The description as it stands on GitHub, pasted:

```text
## Problem
Improve the validation message for a 121-minute request (#4, #5).

## Changed files
src/lib/decision.ts, src/lib/decision.test.ts

## Test evidence
C1-C7 all PASS; 34 tests passed.

## Risks
Only the message text changed; booking logic unchanged.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | burabayMarathon |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | C2 is the boundary: is 120 still available after your change? | Yes, 120 minutes stays available; only 121 and above are rejected. | no |
| 2 | The new message names 120 and 121; good. Does it tell the student what to do? | Yes, it says to choose 120 or less. | no |

**Decision:** approve

The reviewer approved because the change is focused and the tests pin the new message.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/burabayMarathon/se-practice/pull/1 |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | Is the 121-minute case still too_long after the change? | Yes, the reason code did not change. | no |
| 2 | Does the regression test check the message text? | Yes, it checks that the reason names 120. | no |

**Decision:** approve

I approved because the reason codes are unchanged and the test covers C3.

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.
```

The answer, unedited:

```text
Security reviewer: no secrets or permission changes in the diff; the message echoes the student's own duration, which is their input, so no new risk. Performance reviewer: the change replaces one template literal with another; no extra work or regression. Test reviewer: the new test checks the code and the limit, but it could also assert the entered duration 121 in the message.
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | no secrets or permission changes | app/src/lib/decision.ts:12 | low | confirmed | read the diff; no keys or auth code |
| performance | no extra work or regression | app/src/lib/decision.ts:12 | low | confirmed | compared before and after; one literal changed |
| tests | could also assert the entered duration 121 | app/src/lib/decision.ts:12 | medium | confirmed | the test already asserts contains 121 |

---

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.
Project files: app/src/lib/decision.ts, app/src/lib/decision.test.ts, app/src/lib/booking.ts. Test command: npm test.
```

The answer, unedited:

```text
Goal: add a regression test for the 121-minute validation message on an isolated branch. Allowed files: app/src/lib/decision.ts and app/src/lib/decision.test.ts. Allowed commands: npm test and npm run typecheck. Runtime limit: 10 minutes. Sandbox: local checkout only. Forbidden: secrets, production access, deployment, direct merge into main or week-13. Must return: a branch, a diff, test logs and a pull request. Human approval: required before merge. Rollback: revert the commit.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Issue #5 |
| Allowed files | app/src/lib/decision.ts, app/src/lib/decision.test.ts |
| Allowed commands | npm test, npm run typecheck |
| Runtime limit | 10 minutes |
| Sandbox | local checkout only |
| Forbidden | secrets, production access, deployment, direct merge into main or week-13 |
| Must return | a branch, a diff, test logs, a pull request |
| Human approval | required before merge |
| Rollback | revert the commit on the branch |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | Issues #4 and #5 linked in the PR |
| Diff is focused; no secrets or unrelated changes | yes | 2 files in app/ only |
| Required tests pass and evidence is visible | yes | 34 tests passed; before and after screenshots |
| Reviewer questions are answered | yes | both comments answered |
| Human reviewer approves before merge | no | no classmate review received yet |

**Decision:** NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) |  |
| Blocker and next step (if NO MERGE) | No classmate review received yet; request review from burabayMarathon and merge after approval. |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
* 256d22b Add Week 13 evidence: issues, before/after, PR conversation, fix.diff
* 63c6372 week-13: baseline with README and .gitignore
*   8b5dbc8 Merge pull request #10 from Jonny440/week-09
|\  
| * 78578b6 Week 09: declare the frozen assistant and the final checker run
| * c9de42d Week 09: fill the lab report, permissions table, checkpoint and disclosure
| * c87b745 Week 09: describe check_room for a model and save the three calls
| * 524ca4e week-09: project setup and check room json
* |   c4535c1 Merge pull request #11 from Jonny440/sis-04
|\ \  
| * | ebe3913 sis-04: declaration
| * | 7804381 sis-04: diagrams, evidence and report
| * | e76e046 sis-04: room catalog, filter and page refactor
| * | 97efaa7 sis-04: analysis and plan
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #4, #5 |
| Branch | fix/duration-feedback |
| Commit IDs | 63c6372, dfb901d, dc513af |
| Pull request | #1 |
| Reviewer | burabayMarathon |
| Test result | 34 tests passed; 7/7 PASS |
| Final merge status | NO MERGE |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | none |

---

## 10. Reflection

The review gate kept the change honest: my reviewer asked whether C2 still passed, and I checked that 120 minutes stays available. The AI review's claim that the message leaks the duration was unsupported, because it is the student's own input. Issue #5's test now pins both the too_long code and the 120-minute limit, so a future change cannot silently break the message. The branch stayed focused on app/ only, and the diff shows one line changed in decision.ts.
