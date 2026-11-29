#!/usr/bin/env python3
"""Bundle index.html, CSS and JS into assessors-desk-single-file.html."""
import pathlib, re

root = pathlib.Path(__file__).parent
read = lambda p: (root / p).read_text(encoding="utf-8")
html = read("index.html")
html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', lambda m: "<style>\n" + read(m[1]) + "</style>", html)
html = re.sub(r'<script src="([^"]+)"></script>', lambda m: "<script>\n" + read(m[1]).replace("</script", "<\\/script") + "</script>", html)
(root / "assessors-desk-single-file.html").write_text(html, encoding="utf-8")
