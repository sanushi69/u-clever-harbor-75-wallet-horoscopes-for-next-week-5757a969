#!/usr/bin/env python3
"""Wallet Horoscopes for Next Week — entry 2 (total reset).

Writes one line, at most 20 words: next week's horoscope for a crypto
wallet, judged by a tired degen for the funniest line that still rings
painfully true.

Angle (totally different from entry 1's compulsive app-checking): the
degen flex inverted — being early is the ultimate brag, except this
time the wallet was early to a coin that was already dead, and it
still dresses the loss up as conviction.
"""

import os

LINE = "Next week your wallet will be early to a coin that died in March, and still call it conviction."
OUT = "/output/entry.txt"


def validate(line: str) -> list:
    words = line.split()
    assert 1 <= len(words) <= 20, f"line must be 1-20 words, got {len(words)}"
    assert 1 <= len(line) <= 140, f"line must be 1-140 chars, got {len(line)}"
    assert line.strip() == line and line, "line must not be blank or padded"
    return words


def main() -> None:
    words = validate(LINE)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        f.write(LINE)
    # Read back and verify the file holds exactly the line, byte for byte.
    with open(OUT, "rb") as f:
        on_disk = f.read()
    assert on_disk == LINE.encode("utf-8"), "written bytes differ from the line"
    print(f"wrote {len(words)} words, {len(on_disk)} bytes to {OUT}")


if __name__ == "__main__":
    main()
