# AI Usage Disclosure — SIS #06

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop | not displayed | Python implementation and common/HTTP tests | code/, tests/cases.json, tests/run_feature_tests.py, tests/test_app.py |
| Codex desktop | not displayed | Same-assistant read-only source review and local runtime probes | None during review; source hashes and Git status unchanged |
| Codex desktop | not displayed | Post-review fixes, Excel formulas/export, screenshots, technical report and declaration | code/app.py, code/output.py, lowcode/, evidence/, report.md, submission.yml, .gitignore |

The initial setup named `ChatGPT-6.1 Sol`. An exact model/version is not exposed to this session, so actual work is recorded as `not displayed`.

**Low-code platform built-in AI:** not used. Codex's bundled spreadsheet library created the workbook; Excel Copilot was not invoked. Native Excel executed the displayed formulas.

**Review ran in a mode unable to modify files:** no. Tools retained write capability, but no files changed during review. Source hashes and Git status were unchanged. It was the same assistant, not another reviewer agent. A separate student-written review prompt remains outstanding.

**Student independently investigated and labelled all findings:** no. Codex investigated them. Student labels are blank.

**Common cases written before implementation:** yes. Codex committed test definitions at fd75cab and the report table at 7d2c5f5, before implementation a82b798.

**Simulated outcomes counted as PASS:** no. Observations came from Python execution and native Excel. Formula-engine results are separately labelled. PASS comparisons in the report are mechanical assistant comparisons awaiting student verdicts.

**Only the user's own local application/workbook tested:** yes. No university, platform or other person's service was scanned.

**Acceptance criteria, labels, verdicts, threat model, selection, decision and reflection independently written by the student:** no. These have not been supplied. Reserved writing remains blank. The student approved the proposed feature rules in chat with "I like yours".

**Literal run-output blocks copied from real execution:** yes. Table observations are labelled summaries rather than terminal transcripts. No output or review exchange was invented.

**Application data fictional, with no credentials:** yes. Required identity metadata supplied by the student remains in report/submission. No customer records, payments, credentials or real inventory were added. This does not mean the folder has literally no identity metadata.

**Incomplete:** free Excel plan verification, student-only writing, precise phase timings, student-authored review prompt and final submission steps. No subscription was purchased, cloud workbook uploaded or account settings changed.

**Student understanding/signature:** pending personal inspection. Codex cannot attest to the student's understanding or sign for them.

Date of assistant work: 2026-12-07.
