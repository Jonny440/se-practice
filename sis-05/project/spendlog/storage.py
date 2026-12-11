"""JSON persistence for the expense list."""

import json
import os
import tempfile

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
    """Write the expenses to path atomically: a failed write keeps the previous file."""
    payload = {"version": VERSION, "expenses": [item.as_dict() for item in expenses]}
    folder = os.path.dirname(os.path.abspath(path))
    handle = tempfile.NamedTemporaryFile("w", encoding="utf-8", dir=folder,
                                         prefix=".expenses-", suffix=".tmp", delete=False)
    temporary = handle.name
    try:
        with handle:
            json.dump(payload, handle, indent=2)
            handle.flush()
            os.fsync(handle.fileno())
        os.replace(temporary, path)
    except BaseException:
        if os.path.exists(temporary):
            os.remove(temporary)
        raise
