"""HTTP regression tests against temporary instances of our local application."""
import http.client
import json
from pathlib import Path
import sys
import threading
import unittest
from urllib.parse import urlencode
from http.server import HTTPServer

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "code"))
from app import make_handler
from logic import Basket
from output import page


class HttpTests(unittest.TestCase):
    def setUp(self):
        self.handler = make_handler()
        self.handler.log_message = lambda *args: None
        self.server = HTTPServer(("127.0.0.1", 0), self.handler)
        self.thread = threading.Thread(target=self.server.serve_forever, daemon=True)
        self.thread.start()

    def tearDown(self):
        self.server.shutdown()
        self.server.server_close()
        self.thread.join()

    def request(self, body, headers=None):
        connection = http.client.HTTPConnection("127.0.0.1", self.server.server_port, timeout=3)
        try:
            connection.request("POST", "/add", body, headers or {"Content-Type": "application/x-www-form-urlencoded"})
            response = connection.getresponse()
            return response.status, response.read().decode()
        finally:
            connection.close()

    def test_blank_input_reaches_contract_feedback(self):
        self.assertNotIn(' required', page(Basket()))
        status, html = self.request("quantity=")
        self.assertEqual(status, 200)
        self.assertIn("Choose a positive whole number", html)
        self.assertEqual(self.handler.state, Basket())

    def test_common_cases_through_http(self):
        for case in json.loads((ROOT / "tests/cases.json").read_text()):
            with self.subTest(case=case["id"]):
                self.handler.state = Basket(case["stock"], case["basket"])
                for raw, expected in zip(case["quantities"], case["expected"]):
                    status, html = self.request(urlencode({"quantity": raw}))
                    self.assertEqual(status, 200)
                    self.assertIn(expected[0], html)
                    self.assertEqual(self.handler.state, Basket(expected[1], expected[2]))
                    self.assertIn(f'id="stock">{expected[1]}<', html)
                    self.assertIn(f'id="basket">{expected[2]}<', html)


if __name__ == "__main__":
    unittest.main()
