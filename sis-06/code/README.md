# E commerce-shop: one local basket

Python 3.10+ with its standard library. No install or build step. From `sis-06/`:

```sh
python3 code/app.py --port 8006
```

Open http://127.0.0.1:8006 in your browser. Enter a quantity and press **Add to basket**.
Restart the process to reset the fictional Notebook stock to 5 and the basket to 0.
Each submission is another Add operation, so two submissions of 1 transfer two units.
The input range is 1–999999999 whole units. Requests above available stock fail unchanged.
Invalid input also preserves both counts. No payment, login, database or external service.
This intentionally has one shared, in-memory basket for a single local demonstration.

`validation.py` parses finite whole numbers. `logic.py` transfers stock immutably.
`output.py` renders escaped HTML. `app.py` handles local HTTP requests in serial order.

```sh
python3 tests/run_feature_tests.py
python3 -m unittest discover -s tests -p 'test_app.py' -v
```
