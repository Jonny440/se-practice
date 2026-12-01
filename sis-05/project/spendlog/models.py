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
    """Return the amount as a float."""
    return float(text)
