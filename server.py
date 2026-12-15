"""
SuprGTM Local Web Server (Port 8000)
Supports clean extensionless URLs matching all links in the design:
  /               -> index.html
  /services       -> services.html
  /industries     -> industries.html
  /customers      -> customers.html
  /customers/*    -> customers.html
  /why-suprgtm    -> why-suprgtm.html
  /meeting-quality-> why-suprgtm.html
  /about-us       -> about-us.html
  /company        -> about-us.html
  /founders       -> founders.html
  /founder        -> founders.html
  /founding-team  -> founding-team.html
  /team           -> founding-team.html
  /book-a-call    -> book-a-call.html
  /privacy        -> privacy.html
  /terms          -> terms.html
"""
import http.server
import socketserver
import os
import urllib.parse

PORT = 8000
ROOT = os.path.dirname(os.path.abspath(__file__))

ROUTES = {
    "/": "index.html",
    "/services": "services.html",
    "/industries": "industries.html",
    "/customers": "customers.html",
    "/why-suprgtm": "why-suprgtm.html",
    "/meeting-quality": "why-suprgtm.html",
    "/about-us": "about-us.html",
    "/about": "about-us.html",
    "/company": "about-us.html",
    "/founders": "founders.html",
    "/founder": "founders.html",
    "/founding-team": "founding-team.html",
    "/team": "founding-team.html",
    "/book-a-call": "book-a-call.html",
    "/contact": "book-a-call.html",
    "/privacy": "privacy.html",
    "/terms": "terms.html",
}

class SuprGTMHandler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def do_GET(self):
        parsed = urllib.parse.urlsplit(self.path)
        clean_path = parsed.path.rstrip("/") or "/"

        if clean_path in ROUTES:
            target = "/" + ROUTES[clean_path]
            if parsed.query:
                target += "?" + parsed.query
            self.path = target
        elif clean_path.startswith("/customers/"):
            self.path = "/customers.html"
        elif "." not in os.path.basename(clean_path):
            candidate = os.path.join(ROOT, clean_path.lstrip("/") + ".html")
            if os.path.isfile(candidate):
                self.path = clean_path + ".html"

        return super().do_GET()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store, must-revalidate")
        super().end_headers()

class ReusableTCPServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

if __name__ == "__main__":
    with ReusableTCPServer(("", PORT), SuprGTMHandler) as httpd:
        print(f"SuprGTM server running at http://localhost:{PORT}")
        httpd.serve_forever()
