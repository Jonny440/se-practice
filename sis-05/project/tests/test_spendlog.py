"""Unit tests for spendlog. Run from project/: python3 -m unittest discover -s tests -v"""

import os
import sys
import tempfile
import unittest
from unittest import mock

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from spendlog import reports, storage  # noqa: E402
from spendlog.models import Expense, parse_amount, parse_date  # noqa: E402


def sample():
    return [
        Expense(date="2026-11-02", amount=12.5, category="food", note="lunch"),
        Expense(date="2026-11-03", amount=30.0, category="transport", note="bus pass"),
        Expense(date="2026-11-14", amount=7.5, category="food", note="coffee"),
        Expense(date="2026-10-28", amount=4.0, category="food", note="snack"),
    ]


class ModelTests(unittest.TestCase):
    def test_R1_non_positive_and_non_finite_amounts_are_rejected(self):
        for text in ("-5", "0", "nan", "inf", "-inf"):
            with self.assertRaises(ValueError, msg=text):
                parse_amount(text)

    def test_R1_a_positive_amount_still_parses(self):
        self.assertEqual(parse_amount("12.50"), 12.5)
    def test_total_adds_amounts(self):
        self.assertEqual(reports.total(sample()), 54.0)

    def test_parse_date_normalises_iso_date(self):
        self.assertEqual(parse_date("2026-11-02"), "2026-11-02")

    def test_parse_amount_reads_a_plain_number(self):
        self.assertEqual(parse_amount("12.50"), 12.5)


class ReportTests(unittest.TestCase):
    def test_by_category_groups_amounts(self):
        self.assertEqual(reports.by_category(sample()), {"food": 24.0, "transport": 30.0})

    def test_filter_by_category_and_month(self):
        november_food = reports.filter_expenses(sample(), category="food", month="2026-11")
        self.assertEqual([item.note for item in november_food], ["lunch", "coffee"])

    def test_filter_without_arguments_keeps_everything(self):
        self.assertEqual(len(reports.filter_expenses(sample())), 4)

    def test_csv_has_a_header_and_one_row_per_expense(self):
        lines = reports.to_csv(sample()).strip().splitlines()
        self.assertEqual(lines[0], "date,amount,category,note")
        self.assertEqual(len(lines), 5)

    def test_markdown_table_lists_every_expense(self):
        text = reports.to_markdown(sample())
        self.assertIn("| date | amount | category | note |", text)
        self.assertIn("2026-11-02", text)


class StorageTests(unittest.TestCase):
    def test_storage_roundtrip(self):
        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "expenses.json")
            storage.save(path, sample())
            self.assertEqual([item.as_dict() for item in storage.load(path)],
                             [item.as_dict() for item in sample()])

    def test_R2_a_failed_save_leaves_the_previous_file_intact(self):
        def half_write(payload, handle, **kwargs):
            handle.write('{"version": 1, "expenses": [')
            handle.flush()
            raise OSError("disk full")

        with tempfile.TemporaryDirectory() as folder:
            path = os.path.join(folder, "expenses.json")
            storage.save(path, sample()[:1])
            with mock.patch.object(storage.json, "dump", side_effect=half_write):
                with self.assertRaises(OSError):
                    storage.save(path, sample())
            self.assertEqual([item.as_dict() for item in storage.load(path)],
                             [sample()[0].as_dict()])

    def test_missing_file_loads_as_empty(self):
        with tempfile.TemporaryDirectory() as folder:
            self.assertEqual(storage.load(os.path.join(folder, "absent.json")), [])


if __name__ == "__main__":
    unittest.main()
