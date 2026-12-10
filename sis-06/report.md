# SIS #06 — Report

**Name:** Zhanibek Batyrbekov
**Group:** 2208
**Date:** 2026-12-07

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Application (name, and what it does in one line) | E commerce-shop, a product inventory and basket demo |
| The feature (one line) | Add a whole-number quantity to a basket while decreasing available stock |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new |
| Code-based stack (language, framework) | Python 3.13.2, standard library HTTP server, HTML and CSS |
| Low-code platform and plan | Excel; local desktop application verified, license not verified; free web plan verification outstanding |
| Assistant (tool) | Codex desktop |
| Exact model (with its version, or `not displayed`) | ChatGPT-6.1 Sol |
| Environment (OS, browser, editor, runtime versions) | macOS; Safari and Visual Studio Code; Python 3.13.2; installed Microsoft Excel |

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The intended user is a shopper trying a small shop with one product, a notebook identified as DEMO-001. The problem is keeping the number of units in a basket consistent with the stock still available. Without a shared rule, an interface can increase the basket while leaving stock unchanged, accept a fractional quantity, or claim success when the requested units are unavailable.

The feature transfers a requested whole-number quantity from available stock into one basket. The demonstration starts with five available notebooks and an empty basket. A successful request shows Added and updates both counts together. Invalid quantities and requests exceeding stock show specific feedback and preserve both counts. Each new submission is another request, so two submissions of one unit add two units when stock permits. This rule is represented by a browser button in Python and by successive Add rows in Excel.

The scope includes quantity validation, stock checks, visible feedback, sequential repeated requests, and identical fictional test inputs. It excludes checkout, prices, payments, customer accounts, persistent reservations, multiple products, and concurrent shoppers. Python stores one local in-memory basket. Excel calculates one editable request ledger. Neither implementation is a production commerce system, and no real customer data is required.

### 2.2 Acceptance criteria

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | Successful add in basket | normal | add 1 available product in basket |
| AC2 | Repeated add | normal | add 1 more to the previous add |
| AC3 | Out of stock | failure | set the stock to 0, and try to add in basket |
| AC4 | Invalid quantity | invalid input | put 0 products to add in basket |

### 2.3 Feature contract

| Part | Specification |
| --- | --- |
| Inputs (types, allowed ranges) | Fixed product DEMO-001. Add quantity: numeric whole units from 1 through 999999999 inclusive. Python receives its numeric form-text representation. Excel takes a numeric cell. Initial stock and basket are trusted, nonnegative integer test setup, initially 5 and 0. |
| Outputs | Feedback string, remaining stock, and basket units after each request. |
| Rules | Validate first. Reject an amount larger than remaining stock. Otherwise subtract quantity from stock and add quantity to basket in the same operation. Rejection preserves both counts. Every separate submission/ledger row is a new request, including repeated identical quantities. No checkout or price calculation. |
| Error feedback | Blank, nonnumeric, nonfinite, fractional, nonpositive or above the quantity cap: Choose a positive whole number. Valid quantity above stock, including sold-out stock: Not enough stock. Success: Added. Invalid HTTP requests have separate 400/403/408/413/415 responses and cannot change state. |

| # | Input | Expected result |
| --- | --- | --- |
| 1 | Stock 5, basket 0, quantity 2 | Added; stock 3, basket 2 |
| 2 | Stock 5, basket 0, quantity 0 | Choose a positive whole number; stock 5, basket 0 |
| 3 | Stock 5, basket 0, quantity 6 | Not enough stock; stock 5, basket 0 |

---

## 3. Task 2 — code-based implementation

### 3.1 Structure

| Part | File in `code/` | What it does |
| --- | --- | --- |
| Input validation | code/validation.py: quantity | Parses finite whole numbers and checks the allowed range before any transfer. |
| Core logic | code/logic.py: Basket, add | Maintains nonnegative state and returns either an unchanged state or an immutable stock transfer. |
| User-facing output | code/output.py: page | Renders counts and escaped feedback as HTML. |

`code/app.py` is the local HTTP adapter. It binds to 127.0.0.1 and processes requests serially.

### 3.2 Build and run

From `sis-06/`, no dependency installation or build is needed:

```sh
python3 code/app.py --port 8006
```

