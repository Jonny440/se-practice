# AI Usage Disclosure — Week 11

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex | gpt-6.1-terra | feature and tests | app/src/lib/booking.ts, app/src/explain.ts, app/src/explain.test.ts, app/src/components/RoomAvailabilityChecker.tsx, lab-report.md, AI_USAGE.md |
| Not run | — | three prompts compared | none |
| Codex subagent | gpt-6.1-terra | review, instructed not to edit; no technical read-only restriction | none |
| Codex | gpt-6.1-terra | V1 and V2 fixes and regression tests | app/src/explain.ts, app/src/explain.test.ts |

**Every file the assistant changed in Task 3 was reviewed by me before I accepted it (§4.2):** yes / no
<!-- Name anything you accepted without reading. -->

**No API key, token or provider call is anywhere in `app/src/`:** yes / no

**The review in Task 6 ran in a mode where the assistant could not edit, and `git status` showed no
change afterwards:** yes / no
<!-- If it edited anything, say what and how you undid it. -->

**I labelled every finding in §7.3 after verifying it myself:** yes / no

**I used another assistant as well (to explain an error, to draft text in lab-report.md, …):** yes / no
<!-- If "yes": which one, the exact model, and for which section. -->

**Every terminal output in lab-report.md was pasted from a real run, unedited:** yes / no

**I can explain how explainAvailability handles a timeout and a contradicting answer, without the
assistant:** yes / no

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: <your name>
Date:
