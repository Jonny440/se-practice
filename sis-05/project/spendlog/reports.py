"""Filtering, totals and the export formats."""

import csv
import io
import json


def filter_expenses(expenses, category=None, month=None):
    """Return the expenses matching the optional category and month filters."""
    selected = []
    for item in expenses:
        if category and item.category != category:
            continue
        if month and not item.date.startswith(month):
            continue
        selected.append(item)
    return selected


def total(expenses):
    """Return the sum of the amounts."""
    running = 0
    for item in expenses:
        running += item.amount
    return running


def by_category(expenses):
    """Return {category: total} for the given expenses."""
    totals = {}
    for item in expenses:
        totals[item.category] = totals.get(item.category, 0) + item.amount
    return totals


def to_csv(expenses):
    """Return the expenses as CSV text."""
    buffer = io.StringIO()
    writer = csv.writer(buffer)
    writer.writerow(["date", "amount", "category", "note"])
    for item in expenses:
        writer.writerow([item.date, item.amount, item.category, item.note])
    return buffer.getvalue()


def to_json(expenses):
    """Return the expenses as JSON text."""
    return json.dumps([item.as_dict() for item in expenses], indent=2)


def to_markdown(expenses):
    """Return the expenses as a Markdown table."""
    rows = ["| date | amount | category | note |", "| --- | --- | --- | --- |"]
    for item in expenses:
        rows.append("| %s | %.2f | %s | %s |" % (item.date, item.amount, item.category, item.note))
    return "\n".join(rows) + "\n"


# The Strategy map: one exporter per format name. Adding a format is one entry here plus its
# function, and the CLI never learns a new branch.
EXPORTERS = {"csv": to_csv, "json": to_json, "markdown": to_markdown}
