# Excel formula implementation

`basket.xlsx` contains the same fictional Notebook inventory transfer as the Python app.
No VBA, Office Script, add-in, external connection or model call is part of this workbook.
`formulas.tsv` exports the actual stored formulas for readable version review.

Open **Basket**. The sample first request adds 2 units, leaving stock 3 and basket 2.
Initial stock and basket are in C5:C6. Each request occupies the next row in B10:C29:
choose **Add** in column B and enter a numeric quantity in column C. Read its feedback
and resulting counts in F:H. The current counts at G5:G6 link to the final ledger row.
Use Excel's local decimal separator for a fraction. Do not paste formatted HTML into cells.

For an independent test, clear B10:C29, set C5:C6 to its initial state, then append its
quantities as separate Add rows. T8 uses two rows. Restore C5=5, C6=0 and B10:C10=Add,2
after testing. Do not overwrite D:H, which contain formulas. Initial-state editing is
trusted test setup, rather than a customer-facing feature.

The formula validates blank, nonnumeric, fractional, negative, zero and oversized
quantities before comparing against stock. Rejected rows preserve both prior counts.
Changing an earlier request recalculates later rows. There are 20 prepared request rows.
There is no click button, durable transaction log, account isolation or concurrent stock service.
The Add dropdown plus quantity entry is the spreadsheet interaction equivalent.

The workbook was authored using Codex's spreadsheet library, and exercised in the
installed Microsoft Excel application. Native screenshots are in `evidence/lowcode-*.png`.
Formula-engine observations are separately labelled in `evidence/lowcode-engine-results.json`.

Microsoft offers [free Excel for the web](https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web).
No subscription was bought. **The installed Excel license/plan was not verified, and this
workbook has not been tested in a free web account.** The assignment's free-plan
requirement remains for the student to verify. No cloud upload or sharing was performed.
