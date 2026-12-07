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
| Application (name, and what it does in one line) | E commerce-shop, a fictional product inventory and basket demo |
| The feature (one line) | Add a whole-number quantity to a basket while decreasing available stock by the same amount |
| Starting version (`new`, or the commit hash of the unchanged starting version) | new (empty starting source at commit 9669941; originally entered as 96699) |
| Code-based stack (language, framework) | Python 3.13.2, standard library HTTP server, HTML and CSS |
| Low-code platform and plan | Excel; local desktop application verified, license not verified; free web plan verification outstanding |
| Assistant (tool) | Codex desktop |
| Exact model (with its version, or `not displayed`) | not displayed |
| Environment (OS, browser, editor, runtime versions) | macOS 27.2.1; Safari and Visual Studio Code reported by student; demonstration tested in Codex in-app browser; Python 3.13.2; installed Microsoft Excel |

The student's initial model entry was `ChatGPT-6.1 Sol`. This session cannot verify an exact model/version, so its AI evidence uses `not displayed`. No assistant platform or implementation language was changed.

**Authorship and outstanding work:** Codex wrote the implementations and technical evidence in this report. The student approved the proposed transfer rules in chat ("I like yours"). This is not a claim that the student independently wrote acceptance criteria, labelled findings, assigned verdicts, created the threat model, selected an approach, made a release decision, or wrote a reflection. Student-only work remains explicitly marked below. No invented times, runs, prompts or student decisions are supplied.

---

## 2. Task 1 — baseline and requirements

### 2.1 User, problem, feature and scope

The intended user is a shopper trying a small demonstration shop containing one fictional product, a notebook identified as DEMO-001. The problem is keeping the number of units in a basket consistent with the stock still available. Without a shared rule, an interface can increase the basket while leaving stock unchanged, accept a fractional quantity, or claim success when the requested units are unavailable.

The feature transfers a requested whole-number quantity from available stock into one basket. The demonstration starts with five available notebooks and an empty basket. A successful request shows Added and updates both counts together. Invalid quantities and requests exceeding stock show specific feedback and preserve both counts. Each new submission is another request, so two submissions of one unit add two units when stock permits. This rule is represented by a browser button in Python and by successive Add rows in Excel.

The scope includes quantity validation, stock checks, visible feedback, sequential repeated requests, and identical fictional test inputs. It excludes checkout, prices, payments, customer accounts, persistent reservations, multiple products, and concurrent shoppers. Python stores one local in-memory basket. Excel calculates one editable request ledger. Neither implementation is a production commerce system, and no real customer data is required.

### 2.2 Acceptance criteria

The student approved the transfer rules in chat. The assignment requires the student to write their own observable acceptance criteria from those rules. Complete these rows personally before submission, including a normal case, invalid-input case, and failure case.

| ID | Observable criterion | Kind | How I check it |
| --- | --- | --- | --- |
| AC1 | | | |
| AC2 | | | |
| AC3 | | | |
| AC4 | | | |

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

These entries distinguish actual student messages from Codex's implementation choices. They do not assert that the student independently made the assistant's technical choices.

| # | Kind | What | Why |
| --- | --- | --- | --- |
| 1 | prompt | Student: All the instructions on what you have to do is in README.md, I have already put the setup inside report.md which contains topic and etc | Actual request to carry out this worksheet using the Python/Excel shop setup. |
| 2 | edit | Codex separated validation.py, logic.py, output.py and app.py; added HTTP regressions after review. | Makes the contract testable independently of presentation and exercises the real transport. |
| 3 | decision | Student: I like yours, replying to the proposed five-unit inventory transfer rules. | Actual approval of the feature rules, not a claim of independent acceptance-criteria authorship. |
| 4 | edit | Codex removed HTML required, bounded socket reads and rejected incomplete bodies. | Reproduced defects in findings 1 and 2; see the real diffs and retests below. |

---

## 4. Task 3 — low-code implementation

### 4.1 Platform

