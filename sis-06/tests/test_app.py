"""HTTP regression tests against temporary instances of our local application."""
import http.client
import json
import socket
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

    def test_incomplete_body_never_changes_stock(self):
        with socket.create_connection(self.server.server_address, timeout=3) as client:
            client.sendall(b"POST /add HTTP/1.0\r\nContent-Type: application/x-www-form-urlencoded\r\nContent-Length: 20\r\n\r\nquantity=1")
            client.shutdown(socket.SHUT_WR)
            self.assertIn(b"400", client.recv(4096))
        self.assertEqual(self.handler.state, Basket())

    def test_slow_body_expires_and_server_recovers(self):
        self.handler.request_timeout = 0.1
        with socket.create_connection(self.server.server_address, timeout=3) as client:
            client.sendall(b"POST /add HTTP/1.0\r\nContent-Type: application/x-www-form-urlencoded\r\nContent-Length: 20\r\n\r\nquantity=1")
            self.assertIn(b"408", client.recv(4096))
        self.assertEqual(self.handler.state, Basket())
        status, html = self.request("quantity=1")
        self.assertEqual(status, 200)
        self.assertIn("Added", html)
        self.assertEqual(self.handler.state, Basket(4, 1))

    def test_hostile_http_requests_preserve_state(self):
        for body, headers, expected in (
            ("quantity=1", {"Content-Type": "text/plain"}, 415),
            ("x" * 2049, {"Content-Type": "application/x-www-form-urlencoded"}, 413),
            ("quantity=1&quantity=1", {"Content-Type": "application/x-www-form-urlencoded"}, 400),
            ("quantity=1", {"Content-Type": "application/x-www-form-urlencoded", "Origin": "https://example.invalid"}, 403),
        ):
            with self.subTest(status=expected):
                status, html = self.request(body, headers)
                self.assertEqual(status, expected)
                self.assertEqual(self.handler.state, Basket())


if __name__ == "__main__":
    unittest.main()
