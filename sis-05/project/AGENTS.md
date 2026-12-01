# AGENTS.md — spendlog

## Purpose

`spendlog` is a small command-line expense tracker. It stores every expense in one JSON file and
offers `add`, `list`, `summary` and `export` (csv, json, markdown). It is course work: a few hundred
lines of Python with no third-party dependencies, meant to stay readable and easy to change.

## Architecture

| Path | Responsibility |
| --- | --- |
| `spendlog/models.py` | `Expense` dataclass plus `parse_date` and `parse_amount`; all parsing of user text lives here |
| `spendlog/storage.py` | `load(path)` and `save(path, expenses)`; the only module that touches the JSON file |
| `spendlog/reports.py` | pure functions: `filter_expenses`, `total`, `by_category`, and the exporters `to_csv`, `to_json`, `to_markdown` |
| `spendlog/cli.py` | argparse definitions and one `cmd_*` function per command; no business logic of its own |
| `spendlog/__main__.py` | `python3 -m spendlog` entry point |
| `tests/test_spendlog.py` | unit tests for models, reports and storage |

Rules of the layout: business logic stays in `models.py`/`reports.py`, file access only in
`storage.py`, and `cli.py` only parses arguments and prints. Do not import `argparse` outside `cli.py`.

## Setup

Python 3.9 or newer, standard library only. There is nothing to install:

```bash
cd sis-05/project
python3 --version
python3 -m spendlog --help
```

## Safe commands

Run these from `sis-05/project/`. Every command below exists and is expected to succeed.

```bash
python3 -m unittest discover -s tests -v          # the test suite (the main gate)
python3 -m compileall -q spendlog                  # syntax check of every module
python3 -m spendlog --help                         # the CLI starts and prints usage
python3 -m spendlog --file /tmp/demo.json add --amount 12.50 --category food --note lunch
python3 -m spendlog --file /tmp/demo.json list
python3 -m spendlog --file /tmp/demo.json summary
python3 -m spendlog --file /tmp/demo.json export --format markdown
```

Use `--file` with a path under `/tmp` for manual checks so the working copy keeps no data file.

## Coding conventions

- Python 3.9, four-space indentation, `snake_case` functions and `CapWords` classes, max 100 columns.
- Standard library only; do not add a package to solve something the standard library does.
- Public functions get a one-line docstring; keep functions under ~30 lines and side-effect free
  where possible.
- Raise `ValueError` with a message a user can read instead of returning `None` on bad input.
- Money is handled as a decimal number of currency units; never invent a new rounding rule silently.
- No bare `except:` and no `except Exception: pass`; a failure must print something to stderr.

## Test expectations

- `python3 -m unittest discover -s tests -v` must pass, with no test removed or skipped, before a
  change is called done.
- Every new behaviour gets a test; every fixed defect gets a test named after the risk ID
  (`test_R1_...`) that failed before the fix.
- Tests use `tempfile` for the JSON file and must leave no file behind in the repository.
- A change that lowers coverage of `reports.py` or `storage.py` needs a reason in the summary.

## Forbidden actions

- Never commit secrets, credentials, tokens, API keys or passwords, and never commit a `.env` file.
- Never deploy to production or publish a release from an agent session; a deploy needs a human.
- Never run destructive commands: no `rm -rf`, no `git reset --hard`, no `git push --force`, no
  `git clean -xfd`, no dropping or deleting a data file that a user pointed at.
- Never change dependencies, add packages or upgrade the Python version without a human review of
  the diff; this project intentionally has none.
- Never merge your own change: a human must review the diff and approve it before merge, and the
  pull request stays open until that approval.
