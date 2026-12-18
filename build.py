#!/usr/bin/env python3
"""build.py — CS Crash Course assembler (python3 stdlib only).

Reads src/engine.html and replaces the four inject markers:
    <!-- @INJECT content-week1 -->
    <!-- @INJECT content-week2 -->
    <!-- @INJECT terminal -->
    <!-- @INJECT engine -->
each with that source file wrapped in its OWN BARE <script>...</script> tag
(no attributes — check-site.sh extracts only attribute-less script bodies).

Fixed load order: content-week1, content-week2, terminal, engine.
Writes index.html (the deliverable). Idempotent: the only way index.html
changes is running `python3 build.py` from the project directory.

Missing source files produce a LOUD warning and a placeholder script block
that appends nothing — the page must still boot (the engine shows a visible
"content problem" note). NEVER hand-edit index.html.
"""

import os
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, "src")
OUT = os.path.join(HERE, "index.html")

# (marker name, source filename) in FIXED load order
SOURCES = [
    ("content-week1", "content-week1.js"),
    ("content-week2", "content-week2.js"),
    ("terminal", "terminal.js"),
    ("engine", "engine.js"),
]

PLACEHOLDER = (
    "/* PLACEHOLDER: {name} — source file was missing at build time.\n"
    "   This block intentionally appends nothing. Run `python3 build.py`\n"
    "   after adding src/{filename}. */"
)


def loud(msg):
    sys.stderr.write("\n".join([
        "",
        "!" * 72,
        "!! " + msg,
        "!" * 72,
        "",
    ]) + "\n")


def wrap_script(body):
    return "<script>\n" + body + "\n</script>"


def main():
    template_path = os.path.join(SRC, "engine.html")
    if not os.path.isfile(template_path):
        loud("FATAL: src/engine.html is missing — cannot build. Aborting.")
        return 1
    with open(template_path, "r", encoding="utf-8") as f:
        html = f.read()

    missing = []
    for marker, filename in SOURCES:
        tag = "<!-- @INJECT %s -->" % marker
        if tag not in html:
            loud("FATAL: src/engine.html is missing the inject marker '%s'. Aborting." % tag)
            return 1
        path = os.path.join(SRC, filename)
        if os.path.isfile(path):
            with open(path, "r", encoding="utf-8") as f:
                body = f.read()
            if "</script" in body.lower():
                loud("WARNING: src/%s contains a literal '</script' sequence — "
                     "this will break the assembled page. Fix the source file." % filename)
            block = wrap_script(body)
        else:
            missing.append(filename)
            loud("MISSING SOURCE: src/%s not found — injecting an EMPTY placeholder. "
                 "The site will boot, but %s content will be absent." % (filename, marker))
            block = wrap_script(PLACEHOLDER.format(name=marker, filename=filename))
        html = html.replace(tag, block)

    with open(OUT, "w", encoding="utf-8") as f:
        f.write(html)

    if missing:
        loud("BUILD COMPLETED WITH MISSING CONTENT: %s. "
             "index.html was written but is INCOMPLETE until the content workers' "
             "files exist and you re-run `python3 build.py`." % ", ".join(missing))
    else:
        print("build.py: wrote index.html (all 4 sources injected, in order: %s)."
              % ", ".join(f for _, f in SOURCES))
    return 0


if __name__ == "__main__":
    sys.exit(main())