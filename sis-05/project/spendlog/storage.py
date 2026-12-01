"""JSON persistence for the expense list."""

import json
import os

from .models import Expense

VERSION = 1


def load(path):
    """Return the stored expenses; an unreadable file yields an empty list."""
    if not os.path.exists(path):
        return []
    try:
        with open(path, encoding="utf-8") as handle:
            raw = json.load(handle)
    except (json.JSONDecodeError, OSError):
        return []
    return [Expense(**item) for item in raw.get("expenses", [])]


def save(path, expenses):
    """Write the expenses to path."""
    payload = {"version": VERSION, "expenses": [item.as_dict() for item in expenses]}
    with open(path, "w", encoding="utf-8") as handle:
        json.dump(payload, handle, indent=2)
