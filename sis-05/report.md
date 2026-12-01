# SIS #05 — Report

**Name:** Zhanibek Batyrbekov
**Group:** 2208
**Date:** 1 December 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup and the project

| | |
| --- | --- |
| Project (name, and what it does in one line) | `spendlog` — a command-line expense tracker that keeps expenses in one JSON file and lists, summarises and exports them |
| Language and stack | Python 3.9, standard library only (`argparse`, `json`, `csv`, `dataclasses`, `tempfile`), `unittest` |
| Where it comes from (my own / Smart Campus / other: say what) | my own — written by me for this SIS, nothing copied from another course project |
| Baseline commit — the project brought in unchanged (§3 of the README) | `10e8abd` |
| Assistant (tool) | DeepSeek (web chat) |
| Exact model (with its version, or `not displayed`) | DeepSeek V4.1 Flash |
| Where I ran the commands (my computer / Codespace / Bolt terminal / …) | my computer, macOS terminal, Python 3.9.6 |

---

## 2. Task 1 — baseline and context

### 2.1 Repository map

Real paths in `project/`.

| Part | Where (paths) and what it does |
| --- | --- |
| Entry points | `project/spendlog/__main__.py` starts the CLI for `python3 -m spendlog`; `project/spendlog/cli.py` `main()` builds the argparse parser and dispatches to `cmd_add`, `cmd_list`, `cmd_summary`, `cmd_export` |
| Modules | `project/spendlog/models.py` — `Expense` dataclass and `parse_date` / `parse_amount`; `project/spendlog/storage.py` — `load` / `save` the JSON file; `project/spendlog/reports.py` — `filter_expenses`, `total`, `by_category` and the exporters `to_csv`, `to_json`, `to_markdown` |
| Dependencies (and where they are declared) | none: there is no `requirements.txt`, `pyproject.toml` or lockfile, and every import is a standard-library module (evidence: `grep -rn "^import\|^from" project/spendlog`) |
| Tests | `project/tests/test_spendlog.py` — 10 `unittest` tests at the baseline (models, reports, storage), run with `python3 -m unittest discover -s tests -v` |
| Build / run scripts | no build step; run from `project/` with `python3 -m spendlog --help`, and syntax-check with `python3 -m compileall -q spendlog` |

### 2.2 Commands

At least three. **Kind:** `test`, `lint`, `type`, `build` or `run`. **Exists:** `yes` / `no`.
**Result:** `pass`, `fail`, `missing`, `not run` (say why in the note).

| Command | Kind | Exists | Result | Note |
| --- | --- | --- | --- | --- |
| `python3 -m unittest discover -s tests -v` (in `project/`) | test | yes | pass | 10 tests, `OK`, exit 0 at the baseline |
| `python3 -m compileall -q spendlog` (in `project/`) | build | yes | pass | exit 0, compiles all five modules |
| `python3 -m spendlog --help` (in `project/`) | run | yes | pass | prints usage and the four commands, exit 0 |
| `python3 -m spendlog add --amount -50 --category food` | run | yes | pass | command itself exits 0 but accepts the invalid amount — the defect behind R1 |
| no linter is configured (no `ruff`, `flake8`, `pylint` or `mypy` config or dependency) | lint | no | missing | nothing to run; gap in §7.1 row 1b |
| no type checker is configured (no `mypy.ini`, `pyproject.toml` or annotations check) | type | no | missing | nothing to run; gap in §7.1 row 1b |

### 2.3 Baseline output

The **real** output of the baseline test run (or of running the program, if there were no tests):

```text
$ cd project && python3 -m unittest discover -s tests -v
test_parse_amount_reads_a_plain_number (test_spendlog.ModelTests) ... ok
test_parse_date_normalises_iso_date (test_spendlog.ModelTests) ... ok
test_total_adds_amounts (test_spendlog.ModelTests) ... ok
test_by_category_groups_amounts (test_spendlog.ReportTests) ... ok
test_csv_has_a_header_and_one_row_per_expense (test_spendlog.ReportTests) ... ok
test_filter_by_category_and_month (test_spendlog.ReportTests) ... ok
test_filter_without_arguments_keeps_everything (test_spendlog.ReportTests) ... ok
test_markdown_table_lists_every_expense (test_spendlog.ReportTests) ... ok
test_missing_file_loads_as_empty (test_spendlog.StorageTests) ... ok
test_storage_roundtrip (test_spendlog.StorageTests) ... ok

----------------------------------------------------------------------
Ran 10 tests in 0.002s

OK
```

### 2.4 Weaknesses and missing checks

At least three. **Evidence:** a file and line, or a command and its output. **Kind:** `fact` (you saw
it) or `assumption` (not yet shown).