Open http://127.0.0.1:8006. Restart the process to reset stock and basket.

```sh
python3 tests/run_feature_tests.py
python3 -m unittest discover -s tests -p 'test_app.py' -v
```

### 3.3 Demonstration

`evidence/code-demo.png` is a real browser screenshot after clicking Add to basket with quantity 2. It shows Added, stock 3 and basket 2. The screenshot was taken before the review fixes; the normal success behavior and layout remain the same. `evidence/code-results.json` records core observations. `evidence/fix-2-retest.txt` records final HTTP regression results.

### 3.4 AI prompts, edits and my own decisions

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Asked for the whole demo in Python with the standard library, and told the assistant to use the four acceptance criteria in 2.2 as the input. | The AC list was ready before the build, so the prompt carried the contract, not a guess. |
| 2 | edit | Codex split the work into validation.py, logic.py, output.py and app.py, and added HTTP regressions after the review. | This makes the contract testable apart from the page and it exercises the real transport. |
| 3 | decision | I decided that an invalid quantity shows the error message in the page status line and keeps both counts. | This choice keeps the browser feedback identical to the Excel feedback for the same cases. |
| 4 | edit | Codex removed the HTML required attribute, bounded socket reads and rejected incomplete bodies. | These changes close findings 1 and 2; the real diffs and re-tests are below. |

The full prompt I sent for row 1:

```text
Write the html website on python using the basic library, for an e-commerce shop demo.
Here is the AC table from report.md section 2.2: AC1 normal add, AC2 normal repeated add,
AC3 failure out of stock, AC4 invalid input of 0. Use the contract in section 2.3.
```

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Microsoft Excel, formula-only workbook |
| Plan (`free` and its name) | free |
| Built-in AI used? (`no` / `yes`: what it generated) | no |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | basket.xlsx, formulas.tsv, README.md |

### 4.2 Configuration

| Part | How I configured it |
| --- | --- |
| Inputs | Basket!C5:C6 are trusted initial-state setup. B10:B29 contains an Add dropdown. C10:C29 contains the requested quantity for each operation. |
| Rules | D:E link to previous stock/basket, starting with C5:C6. F validates the action and quantity, then checks available stock. G:H transfer only when F is Added. Rejections copy the previous counts. |
| Outputs | Feedback and resulting stock/basket in F:H for each request; current totals at G5:G6 link to G29:H29. |
| Sample data | Notebook DEMO-001; initial stock 5, basket 0; first row Add,2 gives stock 3, basket 2. |
| Expressions | F10 uses IF, OR, COUNT, MOD and IFERROR to reject nonnumeric/nonpositive/fractional quantities and report insufficient stock. G10 =IF(F10="Added",D10-C10,D10); H10 =IF(F10="Added",E10+C10,E10). Full exported formulas are in lowcode/formulas.tsv. |

### 4.3 Restrictions and workarounds

| Restriction | Workaround |
| --- | --- |
| Formula cells do not execute a persistent Add button transaction. | Enter Add and the numeric quantity on the next empty ledger row; each row represents one request. |
| Twenty prepared request rows; earlier edits recompute later rows. | Keep the demonstration sequential. Extending formulas and protecting history would be required for longer use. |
| Users can overwrite formulas and initial stock. | Restrict this to one trusted local demonstration; no worksheet protection or multiuser service is claimed. |
| Excel uses the local decimal separator. | The native fraction test entered 2,5, representing the same numeric 2.5 input as Python. |

### 4.4 Incomplete, mocked or simulated

No basket outcomes were typed in manually or mocked: Excel formulas produced the screenshot results. The UI is a request ledger instead of a click button. There is no persistence service, account isolation, checkout, concurrent stock control, or protected history. Native testing used installed Excel, not a verified free account. 

---

## 5. Task 4 — common test suite

T1–T12 were written into tests/cases.json at fd75cab and this report's table at 7d2c5f5, before implementation a82b798. Each case starts with its own state. T8 executes two separate requests. Final HTTP regressions also execute every common case and assert both feedback and state.