| | |
| --- | --- |
| Platform | Microsoft Excel, formula-only workbook |
| Plan (`free` and its name) | Not verified for installed Excel. Target option is free Excel for the web with a Microsoft account, but no free-account run is claimed. |
| Built-in AI used? (`no` / `yes`: what it generated) | no; Codex authored the workbook through its spreadsheet library; Excel Copilot was not used. |
| Export in `lowcode/` (the file names, or `none`: see `lowcode/README.md`) | basket.xlsx, formulas.tsv, README.md |

Microsoft's [free web apps page](https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web) confirms a free Excel web option. The local desktop run does not establish that this assignment's free-plan condition has been met. No purchase was made.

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
| Desktop automation initially lost keystrokes or pasted HTML instead of literal text. | Re-entered affected inputs and inspected the actual cell/formula-bar text. Replaced stale screenshots; did not count those earlier attempts. |
| Installed Excel plan unknown. | Verify the workbook in a free Excel web account before claiming compliance with the free-plan rule. |

### 4.4 Incomplete, mocked or simulated

No basket outcomes were typed in manually or mocked: Excel formulas produced the screenshot results. The UI is a request ledger instead of a click button. There is no persistence service, account isolation, checkout, concurrent stock control, or protected history. Native testing used installed Excel, not a verified free account. Creation and formatting used Codex's spreadsheet library, not manual visual-builder configuration. These differences need student and grader review; they are not presented as a fully completed free-plan workflow.

---

## 5. Task 4 — common test suite

T1–T12 were written into tests/cases.json at fd75cab and this report's table at 7d2c5f5, before implementation a82b798. Each case starts with its own state. T8 executes two separate requests. Final HTTP regressions also execute every common case and assert both feedback and state.

**Authorship:** PASS entries below are Codex's mechanical expected-versus-observed comparisons. The student still needs to inspect the evidence and assign their own verdicts, as required by the README. No response is simulated. Native Excel T1 is in lowcode-demo.png; T2 was observed at quantity 1 (Added,4,1); T3–T12 have individual lowcode-T*.png screenshots. T10 was re-entered literally after an HTML-paste attempt, and its final screenshot's formula bar shows the full hostile text. The same formulas were re-exported with corrected font/row dimensions after UI testing. No formula behavior was changed.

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

**Prompt provenance:** the student referred Codex to README.md; the following is the inherited review instruction, with Markdown formatting normalized. No separate student-written review prompt was supplied, so that assignment requirement remains outstanding. This is a same-assistant self-review, not an independent agent exchange or a restricted Plan-mode session. Tools remained capable of editing, but no edits occurred during review.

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

The assistant reproduced findings 1–4 and rejected candidates 5–6. These are technical observations, not the student's independent labels. Read the indicated locations/tests and personally replace each blank label with confirmed, plausible or unsupported. Original line references below are from baseline a82b798.

| # | Finding (short) | Area | What I opened or ran | Label | Evidence or why not |
| --- | --- | --- | --- | --- | --- |
| 1 | Required attribute prevents the blank-input contract feedback | correctness | Read generated form; checked required attribute; added blank-input HTTP regression | | code/output.py:20 at a82b798; T6; fixed at f2affd8 |
| 2 | Slow or truncated request blocks server and may transfer from partial body | failure handling | Sent declared length 20 with only quantity=1; next GET timed out; closing write side completed partial submission | | code/app.py:43 at a82b798; real timeout probe; fixed at fcae7d0; regression tests reject incomplete body and verify timeout recovery |
| 3 | Common runner misses browser and HTTP adapter behavior | testing | Opened tests/run_feature_tests.py and traced its calls | | It calls code/logic.py directly; tests/test_app.py now exercises T1–T12 through HTTP |
| 4 | Unused urlsplit import | maintainability | Searched every occurrence in code/app.py | | Only the import existed; removed in fcae7d0 |
| 5 | Negative initial inventory allegedly accepted | correctness | Executed Basket(-1,0) | | code/logic.py rejects it with Stock and basket must be nonnegative whole numbers; candidate contradicted by run |
| 6 | Hostile quantity text allegedly executes as markup | security | Executed T10 and inspected escaped output | | code/validation.py rejects hostile text; code/output.py escapes messages; both counts unchanged |