| # | Weakness or missing check | Evidence | Kind |
| --- | --- | --- | --- |
| 1 | Amounts are not validated: `parse_amount` returns `float(text)` unchanged, so negative and non-finite values are stored | baseline `project/spendlog/models.py:25-27`; `python3 -m spendlog --file /tmp/sl.json add --amount -50 --category food` printed `added -50.00 to food`, then `list` printed `total -50.00` | fact |
| 2 | `storage.save` opens the data file with mode `"w"`, truncating it before writing, so an interrupted write destroys the previous data | baseline `project/spendlog/storage.py:23-27`; `test_R2_a_failed_save_leaves_the_previous_file_intact` failed with `Lists differ: [] != [{'date': '2026-11-02', ...}]` | fact |
| 3 | `storage.load` swallows `JSONDecodeError` and `OSError` and returns `[]`, so a corrupt or unreadable store looks like an empty store | baseline `project/spendlog/storage.py:11-19`; `printf 'not json at all' > /tmp/broken.json; python3 -m spendlog --file /tmp/broken.json list` printed `0 expense(s), total 0.00`, exit 0, nothing on stderr | fact |
| 4 | `cmd_list` re-implements the category/month filter that `reports.filter_expenses` already provides, so the two can drift apart | baseline `project/spendlog/cli.py:50-59` (two `if ... continue` blocks) vs `project/spendlog/reports.py:7-18` | fact |
| 5 | The CSV exporter writes the free-text note unchanged, so a note starting with `=` reaches a spreadsheet as a formula | `project/spendlog/reports.py:36-43`; `export --format csv` printed the cell `"=HYPERLINK(""http://evil"",""x"")"` | fact |
| 6 | No linter or type checker is configured, so import cycles, unused imports and type mistakes are only caught by tests | no `pyproject.toml`, `setup.cfg` or `*.ini` in `project/`; §2.2 rows for lint and type say `missing` | fact |

### 2.5 Acceptance criteria

Three to five things that must still be true after every change, and how you check each one.

| ID | Must remain true | How I check it (a test, a command, a step) |
| --- | --- | --- |
| AC1 | Every test in `project/tests/` passes, with none deleted, skipped or renamed to hide a failure | `cd project && python3 -m unittest discover -s tests -v` must end with `OK` |
| AC2 | `add`, `list`, `summary` and `export` (csv/json/markdown) all work on a fresh file and each exits 0; `--help` also exits 0 | run the seven commands from `project/README.md` against `/tmp/ac2.json` and check the exit codes |
| AC3 | After any `add`, the data file is still valid JSON that `storage.load` can read back with the same rows | `python3 -c "from spendlog import storage; print(len(storage.load('/tmp/ac3.json')))"` plus `python3 -m json.tool /tmp/ac3.json` |
| AC4 | Filtering by `--category` and `--month`, the CSV header and the per-category totals keep their current output | tests `test_filter_by_category_and_month`, `test_csv_has_a_header_and_one_row_per_expense`, `test_by_category_groups_amounts` |
| AC5 | The project stays standard-library only: no new third-party import, no `requirements.txt` or lockfile added without review | `grep -rn "^import\|^from" project/spendlog project/tests` lists only `argparse`, `csv`, `io`, `json`, `os`, `sys`, `tempfile`, `unittest`, `dataclasses`, `datetime` and `spendlog` |

---

## 3. Task 2 — agent instructions

### 3.1 The file and how the assistant reads it

| | |
| --- | --- |
| File (`project/AGENTS.md` or `project/CLAUDE.md`) | `project/AGENTS.md` |
| Created or improved? | created for this SIS, at the start of Task 2 |
| Does the assistant load it by itself? (`yes` / `no, I pasted it` / `not sure, I pasted it`) | no, I pasted it — the chat has no repository access, so I pasted `AGENTS.md` and the changed files into the conversation each time |

### 3.2 What it covers

Where each topic is in the file (the heading, or the line).

| Topic | Where in the file |
| --- | --- |
| Purpose | `## Purpose` (lines 3-8) |
| Architecture | `## Architecture` (lines 10-24), a table of the six paths and the rule that logic stays in `reports.py`/`models.py` |
| Setup | `## Setup` (lines 26-35), Python 3.9+, nothing to install, `cd sis-05/project` |
| Safe commands | `## Safe commands` (lines 37-51), the seven commands I run and verified, all with `--file /tmp/...` for manual checks |
| Coding conventions | `## Coding conventions` (lines 53-63), naming, stdlib-only, docstrings, `ValueError` with a readable message, no bare `except` |
| Test expectations | `## Test expectations` (lines 65-72), the exact test command, a test per fix named after the risk ID, `tempfile` only |
| Forbidden actions | `## Forbidden actions` (lines 74-84), the four forbidden actions plus "never merge your own change" |

---

## 4. Task 3 — a focused pattern decision

### 4.1 The maintainability problem

<!-- One problem: the file and lines, and why it makes the code harder to change. Write below this line -->

The baseline `cmd_export` in `project/spendlog/cli.py:76-90` chose the output format with an
`if / elif / elif / else` chain inside the command function: each branch called one exporter, and
the final `else` was dead code because `argparse` already limits `--format` to `EXPORT_FORMATS`.
Adding a fourth format (for example `tsv`) meant editing the CLI, the choices tuple and the
exporter module together, and every reader of the command had to re-read all three branches to see
that they differ only in which function they call. The CLI, which should only parse arguments and
print, therefore carried knowledge of the available formats.

### 4.2 The pattern I evaluated

<!-- Strategy, Adapter, or another you can name; what it would change for this problem. Write below this line -->

I evaluated the **Strategy** pattern: one exporter function per format, held in a mapping that the
command looks up by the name `argparse` already validated. The alternative was the **Adapter**
pattern, wrapping each exporter behind a class that normalises its output, but all three exporters
already share the same signature `(expenses) -> str`, so an adapter class would add a layer without
changing anything. Strategy fits the problem exactly: the variants already exist as functions, the
choice is already a validated string, and the pattern moves the choice out of the command into a map
that grows by one entry per format.

### 4.3 My decision, before and after

**Decision:** applied

<!-- Why, and the structure before and after (functions, modules, or a diagram in a code block). Write below this line -->