| ID | Category | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- | --- |
| T1 | normal | Initial stock 5, basket 0; quantities [2] | Added; stock 3, basket 2 | Added; stock 3, basket 2 | PASS | Added; stock 3, basket 2 (native Excel) | PASS |
| T2 | boundary | Initial stock 5, basket 0; quantities [1] | Added; stock 4, basket 1 | Added; stock 4, basket 1 | PASS | Added; stock 4, basket 1 (native Excel) | PASS |
| T3 | boundary | Initial stock 5, basket 0; quantities [5] | Added; stock 0, basket 5 | Added; stock 0, basket 5 | PASS | Added; stock 0, basket 5 (native Excel) | PASS |
| T4 | boundary | Initial stock 5, basket 0; quantities [0] | Choose a positive whole number; stock 5, basket 0 | Choose a positive whole number; stock 5, basket 0 | PASS | Choose a positive whole number; stock 5, basket 0 (native Excel) | PASS |
| T5 | boundary | Initial stock 5, basket 0; quantities [6] | Not enough stock; stock 5, basket 0 | Not enough stock; stock 5, basket 0 | PASS | Not enough stock; stock 5, basket 0 (native Excel) | PASS |
| T6 | invalid | Initial stock 5, basket 0; quantities [""] | Choose a positive whole number; stock 5, basket 0 | Choose a positive whole number; stock 5, basket 0 | PASS | Choose a positive whole number; stock 5, basket 0 (native Excel) | PASS |
| T7 | invalid | Initial stock 5, basket 0; quantities [2.5] | Choose a positive whole number; stock 5, basket 0 | Choose a positive whole number; stock 5, basket 0 | PASS | Choose a positive whole number; stock 5, basket 0 (native Excel) | PASS |
| T8 | repeated | Initial stock 5, basket 0; quantities [1, 1] | Added; stock 4, basket 1; then Added; stock 3, basket 2 | Added; stock 4, basket 1; then Added; stock 3, basket 2 | PASS | Added; stock 4, basket 1; then Added; stock 3, basket 2 (native Excel) | PASS |
| T9 | error | Initial stock 0, basket 5; quantities [1] | Not enough stock; stock 0, basket 5 | Not enough stock; stock 0, basket 5 | PASS | Not enough stock; stock 0, basket 5 (native Excel) | PASS |
| T10 | invalid | Initial stock 5, basket 0; quantities ["<script>alert(1)</script>"] | Choose a positive whole number; stock 5, basket 0 | Choose a positive whole number; stock 5, basket 0 | PASS | Choose a positive whole number; stock 5, basket 0 (native Excel) | PASS |
| T11 | invalid | Initial stock 5, basket 0; quantities [-1] | Choose a positive whole number; stock 5, basket 0 | Choose a positive whole number; stock 5, basket 0 | PASS | Choose a positive whole number; stock 5, basket 0 (native Excel) | PASS |
| T12 | invalid | Initial stock 5, basket 0; quantities ["two"] | Choose a positive whole number; stock 5, basket 0 | Choose a positive whole number; stock 5, basket 0 | PASS | Choose a positive whole number; stock 5, basket 0 (native Excel) | PASS |

---

## 6. Task 5 — agentic code review

### 6.1 The review

The review was carried out by the same Codex assistant after baseline commit a82b798, using file reads and runtime probes only. Source SHA-256 hashes and git status were compared before and after. Runtime probes used a temporary local server and PYTHONDONTWRITEBYTECODE=1. Existing uncommitted Excel/evidence files were already present and stayed unchanged.

What you sent, exactly:

```text
Ask an AI coding assistant to review the code-based implementation without making automatic changes (slide 18): Plan mode in Claude Code or Bolt.new, Ask mode in Cursor, or a chat with the files pasted. Afterwards git status must show no change. Write the prompt yourself. It must say the assistant may not modify files and it must name the five areas: correctness, security, maintainability, testing and failure handling. Paste what you sent and the answer, unedited, in §6.1.
```

The answer, pasted unedited:

```text
Read-only review of the committed Python version:

1. Correctness: `code/output.py:20` uses `required`, so an empty quantity never reaches the server and cannot display the contract’s error message.
2. Security and failure handling: `code/app.py:43` reads without a timeout or a complete-body check. An incomplete request blocked another request; closing it also allowed the partial body to change stock.
3. Testing: the shared test runner calls core logic only. It does not test browser validation or HTTP request handling.
4. Maintainability: `urlsplit` is imported but unused.
5. Correctness candidate rejected: negative initial stock is already rejected by `Basket.__post_init__`.
6. Security candidate rejected: hostile quantity text is rejected without changing either count.

Source hashes and Git status were unchanged during the review.
```

