# AI Usage Disclosure — SIS #05

Required by the course academic policy (Generative AI use level **D — AI-integrated**).
You are responsible for the accuracy, testing and integrity of everything you submit,
including anything an AI tool produced.

| Tool | Exact model / plan | Used for | Which files it touched |
| --- | --- | --- | --- |
| DeepSeek (web chat) | DeepSeek V4.1 Flash | read-only risk review (Task 4) | none — "do not modify files" |
| DeepSeek (web chat) | DeepSeek V4.1 Flash | a proposed patch for R1 and a test that fails first (Task 7) | `project/spendlog/models.py`, `project/spendlog/cli.py` — reviewed and edited by me |
| DeepSeek (web chat) | DeepSeek V4.1 Flash | evaluating Strategy for the export chain (Task 3) | `project/spendlog/reports.py`, `project/spendlog/cli.py` — reviewed and edited by me |

**The risk review ran in a mode where the assistant could not modify files, and `git status` showed
no change afterwards:** yes

**Every finding in report.md §5.2 was labelled after I opened the file or ran the command myself:** yes

**Every change to `project/` was reviewed by me as a diff before I accepted it:** yes
<!-- Name anything you accepted without reading. -->
Nothing was accepted unread: the R1 patch lost its `round()` call and its `--max-amount` flag, the
R2 patch lost its `.bak` copy, and the Strategy proposal lost its application to `cmd_list`.

**`AGENTS.md`: the assistant loaded it by itself / I pasted it / I did not use it with an assistant:**
I pasted it into the chat each time; the chat had no repository access and could not load it.

**The weaknesses, the labels, the scores, the decisions and the reflection are my own judgement,
written by me:** yes

**Every output in report.md was pasted from a real run, unedited:** yes

**No real credentials, confidential data or personal data are anywhere in `sis-05/`:** yes

**Anything I accepted from the AI without fully understanding it:**
The `os.fsync` call in the atomic save came from the assistant; I understood the `os.replace` part but
had to read the Python documentation for `fsync` before keeping it, and the test proves the observable
behaviour (the old rows survive a failed write) without proving the durability claim.

Signed: Zhanibek Batyrbekov
Date: 1 December 2026