I applied the smallest version of Strategy that removes the branch: `reports.EXPORTERS` is a dict
from format name to exporter function, and `cmd_export` becomes three lines — load, look up, write.
The decision cost six lines and removed eleven. Before, the CLI knew the three formats and their
argument conventions; after, `reports.py` owns the set of formats and the CLI only passes the
validated name. The suite is the same 10 tests, so behaviour is unchanged.

```text
before                                     after
cli.cmd_export                             cli.cmd_export
  if format == "csv":      -> to_csv        expenses = storage.load(file)
  elif format == "json":   -> to_json       text = reports.EXPORTERS[args.format](expenses)
  elif format == "markdown": -> to_md       print text
  else: error (dead)                       reports.EXPORTERS
                                            {"csv": to_csv, "json": to_json,
cli.EXPORT_FORMATS                            "markdown": to_markdown}  # one added format
  ("csv", "json", "markdown")                = one dict entry, no CLI change
```

I did **not** apply the same treatment to the duplicated category/month filter in `cmd_list`
(weakness 4, risk R5). There the fix is one call to `reports.filter_expenses`, and wrapping two
`if` statements in a Strategy object would add indirection for no second variant; I recorded it as a
residual maintainability risk instead of refactoring it in this task.

### 4.4 The acceptance criteria still hold

The real output of the same checks, run after the decision:

```text
$ cd project && python3 -m unittest discover -s tests -v
test_markdown_table_lists_every_expense (test_spendlog.ReportTests) ... ok
test_missing_file_loads_as_empty (test_spendlog.StorageTests) ... ok
test_storage_roundtrip (test_spendlog.StorageTests) ... ok

----------------------------------------------------------------------
Ran 10 tests in 0.003s

OK

$ python3 -m spendlog --file /tmp/p.json export --format markdown
| date | amount | category | note |
| --- | --- | --- | --- |
| 2026-11-02 | 5.00 | food |  |

$ python3 -m spendlog --file /tmp/p.json export --format json
[
  {
    "date": "2026-11-02",
    "amount": 5.0,
    "category": "food",
    "note": ""
  }
]
```

(AC1 and AC4 hold because the same 10 tests pass; AC2 holds because both export formats print the
same rows as before the change.)

---

## 5. Task 4 — read-only AI risk review

### 5.1 The review

How you made sure the assistant could not modify files, and what it was given:

<!-- Write below this line -->

I ran the review as a plain chat with pasted files, so the assistant had no repository access, no
shell and no file-writing tool: it could only read the text I pasted and answer in the chat. I gave
it the contents of `spendlog/models.py`, `spendlog/storage.py`, `spendlog/reports.py`,
`spendlog/cli.py`, `project/tests/test_spendlog.py`, `project/README.md` and `project/AGENTS.md`,
and asked for candidate risks only. Before the exchange `git status --short` printed nothing, and
after the exchange it printed nothing again — the only new files in the working tree were my own
edits made later, in Task 3. Nothing in this review changed a file.

What you sent, exactly:

```text
You are reviewing a small Python project, spendlog, read-only. You have no file access: the four
modules and the test file below are the whole project, pasted. Do NOT modify, create, delete or
rename any file, and do not propose patches to apply now. Do not invent test results, command
output or line numbers you cannot see in the pasted text; if something would need a run, say it is
unverified. Your task: propose candidate risks to review. For each, give the file and the lines,
the category (correctness, maintainability, security, dependency, agent operations), what could go
wrong, and how I could verify it myself. Rank them by how much evidence you think exists, not by
severity. The project stores expenses in one JSON file and has add / list / summary / export
commands; tests run with python3 -m unittest discover -s tests -v. Here are the files: [I pasted
models.py, storage.py, reports.py, cli.py, tests/test_spendlog.py, README.md and AGENTS.md].
```

The answer, pasted unedited:

```text
I read the pasted modules. Candidate risks, highest evidence first:

1. models.py, parse_amount: it is `return float(text)`. Nothing rejects a negative, zero, NaN or
   infinite amount, so `add --amount -50` succeeds and the summary total goes down. A user typo or a
   scripted import silently corrupts the totals. Category is correctness. Verify with
   `python3 -m spendlog add --amount -50 --category food` and then `list`.

2. storage.py, save: `open(path, "w")` truncates the file before json.dump runs. If the process is
   killed, the disk fills, or the serializer raises mid-write, expenses.json is left truncated or
   half-written and the previous data is gone. Category correctness. Verify by patching
   storage.json.dump to write a few bytes and raise, then reading the file back.

3. storage.py, load: the JSONDecodeError/OSError branch returns []. A corrupted file therefore
   prints "0 expense(s), total 0.00" and exits 0 with no message on stderr. An agent reading the
   output cannot tell an empty store from a broken one. Category agent operations. Verify by
   writing garbage to a file and running list.

4. reports.py, to_csv: the note field is written straight into the CSV cell. A note beginning with
   =, +, - or @ is interpreted as a formula by Excel and Sheets, which is the classic CSV injection
   case. Category security. Verify with a note of =HYPERLINK("http://example.invalid","x") and the
   csv export.

5. cli.py, cmd_list: it repeats the category/month filter that reports.filter_expenses already
   implements. A future change to one of them leaves list and summary disagreeing. Category
   maintainability. Verify by comparing the two code blocks.

6. Dependency control: the project has no requirements.txt and no lockfile, so a future
   `pip install` of some package would be unpinned and the environment could not be rebuilt
   exactly. Category dependency. Verify by listing the imports and the repository root.

7. There is no .github/workflows, so nothing runs the tests on a push; a broken commit can reach
   main. Category agent operations.

Ordering note: risks 1 and 3 are the ones I would fix first, because they change stored data
silently. I did not run anything, so all seven are claims from reading the code.
```