### 6.3 The first fix

**Finding:** #1

**What I changed, and why:**

Codex: Removed the required attribute so blank input reaches the shared validator and shows the same error message as Excel. Added blank-feedback and common-case HTTP regression coverage. Commit: f2affd8. The student still needs to investigate and label the finding in §6.2; this fix is not evidence of student independent review.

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

Codex: Added socket timeouts and required a complete request body before parsing or transferring stock. Added real incomplete-request, timeout-recovery and hostile-header regressions, and removed the unused import. Commit: fcae7d0. The student still needs to investigate and label the finding in §6.2; this fix is not evidence of student independent review.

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

The README reserves this threat model for the student's own judgment. Complete the four rows using the actual local Python process, browser form, editable Excel workbook, stock and basket counts described above. No student-authored threat model has been supplied yet.

| Element | For this application |
| --- | --- |
| Assets | |
| Trust boundaries | |
| Attack surfaces | |
| Likely misuse | |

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

No reliable per-phase stopwatch log was kept from the beginning. Whole-minute totals are deliberately not reconstructed. This requirement remains incomplete; the student must measure a fresh rebuild/testing exercise or disclose the missing measurements rather than invent numbers.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | Not measured | Not measured |
| Implementation | Not measured | Not measured |
| Debugging | Not measured | Not measured |
| Testing | Not measured | Not measured |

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

**Selected:**

Student input required. Choose code-based or low-code and write at least forty words explaining your selection using the measured observations above. Codex has not made this personal engineering choice for you.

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

**Decision:**

Student input required. After selecting a version in §8.3, choose Ready, Ready with conditions or Not ready and justify it in at least thirty words. Base your own decision on §5, the two fixes, and the remaining local-demo and free-plan limitations.

---

## 10. Reflection

<!-- 150–200 words written by the student without assistant drafting, as required by README §12 and §17. -->

<!-- Write your reflection below this line -->

**Next improvement:**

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
| Tool and date | Codex desktop, 2026-12-07, Asia/Almaty |
| Exact model | not displayed |
| Prompt (summary) | Codex proposed a fictional product with stock 5 and whole-number transfers; actual student response: I like yours. |
| Output I used | Implemented the approved contract in §2.3 and identical prewritten cases in tests/cases.json. Both interfaces preserve stock and basket on rejection. |
| Problems I found in it | This approval did not supply independently written acceptance criteria, student verdicts, labels, threat model, selection, release decision or reflection. Those remain outstanding. |
| Changes I made | Codex recorded approval without attributing unprovided judgments or a student-authored review prompt to the student. |
| Verification sources | Actual chat exchange; report.md §2.3 and §5; tests/cases.json at fd75cab; report test table at 7d2c5f5; implementation baseline a82b798. |

Additional actual instruction: "No you are allowed to edit report.md" authorized report editing. Review was the inherited README instruction and same-assistant response in §6.1, not a fabricated separate reviewer exchange. AI_USAGE.md discloses all authored portions.

### 11.3 Checks I am keeping as FAIL or ERROR
+
+| Check | Why it stays |
+| --- | --- |
+| L3 | Acceptance criteria must be written by the student; rules approved in chat do not replace independently authored criteria. |
+| L9 | Student finding labels are blank. Codex provided reproduction evidence for independent investigation. |
+| L10 | Both fixes and retests exist, but findings 1 and 2 have not yet been independently labelled confirmed by the student. |
+| L11 | The threat model is reserved for the student and remains blank. |
+| L13 | No reliable per-phase timings were kept. Retrospective invented numbers would be dishonest. |
+| L14 | Comparison evidence is filled, but the student has not selected an approach or written the rationale. |
+| L15 | The student has not made or justified the release decision. |
+| L16 | The reflection and next improvement must be written by the student without the assistant. |
+
+The checker currently passes L6 and L8 on text shape. That does not verify the installed Excel free plan, require a completed free-account workflow, or establish a student-written review prompt. These remain substantive requirements. The student must also independently inspect the observed results and choose verdicts. No PR, push or Teams submission has been completed.
+