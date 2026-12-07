"""Standard-library HTTP adapter for a single local demonstration basket."""
import argparse
from http.server import BaseHTTPRequestHandler, HTTPServer
from urllib.parse import parse_qs, urlsplit
from logic import Basket, add
from output import page


def make_handler():
    class Handler(BaseHTTPRequestHandler):
        state = Basket()

        def respond(self, status=200, message="Choose a quantity and add it to your basket."):
            body = page(type(self).state, message).encode()
            self.send_response(status)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Content-Length", str(len(body)))
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Security-Policy", "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'")
            self.send_header("X-Content-Type-Options", "nosniff")
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            self.respond(200 if self.path == "/" else 404)

        def do_POST(self):
            if self.path != "/add":
                self.respond(404, "Unknown action")
                return
            origin = self.headers.get("Origin")
            if origin and origin != f"http://127.0.0.1:{self.server.server_port}":
                self.respond(403, "Request origin rejected")
                return
            try:
                length = int(self.headers.get("Content-Length", "0"))
                if not 0 < length <= 2048:
                    self.respond(413, "Request body must be 1–2048 bytes")
                    return
                if self.headers.get_content_type() != "application/x-www-form-urlencoded":
                    self.respond(415, "Use a form submission")
                    return
                fields = parse_qs(self.rfile.read(length).decode("utf-8"), keep_blank_values=True, max_num_fields=4)
                if set(fields) != {"quantity"} or len(fields["quantity"]) != 1:
                    raise ValueError("Supply one quantity")
            except (ValueError, UnicodeError):
                self.respond(400, "Supply one quantity")
                return
            type(self).state, message = add(type(self).state, fields["quantity"][0])
            self.respond(message=message)
    return Handler


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8006)
    args = parser.parse_args()
    server = HTTPServer(("127.0.0.1", args.port), make_handler())
    print(f"Open http://127.0.0.1:{args.port} (Ctrl-C to stop)", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