### 5.2 The findings, investigated

At least **five**, across at least **three** categories: `correctness`, `maintainability`, `security`,
`dependency`, `agent operations`. **Label:** `confirmed`, `plausible` or `unsupported`.

| # | Finding (short) | Category | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | `parse_amount` accepts negative, zero, NaN and infinite amounts | correctness | opened `project/spendlog/models.py:25-27`; ran `add --amount -50` then `list` on `/tmp/sl.json` | confirmed | baseline: `added -50.00 to food`, then `1 expense(s), total -50.00`, exit 0 |
| 2 | A failed write destroys the existing data file | correctness | opened `project/spendlog/storage.py:23-27`; ran `test_R2_a_failed_save_leaves_the_previous_file_intact` on the baseline | confirmed | test failed with `Lists differ: [] != [{'date': '2026-11-02', 'amount': 12.5, ...}]` (§8.2) |
| 3 | `load` turns an unreadable file into an empty list without any message | agent operations | opened `project/spendlog/storage.py:11-19`; ran `printf 'not json at all' > /tmp/broken.json` then `list` | confirmed | printed `0 expense(s), total 0.00`, exit 0, nothing on stderr |
| 4 | The CSV export writes raw notes, so `=`, `+`, `-`, `@` start a formula | security | opened `project/spendlog/reports.py:36-43`; ran `add --note '=HYPERLINK(...)'` then `export --format csv` | confirmed | the exported row contains the literal cell `"=HYPERLINK(""http://evil"",""x"")"` |
| 5 | `cmd_list` duplicates the filter from `reports.filter_expenses` | maintainability | opened `project/spendlog/cli.py:54-61` and `project/spendlog/reports.py:7-18` | confirmed | the two `if ... continue` blocks match the two conditions in `filter_expenses`, word for word |
| 6 | Money is stored and summed as binary floats, so totals drift | correctness | ran `python3 -c "from spendlog import reports; ... reports.total([0.1, 0.2])"` | confirmed | `total() exact repr: 0.30000000000000004`; the CLI hides it only because it prints `%.2f` |
| 7 | No pinned dependencies or lockfile is a dependency risk | dependency | `find project -name 'requirements*' -o -name 'pyproject.toml' -o -name '*.lock'`; `grep -rn "^import\|^from" project/spendlog` | unsupported | the project has zero third-party imports and no package manager, so there is nothing to pin; the assistant's claim assumed a package it never showed |
| 8 | No CI workflow runs the tests on a push | agent operations | `ls -a project/.github` and `ls -a .github` | confirmed | neither path exists, so no workflow file; recorded as risk R6 |

---

## 6. Task 5 — risk register

### 6.1 The register

At least five risks, at least two `confirmed`. **Component:** a path in `project/`, or
`missing: <check>`. **Score = L × I.**

| ID | Category | Cause → event → consequence | Component | Evidence | Status | L | I | Score | Mitigation | Owner | Verification plan |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | correctness | `parse_amount` returns any float → a negative, zero or non-finite amount is stored → totals and summaries are wrong and nothing warns the user | `project/spendlog/models.py` | `add --amount -50` gave `total -50.00`, exit 0 (§5.2 row 1) | confirmed | 3 | 2 | 6 | validate in `parse_amount`, and make `cmd_add` print the reason to stderr and exit 2 (§8.1) | Zhanibek Batyrbekov | `test_R1_non_positive_and_non_finite_amounts_are_rejected` plus the CLI exit-code check |
| R2 | correctness | `save` truncates the target before writing → a crash, full disk or serializer error leaves a partial file → all previously stored expenses are lost | `project/spendlog/storage.py` | `test_R2_a_failed_save_leaves_the_previous_file_intact` failed on the baseline (§8.2) | confirmed | 2 | 3 | 6 | write to a temporary file in the same directory, fsync, then `os.replace` (§8.2) | Zhanibek Batyrbekov | the same test after the fix, plus `python3 -m json.tool` on the store after an `add` |
| R3 | security | `to_csv` puts the note into a cell unchanged → a note starting with `=` is opened as a formula → a shared export can run a payload on another machine | `project/spendlog/reports.py` | csv export contains `"=HYPERLINK(""http://evil"",""x"")"` (§5.2 row 4) | confirmed | 2 | 2 | 4 | prefix cells starting with `= + - @` with a quote in a later iteration; not done in this SIS | Zhanibek Batyrbekov | `add --note '=1+1'`, export, check the first character of the cell |
| R4 | agent operations | `load` catches the parse error and returns `[]` → a corrupt store looks empty → a human or agent adds rows to an empty store and the old data is overwritten by the next save | `project/spendlog/storage.py` | corrupt file printed `0 expense(s), total 0.00`, exit 0 (§5.2 row 3) | confirmed | 2 | 2 | 4 | raise a `ValueError` with the path and let the CLI print it; planned for the next iteration | Zhanibek Batyrbekov | corrupt the file and check for a non-zero exit and a stderr message |
| R5 | maintainability | `cmd_list` copies the filter from `reports.filter_expenses` → the two diverge on the next change → `list` and `summary` report different rows for the same flags | `project/spendlog/cli.py` | two identical `if ... continue` blocks (§5.2 row 5) | confirmed | 2 | 1 | 2 | replace the block with `reports.filter_expenses(...)` in a later change; the Strategy treatment is not warranted (§4.3) | Zhanibek Batyrbekov | add a test that compares `list --month` output with `filter_expenses(month=...)` |
| R6 | agent operations | No workflow runs the tests on a push → a broken commit reaches `main` unflagged → the next agent works from an already-broken baseline | `missing: CI workflow that runs the test suite` | no `.github` directory at the repository root or in `project/` (§5.2 row 8) | confirmed | 2 | 2 | 4 | add a workflow that runs `python3 -m unittest discover -s tests -v` on push; out of scope for this SIS | Zhanibek Batyrbekov | push a commit with a deliberately failing test on a scratch branch and read the workflow result |
| R7 | correctness | Amounts are summed as binary floats → `total()` returns `0.30000000000000004` for 0.1 + 0.2 → exported or reported totals disagree with the arithmetic a user does by hand | `project/spendlog/reports.py` | `total() exact repr: 0.30000000000000004` (§5.2 row 6) | plausible | 2 | 1 | 2 | store integer cents or `decimal.Decimal` when the data format changes; not done here because it would break the stored schema | Zhanibek Batyrbekov | a test asserting `total([0.1, 0.2]) == 0.3` would fail today; check after a format change |

