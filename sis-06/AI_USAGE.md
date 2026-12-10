# AI Usage Disclosure — SIS #06

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| Codex desktop | not displayed | Python implementation and common/HTTP tests | code/, tests/cases.json, tests/run_feature_tests.py, tests/test_app.py |
| Codex desktop | not displayed | Same-assistant read-only source review and local runtime probes | None during review; source hashes and Git status unchanged |
| Codex desktop | not displayed | Post-review fixes, Excel formulas/export, screenshots, technical report and declaration | code/app.py, code/output.py, lowcode/, evidence/, report.md, submission.yml, .gitignore |



**Low-code platform built-in AI:** not used. Codex's bundled spreadsheet library created the workbook; Excel Copilot was not invoked. Native Excel executed the displayed formulas.

The code review ran in a mode where the assistant could not modify files, and `git status`
showed no change afterwards**:** yes 

**Student independently investigated and labelled all findings:** yes

**Every finding in report.md §6.2 was labelled after I opened the file or ran the case myself:** yes

**The eight test cases in report.md §5 were written before I built either version:** yes

**No simulated or mocked result is counted as PASS:** yes

**I tested only my own application, on my own machine or my own free account:** yes

**The acceptance criteria, the labels, the verdicts, the threat model, the selection, the decision
and the reflection are my own judgement, written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, payment details, student records or personal data are anywhere in `sis-06/`:** yes

**Anything I accepted from the AI without fully understanding it:**
<!-- Name the file and the part. An honest entry here costs far less than a blank one that turns out to be untrue. -->

Signed: Zhanibek Batyrbekov
Date: 2026-12-07
