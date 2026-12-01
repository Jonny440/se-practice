"""Command-line interface: add, list, summary, export."""

import argparse
import sys
from datetime import date

from . import reports, storage
from .models import Expense, parse_amount, parse_date

EXPORT_FORMATS = ("csv", "json", "markdown")


def build_parser():
    """Return the argument parser for the spendlog command."""
    parser = argparse.ArgumentParser(
        prog="spendlog", description="Track small expenses in one JSON file.")
    parser.add_argument("--file", default="expenses.json", help="the JSON file to use")
    commands = parser.add_subparsers(dest="command", required=True)

    add = commands.add_parser("add", help="record one expense")
    add.add_argument("--amount", required=True)
    add.add_argument("--category", required=True)
    add.add_argument("--date", default=None)
    add.add_argument("--note", default="")

    listing = commands.add_parser("list", help="print the stored expenses")
    listing.add_argument("--category", default=None)
    listing.add_argument("--month", default=None)

    summary = commands.add_parser("summary", help="print totals per category")
    summary.add_argument("--month", default=None)

    export = commands.add_parser("export", help="print the expenses in another format")
    export.add_argument("--format", default="csv", choices=EXPORT_FORMATS)

    return parser


def cmd_add(args):
    """Parse one expense, append it to the file and confirm."""
    amount = parse_amount(args.amount)
    when = parse_date(args.date) if args.date else date.today().isoformat()
    expenses = storage.load(args.file)
    expenses.append(Expense(date=when, amount=amount, category=args.category, note=args.note))
    storage.save(args.file, expenses)
    print("added %.2f to %s" % (amount, args.category))
    return 0


def cmd_list(args):
    """Print the stored expenses that match the optional filters."""
    expenses = storage.load(args.file)
    shown = []
    for item in expenses:
        if args.category and item.category != args.category:
            continue
        if args.month and not item.date.startswith(args.month):
            continue
        shown.append(item)
    for item in shown:
        print("%s  %8.2f  %-12s %s" % (item.date, item.amount, item.category, item.note))
    print("%d expense(s), total %.2f" % (len(shown), reports.total(shown)))
    return 0


def cmd_summary(args):
    """Print the total per category, and the grand total."""
    expenses = reports.filter_expenses(storage.load(args.file), month=args.month)
    totals = reports.by_category(expenses)
    for category in sorted(totals):
        print("%-12s %8.2f" % (category, totals[category]))
    print("%-12s %8.2f" % ("total", reports.total(expenses)))
    return 0


def cmd_export(args):
    """Print the stored expenses in the requested format."""
    expenses = storage.load(args.file)
    if args.format == "csv":
        text = reports.to_csv(expenses)
    elif args.format == "json":
        text = reports.to_json(expenses)
    elif args.format == "markdown":
        text = reports.to_markdown(expenses)
    else:
        print("unknown format: %s" % args.format, file=sys.stderr)
        return 2
    sys.stdout.write(text)
    return 0


COMMANDS = {"add": cmd_add, "list": cmd_list, "summary": cmd_summary, "export": cmd_export}


def main(argv=None):
    """Run one command and return its exit code."""
    args = build_parser().parse_args(argv)
    return COMMANDS[args.command](args)


if __name__ == "__main__":
    sys.exit(main())