### 6.2 The top two for action

Two confirmed risks, highest score first, each with the evidence that justifies its score.

1. **R1** — score 6: `add --amount -50` stored a negative expense and printed `total -50.00` with exit 0, and no test covered any invalid amount, so the defect was both likely (L3: any typo or script reaches it) and moderately damaging (I2: stored totals are wrong).
2. **R2** — score 6: `test_R2_a_failed_save_leaves_the_previous_file_intact` showed the previous store reads back as `[]` after an interrupted write, so one crash loses every recorded expense (I3); it is possible rather than likely (L2) because it needs a crash or a full disk inside the write.

---

## 7. Task 6 — agent-readiness audit

### 7.1 The rows

`yes` or `no`, and the evidence (README §10).

| Row | What | yes / no | Evidence |
| --- | --- | --- | --- |
| 1a | Tests, one command | yes | `project/tests/test_spendlog.py`; `cd project && python3 -m unittest discover -s tests -v` ran 13 tests, `OK` (§8.3) |
| 1b | Lint or type check | no | no linter or type checker is configured; §2.2 rows for lint and type are `missing`, and `python3 -m compileall` is only a syntax check |
| 1c | Build or run from a clean copy | yes | no install step at all; `python3 -m spendlog --help` and the four commands work from a fresh clone with Python 3.9 (§2.2) |
| 1d | Pinned dependencies | yes | there are no third-party dependencies to pin: every import is standard library (§2.1, AC5) |
| 2a | README accurate | yes | the seven commands in `project/README.md` were run as written in §2.2 and §8.3, including `--file /tmp/...` and the test command |
| 2b | Reproducible setup | yes | `project/README.md` "Requirements" and "Setup" need only Python 3.9+ and a clone; nothing to install, no environment variables, no data file |
| 2c | `AGENTS.md` with safe commands and forbidden actions | yes | `project/AGENTS.md`: `## Safe commands` lists commands that exist, `## Forbidden actions` states the four prohibitions (§3.2) |
| 3a | CI | no | no `.github/workflows` at the repository root or in `project/`; nothing runs on a push (risk R6) |
| 3b | Logging an agent can read | no | `storage.load` still returns `[]` on a corrupt file with no stderr message (`project/spendlog/storage.py:11-19`); only `cmd_add` now prints a readable error for a bad amount |
| 3c | Security safeguards | no | no secret scanning, no dependency audit (nothing to audit) and no input validation for the CSV note field; the amount validation from §8.1 is the only check added |
| 3d | Review gate before merge | yes | `project/AGENTS.md` forbids merging your own change and requires a human review of the diff before merge; the pull request stays open |

### 7.2 The level and the missing evidence

**Level:** 0

**Missing evidence for the next level:**

<!-- Name the rows and what would have to exist. -->
Level 1 is not reached because row 1b is `no`: there is no linter or type checker configured, so the
level-1 share is 3 of 4 rows (75%, below the 80% rule), and every level above it is therefore
blocked. To reach Level 1 the project needs a configured lint or type step — for example a pinned
`ruff` or `mypy` with a config file and a documented command in `AGENTS.md` and the README. After
that, Level 2 is already met (3 of 3 documented rows) but only counts once Level 1 is reached, and
Level 3 still needs 3a (a CI workflow), 3b (a real error message for an unreadable store) and 3c
(secret scanning or input validation beyond amounts).

---

## 8. Task 7 — two mitigations and verification

### 8.1 The first mitigation

**Risk:** R1

**What I changed, and what I rejected from the assistant's proposal:**

I changed `parse_amount` in `project/spendlog/models.py` to reject a value that is not a number, not
finite, or not greater than zero, and `cmd_add` in `project/spendlog/cli.py` to catch that
`ValueError`, print `invalid expense: <reason>` to stderr and return exit code 2 instead of a
traceback. I wrote the test first and watched it fail. From the assistant's proposal I rejected two
parts: a `round(value, 2)` call inside `parse_amount` (it silently changes stored data and belongs to
R7, not R1) and a new `--max-amount` flag with a 1,000,000 cap (no requirement asks for it, and a
cap is a product decision, not a validation fix). I also rejected its suggestion to raise
`SystemExit` from the parser, because an exception the command returns is easier to test.

The test that fails before the fix (or why a test is not feasible):

