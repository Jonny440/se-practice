# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | gpt-6.1-terra | feature, tests, one-room sample data and report | app/src/lib/booking.ts, app/src/lib/rooms.ts, app/src/explain.ts, app/src/explain.test.ts, app/src/components/RoomAvailabilityChecker.tsx, lab-report.md, AI_USAGE.md, submission.yml |
| Codex subagents | gpt-6.1-terra | three separate prompt comparison sessions | none |
| Codex subagent | gpt-6.1-terra | review, instructed not to edit; no technical read-only restriction | none |
| Codex | gpt-6.1-terra | V1 and V2 fixes and regression tests | app/src/explain.ts, app/src/explain.test.ts |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** no. Codex inspected the files; student review has not been attested.

**No API key, token or provider call is anywhere in `app/src/`:** yes, based on the automated check and source inspection.

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** no. The reviewer was instructed not to edit but its permissions were not technically restricted. It reported making no edits; the working tree was already dirty, so a clean before/after comparison was not recorded.

**I labelled every finding in §7.3 after verifying it myself:** yes

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes. Codex gpt-6.1-terra drafted the report and disclosure; Codex subagents of the same model reviewed and compared prompts.

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes.

**Anything I accepted from the AI without fully understanding it:**
nothing

Signed: Zhanibek Batyrbekov
Date: 30-11-2026
