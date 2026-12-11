from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]


class SiteParser(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = set()
        self.urls = []
        self.h1 = 0
        self.lang = None

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "html":
            self.lang = attrs.get("lang")
        if tag == "h1":
            self.h1 += 1
        if "id" in attrs:
            assert attrs["id"] not in self.ids, f"Duplicate id: {attrs['id']}"
            self.ids.add(attrs["id"])
        for attr in ("href", "src"):
            if attr in attrs:
                self.urls.append(attrs[attr])


parser = SiteParser()
parser.feed((ROOT / "index.html").read_text(encoding="utf-8"))
assert parser.lang == "pt-BR"
assert parser.h1 == 1
for raw in parser.urls:
    url = urlsplit(raw)
    if url.scheme or url.netloc:
        continue
    if url.path:
        assert (ROOT / url.path).exists(), f"Missing local file: {raw}"
    if url.fragment and not url.path:
        assert url.fragment in parser.ids, f"Missing anchor: {raw}"
assert {"conteudo", "proposta", "encontro", "participar"} <= parser.ids
print("Site structure and local links: OK")
