"""Execute the precommitted common cases, retaining actual observations as JSON."""
import json
from pathlib import Path
import sys

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "code"))
from logic import Basket, add


def run():
    rows = []
    for case in json.loads((ROOT / "tests/cases.json").read_text()):
        state = Basket(case["stock"], case["basket"])
        observed = []
        for raw in case["quantities"]:
            state, message = add(state, raw)
            observed.append([message, state.stock, state.basket])
        rows.append({"id": case["id"], "expected": case["expected"], "observed": observed,
                     "matches_expected": observed == case["expected"]})
    print(json.dumps(rows, indent=2))
    return 0 if all(row["matches_expected"] for row in rows) else 1


if __name__ == "__main__":
    sys.exit(run())