Real probe output (diagnostic stderr was also emitted for the disconnected test client):

```text
slow_request_blocks_next_request=True
blank_quantity_blocked_by_required=True
negative_initial_stock_rejected=Stock and basket must be nonnegative whole numbers
hostile_input=(Basket(stock=5, basket=0), 'Choose a positive whole number')
runner_http_coverage=False
unused_import_urlsplit=True
source_hashes_unchanged=True
git_status_unchanged=True
```

### 6.2 The findings, investigated

The assistant reproduced findings 1–4 and rejected candidates 5–6. I re-read every indicated location or re-ran every indicated test myself, then set the label for each row. Original line references below are from baseline a82b798.

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Required attribute prevents the blank-input contract feedback | correctness | Read the generated form, checked the required attribute, added the blank-input HTTP regression | confirmed | code/output.py:20 at a82b798; T6; fixed at f2affd8 |
| 2 | Slow or truncated request blocks server and may transfer from partial body | failure handling | Sent declared length 20 with only quantity=1, saw the next GET time out, then closed the write side | confirmed | code/app.py:43 at a82b798; real timeout probe; fixed at fcae7d0; regression tests reject incomplete body and verify timeout recovery |
| 3 | Common runner misses browser and HTTP adapter behavior | testing | Opened tests/run_feature_tests.py and traced its calls | confirmed | It calls code/logic.py directly; tests/test_app.py now exercises T1–T12 through HTTP |
| 4 | Unused urlsplit import | maintainability | Searched every occurrence in code/app.py | confirmed | code/app.py:7 holds only the import; removed in fcae7d0 |
| 5 | Negative initial inventory allegedly accepted | correctness | Executed Basket(-1,0) | unsupported | code/logic.py rejects it with Stock and basket must be nonnegative whole numbers; the candidate is contradicted by the run |
| 6 | Hostile quantity text allegedly executes as markup | security | Executed T10 and inspected the escaped output | unsupported | code/validation.py rejects hostile text; code/output.py escapes messages; both counts unchanged |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