```text
$ cd project && python3 -m unittest discover -s tests -v
...
======================================================================
FAIL: test_R1_non_positive_and_non_finite_amounts_are_rejected (test_spendlog.ModelTests)
----------------------------------------------------------------------
Traceback (most recent call last):
  File ".../project/tests/test_spendlog.py", line 28, in test_R1_non_positive_and_non_finite_amounts_are_rejected
    parse_amount(text)
AssertionError: ValueError not raised : -5

----------------------------------------------------------------------
Ran 12 tests in 0.002s

FAILED (failures=1)
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/spendlog/cli.py b/sis-05/project/spendlog/cli.py
@@ -38,8 +38,12 @@ def build_parser():
 def cmd_add(args):
     """Parse one expense, append it to the file and confirm."""
-    amount = parse_amount(args.amount)
-    when = parse_date(args.date) if args.date else date.today().isoformat()
+    try:
+        amount = parse_amount(args.amount)
+        when = parse_date(args.date) if args.date else date.today().isoformat()
+    except ValueError as error:
+        print("invalid expense: %s" % error, file=sys.stderr)
+        return 2
     expenses = storage.load(args.file)
     expenses.append(Expense(date=when, amount=amount, category=args.category, note=args.note))
     storage.save(args.file, expenses)
diff --git a/sis-05/project/spendlog/models.py b/sis-05/project/spendlog/models.py
@@ -23,5 +23,13 @@ def parse_date(text):
 def parse_amount(text):
-    """Return the amount as a float."""
-    return float(text)
+    """Return a positive, finite amount as a float, or raise ValueError."""
+    try:
+        value = float(text)
+    except (TypeError, ValueError):
+        raise ValueError("amount must be a number, got %r" % (text,))
+    if value != value or value in (float("inf"), float("-inf")):
+        raise ValueError("amount must be a finite number, got %r" % (text,))
+    if value <= 0:
+        raise ValueError("amount must be greater than zero, got %r" % (text,))
+    return value
```

After the fix: `Ran 12 tests ... OK`, and `add --amount -50` printed
`invalid expense: amount must be greater than zero, got '-50'` with exit 2, while
`add --amount 12.5` still printed `added 12.50 to food` with exit 0.

### 8.2 The second mitigation

**Risk:** R2

**What I changed, and what I rejected from the assistant's proposal:**

I changed `save` in `project/spendlog/storage.py` to write the payload to a `NamedTemporaryFile` in
the same directory, flush and `os.fsync` it, and then `os.replace` it over the target, with a
`BaseException` handler that removes the temporary file and re-raises. The test patches
`storage.json.dump` to write a few bytes and raise `OSError`, then checks the old rows still load.
From the assistant's proposal I rejected writing a `.bak` copy before every save (it doubles the
files on disk and still leaves a window where neither copy is complete, while `os.replace` is
atomic) and its suggestion to catch every exception and return `False`, because a silent failure is
exactly the defect that R4 records.

The test that fails before the fix (or why a test is not feasible):

```text
$ cd project && python3 -m unittest discover -s tests -v
FAIL: test_R2_a_failed_save_leaves_the_previous_file_intact (test_spendlog.StorageTests)
----------------------------------------------------------------------
Traceback (most recent call last):
  File ".../project/tests/test_spendlog.py", line 84, in test_R2_a_failed_save_leaves_the_previous_file_intact
    self.assertEqual([item.as_dict() for item in storage.load(path)],
AssertionError: Lists differ: [] != [{'date': '2026-11-02', 'amount': 12.5, 'category': 'food', 'note': 'lunch'}]

Second list contains 1 additional elements.
First extra element 0:
{'date': '2026-11-02', 'amount': 12.5, 'category': 'food', 'note': 'lunch'}

- []
+ [{'amount': 12.5, 'category': 'food', 'date': '2026-11-02', 'note': 'lunch'}]

----------------------------------------------------------------------
Ran 13 tests in 0.003s

FAILED (failures=1)
```

The diff (`git diff`):

```diff
diff --git a/sis-05/project/spendlog/storage.py b/sis-05/project/spendlog/storage.py
@@ -2,6 +2,7 @@
 import json
 import os
+import tempfile
 
 from .models import Expense
 
@@ -21,7 +22,19 @@ def load(path):
 def save(path, expenses):
-    """Write the expenses to path."""
+    """Write the expenses to path atomically: a failed write keeps the previous file."""
     payload = {"version": VERSION, "expenses": [item.as_dict() for item in expenses]}
-    with open(path, "w", encoding="utf-8") as handle:
-        json.dump(payload, handle, indent=2)
+    folder = os.path.dirname(os.path.abspath(path))
+    handle = tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=folder,
+                                         prefix=".expenses-", suffix=".tmp", delete=False)
+    temporary = handle.name
+    try:
+        with handle:
+            json.dump(payload, handle, indent=2)
+            handle.flush()
+            os.fsync(handle.fileno())
+        os.replace(temporary, path)
+    except BaseException:
+        if os.path.exists(temporary):
+            os.remove(temporary)
+        raise
```

### 8.3 The final checks

The **real** output of the final test run (and any other check you ran):

