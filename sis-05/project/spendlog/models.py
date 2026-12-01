"""Expense record and the parsing helpers the CLI and storage share."""

from dataclasses import asdict, dataclass
from datetime import date


@dataclass
class Expense:
    """One expense row as it is stored in expenses.json."""

    date: str
    amount: float
    category: str
    note: str = ""

    def as_dict(self):
        return asdict(self)


def parse_date(text):
    """Return an ISO date string, or raise ValueError."""
    return date.fromisoformat(text).isoformat()


def parse_amount(text):
    """Return a positive, finite amount as a float, or raise ValueError."""
    try:
        value = float(text)
    except (TypeError, ValueError):
        raise ValueError("amount must be a number, got %r" % (text,))
    if value != value or value in (float("inf"), float("-inf")):
        raise ValueError("amount must be a finite number, got %r" % (text,))
    if value <= 0:
        raise ValueError("amount must be greater than zero, got %r" % (text,))
    return value