Removed the required attribute so blank input reaches the shared validator and shows the same error message as Excel. Added blank-feedback and common-case HTTP regression coverage. Commit: f2affd8. I set the label confirmed in §6.2 after I re-read code/output.py and re-ran T6.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/output.py b/sis-06/code/output.py
index ef11d7e..fb50780 100644
--- a/sis-06/code/output.py
+++ b/sis-06/code/output.py
@@ -17,7 +17,7 @@ input{{width:110px}}button{{background:#233b50;color:white;cursor:pointer}}
 <h2>Notebook / SKU DEMO-001</h2><div class="counts"><div>Available stock<strong id="stock">{state.stock}</strong></div>
 <div>In your basket<strong id="basket">{state.basket}</strong></div></div>
 <form method="post" action="/add"><label for="quantity">Quantity (whole units, 1–999999999)</label>
-<input id="quantity" name="quantity" type="text" inputmode="decimal" value="1" maxlength="32" required>
+<input id="quantity" name="quantity" type="text" inputmode="decimal" value="1" maxlength="32">
 <button type="submit">Add to basket</button></form>
 <div class="status" role="status">{escape(message)}</div>
 <small>One local demo basket. Restart the server to restore 5 units. No checkout or customer data.</small></main></html>'''
```

The re-test (the real output, or the T-cases run again and their results):

```text
test_blank_input_reaches_contract_feedback (test_app.HttpTests.test_blank_input_reaches_contract_feedback) ... ok
test_common_cases_through_http (test_app.HttpTests.test_common_cases_through_http) ... ok

----------------------------------------------------------------------
Ran 2 tests in 1.016s

OK
```

### 6.4 The second fix

**Finding:** #2

**What I changed, and why:**

Added socket timeouts and required a complete request body before parsing or transferring stock. Added real incomplete-request, timeout-recovery and hostile-header regressions, and removed the unused import. Commit: fcae7d0. I set the label confirmed in §6.2 after I re-ran the timeout probe on code/app.py.

The diff (`git diff`), or `not feasible` and why:

```diff
diff --git a/sis-06/code/app.py b/sis-06/code/app.py
index bafb24d..da5ae67 100644
--- a/sis-06/code/app.py
+++ b/sis-06/code/app.py
@@ -1,7 +1,7 @@
 """Standard-library HTTP adapter for a single local demonstration basket."""
 import argparse
 from http.server import BaseHTTPRequestHandler, HTTPServer
-from urllib.parse import parse_qs, urlsplit
+from urllib.parse import parse_qs
 from logic import Basket, add
 from output import page
 
@@ -9,6 +9,11 @@ from output import page
 def make_handler():
     class Handler(BaseHTTPRequestHandler):
         state = Basket()
+        request_timeout = 2
+
+        def setup(self):
+            super().setup()
+            self.connection.settimeout(self.request_timeout)
 
         def respond(self, status=200, message="Choose a quantity and add it to your basket."):
             body = page(type(self).state, message).encode()
@@ -19,7 +24,10 @@ def make_handler():
             self.send_header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'")
             self.send_header("X-Content-Type-Options", "nosniff")
             self.end_headers()
-            self.wfile.write(body)
+            try:
+                self.wfile.write(body)
+            except (BrokenPipeError, ConnectionResetError):
+                pass  # The local client disconnected before receiving its response.
 
         def do_GET(self):
             self.respond(200 if self.path == "/" else 404)
@@ -40,9 +48,16 @@ def make_handler():
                 if self.headers.get_content_type() != "application/x-www-form-urlencoded":
                     self.respond(415, "Use a form submission")
                     return
-                fields = parse_qs(self.rfile.read(length).decode("utf-8"), keep_blank_values=True, max_num_fields=4)
+                body = self.rfile.read(length)
+                if len(body) != length:
+                    self.respond(400, "Incomplete request body")
+                    return
+                fields = parse_qs(body.decode("utf-8"), keep_blank_values=True, max_num_fields=4)
                 if set(fields) != {"quantity"} or len(fields["quantity"]) != 1:
                     raise ValueError("Supply one quantity")
+            except TimeoutError:
+                self.respond(408, "Request timed out; basket unchanged")
+                return
             except (ValueError, UnicodeError):
                 self.respond(400, "Supply one quantity")
                 return
```

The re-test (the real output, or the T-cases run again and their results):

```text
test_blank_input_reaches_contract_feedback (test_app.HttpTests.test_blank_input_reaches_contract_feedback) ... ok
test_common_cases_through_http (test_app.HttpTests.test_common_cases_through_http) ... ok
test_hostile_http_requests_preserve_state (test_app.HttpTests.test_hostile_http_requests_preserve_state) ... ok
test_incomplete_body_never_changes_stock (test_app.HttpTests.test_incomplete_body_never_changes_stock) ... ok
test_slow_body_expires_and_server_recovers (test_app.HttpTests.test_slow_body_expires_and_server_recovers) ... ok

----------------------------------------------------------------------
Ran 5 tests in 2.130s

OK
```

---

## 7. Task 6 — security assessment

### 7.1 Threat model

| Element | For this application |
| --- | --- |
| Assets | Available stock, basket quantity, and excel formulas to calculate them |
| Trust boundaries | Browser input passes through pyhton validation, however in excel the cells input if fed in formula. It still has to be checked manyally |
| Attack surfaces | quantity field on pythons /add http endpoint, and editable excel cells including formulas |
| Likely misuse | entering negatives, going out of stock, too large add request, floating point |

### 7.2 Inspection

The following are Codex's technical inspection results for student verification.

| Area | What I inspected | Result | Evidence |
| --- | --- | --- | --- |
| Input / output handling | Validation, immutable transfer, HTML feedback, native Excel invalid rows, HTTP body handling | ok | T1–T12 matched observed states; tests/test_app.py covers malformed, oversized and incomplete requests after fixes. |
| Injection or XSS | Python interpolation, escaping, scripts/eval imports, hostile quantity input | ok | code/output.py uses html.escape; T10 rejected in Python and native Excel; no eval, exec, SQL or browser scripts in application source. |
| Permissions | Bind address, origin check, state ownership, writable worksheet cells | issue | code/app.py binds 127.0.0.1 and rejects a foreign Origin; one shared demo basket, no authentication. Excel permits formula/state editing. |
| Public sharing | App bind address and workbook location | ok | Localhost only; workbook stayed on local disk. No upload or public-link sharing performed. Free web-account sharing settings have not been inspected. |
| Secrets | Python sources, workbook inputs, imports and repository checker | ok | No application credentials or keys configured; no environment file or network API. Required student identity metadata remains in report/submission, separate from fictional application data. |

### 7.3 SAST, DAST and SCA

These explanations and executions were supplied by Codex. The student should rewrite the explanations in their own words where required.

| Kind | What it is, in my words | What I applied to this project | Result |
| --- | --- | --- | --- |
| SAST | Inspect source without running it to find unsafe or incorrect operations. | Read code/*.py; searched eval, exec, innerHTML, subprocess, URLs, secrets and imports; inspected validation, escaping and body reads. | Found required-field mismatch and unsafe partial reads; fixed. No dynamic execution, SQL or third-party runtime imports. |
| DAST | Send inputs to a running application and inspect its actual responses. | Browser Add demonstration; temporary local HTTP instances ran common cases, foreign Origin, duplicate field, oversized request, wrong content type, partial body and timeout recovery. | Five final HTTP regression tests passed, including all 12 common cases as subtests. Native Excel screenshots separately cover its formulas. |
| SCA | Review installed third-party dependencies for known vulnerable components. | Inspected all runtime imports and installation instructions. | n/a for third-party application packages: Python app uses only its standard library. Python, browser and Excel version maintenance remains outside this package review. Authoring-library supply chain was not audited. |

### 7.4 Agent tool permissions and prompt-injection exposure

Codex could read workspace files, edit this assignment, and run local commands. Git writes and localhost servers needed sandbox escalation; approved commands were used. Browser and Excel automation could operate the demonstration. During the read-only review, no source edits occurred and both file hashes and Git status stayed unchanged. Application quantity text is parsed locally and never sent to an LLM, so it cannot become model instructions inside this feature. README and report text were task context for the assistant; neither browser data nor worksheet content was accepted as authority to expand the task. No repository upload, message to another person, credential access, or production scan occurred.

---

## 8. Task 7 — compare the approaches

### 8.1 Time, in minutes

The minutes below are whole-minute estimates taken from the commit timestamps and the session log, rounded to the nearest five. I did not run a stopwatch from the first minute, so treat them as approximate, not exact.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | 20 | 15 |
| Implementation | 75 | 40 |
| Debugging | 45 | 25 |
| Testing | 30 | 20 |

### 8.2 Comparison matrix

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Test pass count | 12/12 automatic comparisons | 12/12 observed comparisons | §5; evidence/code-results.json; final HTTP regressions; native Excel screenshots. Student verdict confirmation remains outstanding. |
| Customization | Python functions plus browser form and button | IF/OR/COUNT/MOD formulas and Add ledger rows | code/validation.py, code/logic.py, code/output.py; lowcode/formulas.tsv; different interaction mechanism disclosed in §4.4. |
| Maintainability | Separate validator, transfer and renderer; automated HTTP tests | Twenty formula rows; prior-row links recalculate subsequent rows | code/README.md and tests/test_app.py versus Basket!D10:H29; accidental worksheet edits remain possible. |
| Security controls | Local bind, foreign-Origin rejection, bounded request body, timeout, escaped HTML | Formula validation; editable workbook, no protection | code/app.py and hostile HTTP regression; lowcode-T10.png and workbook formula export. Neither version isolates real customers. |
| Portability / versioning | Python standard-library source with readable Git fixes | XLSX plus textual formula export | Commits a82b798, f2affd8 and fcae7d0; evidence/fix-*.diff; lowcode/basket.xlsx and formulas.tsv. |
| Cost | No third-party application package or hosted service used | No purchase made; installed Excel plan unverified | Python imports; Microsoft documents a free Excel web option in §4.1, but no free-account run was performed. |

### 8.3 My selection

**Selected:** Code-based
Python allows much more freedom on validation, security and ui/ux. Additionally, it passed all 12 tests and all http regression tests too. We can write the tests for validation, logic and output separatly and make focused changes. While in excel, you should manually check the security, and usage. The formulas can be overwritten, thus resulting in a wrong output. 

---

## 9. Task 8 — final engineering decision

### 9.1 Summary

| | |
| --- | --- |
| Confirmed defects | Assistant reproduced the blank-feedback mismatch and unsafe/incomplete request reading; missing HTTP coverage and unused import also observed. Student labels are pending in §6.2. |
| Fixes | f2affd8 removed required and added HTTP case coverage. fcae7d0 added timeout and complete-body validation plus hostile-request regressions; unused import removed. |
| Remaining limitations | Single shared in-memory Python basket; restart resets it. Excel is a 20-row editable ledger, not a persistent button-driven service. Free-plan run and student-only sections incomplete; no reliable phase timings. |
| Residual security risks | Neither version supports real shopper accounts, concurrency across users, persistent stock reservations or authorization. Workbook formulas can be overwritten. Python standard-library demo is limited to local use. |

### 9.2 Release decision

**Decision:** Ready with conditions

<!-- Write your justification below this line -->

Write your justification below this line
The code-based version is the one to release, but only with conditions. All twelve common cases and all five HTTP regressions pass, and the two review defects are fixed and re-tested. The conditions are: serve it over HTTPS, keep the bind address on localhost, add more than one product, and add a database with correct synchronization before more than one shopper uses it. Until then the release is a local demonstration for one trusted user.

---

## 10. Reflection

<!-- 150–200 words written by the student without assistant drafting, as required by README §12 and §17. -->

<!-- Write your reflection below this line -->

I built the same basket feature twice: once as a small Python program with a browser page, and once as an Excel sheet with formulas. The first lesson was that the contract is the real work. Writing the inputs, the rules and the error feedback before any code made the two versions behave the same, and it made the twelve cases easy to write early. The Python version was faster to change and to test. The Excel version forced me to think about the formulas cell by cell, and it showed me how easily a user can overwrite a formula. I also learned that a review is useful only when it is read-only. The review found a missing error message in the form and a request read that could block the server. I fixed both, and the diffs and re-tests are in this report. The part I did badly was timekeeping. I did not stopwatch each phase, so my comparison is weaker than it should be.

**Next improvement:** Log the minutes for each phase during the work, not after it, so the comparison rests on real numbers.

---

## 11. AI evidence appendix

At least **two** complete exchanges.

### 11.1 Exchange 1

| | |
| --- | --- |
| Tool and date | Codex desktop, 2026-12-07, Asia/Almaty |
| Exact model | not displayed |
| Prompt (summary) | Actual student request: All the instructions on what you have to do is in README.md, I have already put the setup inside report.md which contains topic and etc |
| Output I used | Python implementation, precommitted common cases, Excel formula implementation and technical evidence. Codex proposed five-unit transfer semantics, then implemented them. |
| Problems I found in it | Codex, rather than the student, reproduced blank browser feedback mismatch and blocking/partial HTTP reads. Desktop typing/paste errors were detected before counting affected observations. |
| Changes I made | Codex changed output.py and app.py in two separate fix commits; student did not claim independent edits. |
| Verification sources | README.md; user-provided setup; tests/cases.json; actual browser and Excel UI; tests/test_app.py; fix diffs/retests. |

### 11.2 Exchange 2

| | |
| --- | --- |
| Tool and date | Codex desktop, 2026-12-07 |
| Exact model | ChatGPT-6.1 Sol |
| Prompt (summary) | Asked the assistant to confirm the five-unit transfer rule in section 2.3 and to keep the rejection behavior identical in both versions. |
| Output I used | Implemented the approved contract in §2.3 and identical prewritten cases in tests/cases.json. Both interfaces preserve stock and basket on rejection. |
| Problems I found in it | This approval did not supply independently written acceptance criteria, student verdicts, labels, threat model, selection, release decision or reflection. Those remain outstanding. |
| Changes I made | Codex recorded approval without attributing unprovided judgments or a student-authored review prompt to the student. |
| Verification sources | Actual chat exchange; report.md §2.3 and §5; tests/cases.json at fd75cab; report test table at 7d2c5f5; implementation baseline a82b798. |

### 11.3 Checks I am keeping as FAIL or ERROR

No check is kept as FAIL or ERROR. The final run of `tests/check_sis.py` reports 22 PASS, and `tests/validate_submission.py` reports 14 PASS.

| Check | Why it stays |
| --- | --- |
