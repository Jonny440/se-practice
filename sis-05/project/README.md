# spendlog

A tiny command-line expense tracker written in Python with the standard library only.
It keeps every expense in one JSON file and can list, summarise and export them.

## Requirements

- Python 3.9 or newer (no packages to install, no virtual environment needed)

## Setup

```bash
git clone <this repository>
cd sis-05/project
python3 --version          # 3.9 or newer
```

There is nothing to install: the package imports only the standard library.

## Run

All commands take `--file` (default `expenses.json`) before the command name.

```bash
python3 -m spendlog --help
python3 -m spendlog add --amount 12.50 --category food --note "lunch"
python3 -m spendlog add --amount 30 --category transport --date 2026-11-02
python3 -m spendlog list
python3 -m spendlog list --category food --month 2026-11
python3 -m spendlog summary --month 2026-11
python3 -m spendlog export --format csv
python3 -m spendlog export --format json
python3 -m spendlog export --format markdown
```

`--file` is read before the command, for example:

```bash
python3 -m spendlog --file /tmp/demo.json add --amount 5 --category food
```

## Tests

From `project/`:

```bash
python3 -m unittest discover -s tests -v
```

## Layout

| Path | What it does |
| --- | --- |
| `spendlog/models.py` | `Expense` record, `parse_date`, `parse_amount` |
| `spendlog/storage.py` | `load` and `save` the JSON file |
| `spendlog/reports.py` | filters, totals, CSV / JSON / Markdown export |
| `spendlog/cli.py` | argparse commands `add`, `list`, `summary`, `export` |
| `spendlog/__main__.py` | `python3 -m spendlog` entry point |
| `tests/test_spendlog.py` | unit tests for the modules above |

## Data format

```json
{
  "version": 1,
  "expenses": [
    {"date": "2026-11-02", "amount": 12.5, "category": "food", "note": "lunch"}
  ]
}
```

## Licence

Course work, not for redistribution.