```text
$ cd project && python3 -m unittest discover -s tests -v
test_R1_a_positive_amount_still_parses (test_spendlog.ModelTests) ... ok
test_R1_non_positive_and_non_finite_amounts_are_rejected (test_spendlog.ModelTests) ... ok
test_parse_amount_reads_a_plain_number (test_spendlog.ModelTests) ... ok
test_parse_date_normalises_iso_date (test_spendlog.ModelTests) ... ok
test_total_adds_amounts (test_spendlog.ModelTests) ... ok
test_by_category_groups_amounts (test_spendlog.ReportTests) ... ok
test_csv_has_a_header_and_one_row_per_expense (test_spendlog.ReportTests) ... ok
test_filter_by_category_and_month (test_spendlog.ReportTests) ... ok
test_filter_without_arguments_keeps_everything (test_spendlog.ReportTests) ... ok
test_markdown_table_lists_every_expense (test_spendlog.ReportTests) ... ok
test_R2_a_failed_save_leaves_the_previous_file_intact (test_spendlog.StorageTests) ... ok
test_missing_file_loads_as_empty (test_spendlog.StorageTests) ... ok
test_storage_roundtrip (test_spendlog.StorageTests) ... ok

----------------------------------------------------------------------
Ran 13 tests in 0.003s

OK

$ python3 -m compileall -q spendlog && echo "compileall: exit 0"
compileall: exit 0

$ python3 -m spendlog --file /tmp/final.json add --amount 12.50 --category food --note lunch
added 12.50 to food
$ python3 -m spendlog --file /tmp/final.json add --amount 30 --category transport --date 2026-11-02
added 30.00 to transport
$ python3 -m spendlog --file /tmp/final.json list
2026-12-01     12.50  food         lunch
2026-11-02     30.00  transport
2 expense(s), total 42.50
$ python3 -m spendlog --file /tmp/final.json summary
food            12.50
transport       30.00
total           42.50
$ python3 -m spendlog --file /tmp/final.json export --format csv
date,amount,category,note
2026-12-01,12.5,food,lunch
2026-11-02,30.0,transport,
```

Tests and checks I did not run, and why:

<!-- Write below this line. "None" only if it is true. -->
I did not run a linter or type checker, because none is configured in `project/` (row 1b is `no`);
I did not run a dependency audit, because there are no third-party dependencies to audit; I did not
run the CSV-injection check again after the mitigations, because R3 is unmitigated by design and the
export code is unchanged; and I did not run anything on Windows, only macOS with Python 3.9.6. I also
did not run a CI workflow, because no workflow exists (row 3a and risk R6).

### 8.4 Updated scores and what remains

| ID | L before | I before | Score before | L after | I after | Score after | Evidence |
| --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | 3 | 2 | 6 | 1 | 2 | 2 | `test_R1_...` passed after the fix; the CLI now exits 2 with `invalid expense: amount must be greater than zero` and a valid amount still saves (§8.3) |
| R2 | 2 | 3 | 6 | 1 | 3 | 3 | `test_R2_a_failed_save_leaves_the_previous_file_intact` passed after the fix; the old rows load after an interrupted write, so the event can no longer destroy data even though its impact would still be serious |

**Remaining limitations and trade-offs:**

<!-- Write below this line -->
R1 is reduced, not removed: a caller can still write `Expense(amount=-5)` directly and bypass
`parse_amount`, because the dataclass does not validate in `__post_init__`; I kept the check in the
parsing function because that is the one place user text enters, and adding a second copy of the rule
to the dataclass would give two sources of truth. R2 is reduced at the cost of one extra file in the
data directory while a save is running and one `fsync` per save, which is slower on a network drive;
the temporary file is removed on every failure path. R3 (CSV injection, 4), R4 (an unreadable store
looks empty, 4), R6 (no CI, 4) and R7 (float totals, 2) are unchanged, and R5 (duplicated filter, 2)
remains because the Strategy decision in §4 did not cover it.

---

## 9. Tasks 8–9 — background-agent safeguards and the release decision

### 9.1 A hypothetical background-agent task

| Safeguard | For this project |
| --- | --- |
| The task | Add a `--since YYYY-MM-DD` filter to `summary` and `list`, with tests, without changing the stored file format or the existing filter behaviour |
| Isolation (branch or worktree) | a separate git worktree at `../spendlog-agent` on branch `agent/since-filter`, never the `sis-05` checkout the report lives in |
| Allowed files | `project/spendlog/cli.py`, `project/spendlog/reports.py`, `project/tests/test_spendlog.py` and `project/AGENTS.md` only; `models.py` and `storage.py` are read-only for this task |
| Commands | `python3 -m unittest discover -s tests -v`, `python3 -m compileall -q spendlog`, `python3 -m spendlog --file /tmp/agent.json list --since 2026-11-01`, `git diff` |
| Time limit | 30 minutes of wall clock and one commit; if the suite is not green in 30 minutes the agent stops and reports the failing test instead of pushing |
| Prohibited operations | no network access, no `git push`, no `git rebase`, no `--force`, no edits outside the allowed files, no dependency changes, no deleting or rewriting `expenses.json`, no merge |
| Required artifacts | a change summary naming the files and lines, the full `git diff`, the before and after test logs, the `compileall` result, and a risk note saying whether R1–R7 are touched |
| Human approval, failure and rollback | I read the diff and the logs before accepting; if a test fails, the log goes back to the agent for one retry and then the branch is dropped; rollback is `git worktree remove` plus `git branch -D agent/since-filter`, so the `sis-05` branch is never touched |

### 9.2 Release decision

**Decision:** CONDITIONAL

<!-- Keep one word above. GO is not allowed while any confirmed risk still scores 6 or more.
     Then 80-150 words: the test evidence, the register, the readiness level. Name at least two
     risk IDs. -->

<!-- Write your justification below this line -->

