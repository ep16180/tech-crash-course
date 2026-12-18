#!/usr/bin/env python3
"""build-test.py — build the harness page.

Copies ../index.html to test/test.html and appends test/harness.js as one
extra BARE <script> block just before </body> (falls back to end of file).
The harness logs PASS/FAIL lines into <pre id="TESTRESULTS">.

Run (from the project dir, after `python3 build.py`):
    python3 test/build-test.py
Then:
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" \
      --headless=new --disable-gpu --no-first-run \
      --user-data-dir=$(mktemp -d) --virtual-time-budget=30000 \
      --dump-dom file://<project>/test/test.html
and regex-extract the TESTRESULTS block. ALWAYS use a FRESH --user-data-dir
per run (localStorage isolation).
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
PROJECT = os.path.dirname(HERE)
INDEX = os.path.join(PROJECT, "index.html")
HARNESS = os.path.join(HERE, "harness.js")
OUT = os.path.join(HERE, "test.html")


def main():
    if not os.path.isfile(INDEX):
        sys.stderr.write("build-test.py: %s missing — run `python3 build.py` first.\n" % INDEX)
        return 1
    if not os.path.isfile(HARNESS):
        sys.stderr.write("build-test.py: %s missing.\n" % HARNESS)
        return 1
    with open(INDEX, "r", encoding="utf-8") as f:
        html = f.read()
    with open(HARNESS, "r", encoding="utf-8") as f:
        harness = f.read()
    if "</script" in harness.lower():
        sys.stderr.write("WARNING: harness.js contains a literal '</script' sequence.\n")
    block = "<script>\n" + harness + "\n</script>\n"
    low = html.lower()
    idx = low.rfind("</body>")
    if idx == -1:
        html = html + "\n" + block
    else:
        html = html[:idx] + block + html[idx:]
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)
    print("build-test.py: wrote %s (harness appended)." % OUT)
    return 0


if __name__ == "__main__":
    sys.exit(main())