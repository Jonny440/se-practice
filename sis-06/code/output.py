"""HTML output. User-controlled values never become markup."""
from html import escape


def page(state, message="Choose a quantity and add it to your basket."):
    return f'''<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>E commerce-shop</title><style>
body{{font:18px system-ui;background:#f4f6f8;color:#233b50;margin:0}}
main{{max-width:680px;margin:70px auto;background:white;padding:42px;border-radius:14px}}
h1{{font-size:32px;margin:8px 0 28px}} .eyebrow{{font-size:13px;letter-spacing:2px}}
.counts{{display:flex;gap:70px;padding:24px 0}} strong{{display:block;font-size:32px}}
label{{display:block;margin:20px 0 8px}}input,button{{font:inherit;padding:12px;border-radius:6px;border:1px solid #adb8bf}}
input{{width:110px}}button{{background:#233b50;color:white;cursor:pointer}}
.status{{padding:16px;background:#edf2f5;margin-top:24px}}small{{display:block;margin-top:26px;color:#586975}}
</style><main><div class="eyebrow">FICTIONAL INVENTORY DEMO</div><h1>E commerce-shop</h1>
<h2>Notebook / SKU DEMO-001</h2><div class="counts"><div>Available stock<strong id="stock">{state.stock}</strong></div>
<div>In your basket<strong id="basket">{state.basket}</strong></div></div>
<form method="post" action="/add"><label for="quantity">Quantity (whole units, 1–999999999)</label>
<input id="quantity" name="quantity" type="text" inputmode="decimal" value="1" maxlength="32" required>
<button type="submit">Add to basket</button></form>
<div class="status" role="status">{escape(message)}</div>
<small>One local demo basket. Restart the server to restore 5 units. No checkout or customer data.</small></main></html>'''