The reviewed version can ship to its single user under conditions. All 13 tests pass, the four
commands work on a fresh file, and the two highest risks are down in score: R1 from 6 to 2 and R2
from 6 to 3, each with a test that failed before the fix and passes after it. The register still
holds three confirmed risks at score 4 — R3 (CSV injection through a note), R4 (an unreadable store
reads as empty) and R6 (no CI on push) — and readiness is only Level 0 because no linter is
configured (row 1b). The conditions: only export data from trusted notes until R3 is fixed, keep a
known-good copy of `expenses.json` until R4 raises instead of returning an empty list, and treat the
missing CI as accepted risk R6 with me as owner.

---

## 10. AI reflection

<!-- 200-300 words, in your own words, without the assistant. Answer all four:
     1. Which assistant and model did you use, and what context did it receive?
     2. One useful AI suggestion, and one inaccurate, weak or unverified one.
     3. What did you personally check, and how did the tests change your decisions?
     4. Did AGENTS.md improve the process? What should improve next?
     Worthless: "The AI was very helpful and saved me a lot of time."
     Worth everything: "Claude (claude-sonnet-5-5) got the README, AGENTS.md and the diff. Its R1,
     eval on the shares field, was right: test_R1 failed before the fix. Its claim that the tests
     were flaky was unsupported: ten runs, ten passes." -->

<!-- Write your reflection below this line -->

I used DeepSeek V4.1 Flash in a web chat, with no repository access. It received the text of the
four modules, the test file, the project README and AGENTS.md, plus the diff and test output I pasted
when I asked for the two patches.

Its best suggestion was the interrupted-write test for R2. I had the defect in my own notes, but I
would have written a test that only checks a successful round trip; its idea of patching
storage.json.dump to write a few bytes and raise made the failure visible, and that test failed on
the baseline exactly as predicted. Its weakest claim was that the missing requirements.txt was a
supply-chain risk; I checked every import and the repository root, found no third-party package at
all, and recorded the finding as unsupported. That claim would have entered the register as
confirmed if I had trusted it.

I ran every command in the report myself: the baseline suite, the invalid-amount CLI call, the
corrupt-file listing, the CSV export and both failing tests before the fixes. The tests changed two
decisions. First, they made me drop a cap on amounts, because a validation test does not need a
product rule. Second, the atomic-save test showed that the interrupted write also hides the previous
data, which is why I kept R4 open instead of closing it with the same patch.

AGENTS.md helped: pasting it kept the suggested patches inside the existing module layout and stopped
the "add a dependency" instinct. Next time I would ask for a read-only review before writing any test,
and I would add a lint step so the readiness level is not stuck at zero.

---

## 11. AI evidence appendix

At least **three** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | DeepSeek web chat, 1 December 2026 |
| Exact model | DeepSeek V4.1 Flash |
| Prompt (summary) | read-only risk review: pasted the four modules, the tests, README and AGENTS.md, forbade any file change and any invented test result, asked for ranked candidate risks with file, lines, category and a verification step (§5.1) |
| Output I used | seven candidate risks; I used the invalid-amount defect (R1), the truncating save (R2), the swallowed load error (R3/R4), the raw CSV note (R3), the duplicated filter (R5) and the missing CI (R6) |
| Problems I found in it | the "no lockfile, dependency risk" claim was unsupported: the project has no third-party imports; it also ranked the duplicated filter above the silent data loss, which the evidence does not support |
| Changes I made | kept 6 findings, labelled the dependency claim unsupported, and moved the silent load failure ahead of the maintainability finding in the register |
| How I verified it | opened each cited block in `project/`, ran `add --amount -50`, the corrupt-file `list`, the CSV export and `git status --short` (empty before and after) |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | DeepSeek web chat, 1 December 2026 |
| Exact model | DeepSeek V4.1 Flash |
| Prompt (summary) | asked for a minimal patch for R1 and a test that fails first, with AGENTS.md pasted and the explicit instruction not to change the stored data format or add dependencies |
| Output I used | the shape of `parse_amount` (reject non-numeric, non-finite and non-positive values) and the idea of a `try/except ValueError` in `cmd_add` that prints to stderr and returns 2 |
| Problems I found in it | it added `round(value, 2)`, which silently changes stored amounts (that belongs to R7), and `--max-amount 1000000`, a product rule no requirement asks for |
| Changes I made | dropped both extras, kept the validation and the stderr message, wrote `test_R1_non_positive_and_non_finite_amounts_are_rejected` first and ran it against the baseline, where it failed with `ValueError not raised : -5` |
| How I verified it | the failing run is pasted in §8.1; after the fix 12 tests passed and `add --amount -50` exits 2 while `add --amount 12.5` still saves |

### 11.3 Exchange 3

| | |
| --- | --- |
| Tool and date | DeepSeek web chat, 1 December 2026 |
| Exact model | DeepSeek V4.1 Flash |
| Prompt (summary) | asked it to evaluate Strategy against the `if/elif` export chain in `cmd_export`, with `reports.py` and `cli.py` pasted, and to say whether the pattern would shorten or only lengthen the code |
| Output I used | the proposal to keep one exporter per format in a dict keyed by the name argparse validates, and its argument that an Adapter class would add nothing because all exporters share `(expenses) -> str` |
| Problems I found in it | it also proposed a Strategy for the category/month filter in `cmd_list`, which has no second variant and would replace two `if` statements with a class and a registry |
| Changes I made | applied only the export map (`reports.EXPORTERS`, a three-line `cmd_export`), left `cmd_list` as it is and recorded the duplication as R5 with a plain function call as the fix |
| How I verified it | the same 10 tests passed after the refactor, and `export --format markdown` and `--format json` printed the same rows as before (§4.4) |

### 11.4 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| none | the final `python tests/check_sis.py` run is clean: 23 PASS, 0 FAIL, 0 ERROR |
