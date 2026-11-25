"""Build the single-file app: inlines data.js and app.js into shell.html -> index.html.

Usage: python3 build.py
"""
from pathlib import Path

here = Path(__file__).parent
shell = (here / "shell.html").read_text()
out = shell.replace("/*DATA*/", (here / "data.js").read_text()).replace("/*APP*/", (here / "app.js").read_text())
(here / "index.html").write_text(out)
print(f"Wrote index.html ({len(out):,} bytes)")
