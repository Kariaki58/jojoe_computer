#!/usr/bin/env python3
"""
Builds public/og.png — the 1200x630 social share card.

Why a script and not next/og: the ImageResponse renderer's native image encoder
fails in this environment, so the card is generated once, ahead of time, and
committed as a static asset. Re-run after changing brand copy:

    python3 scripts/build-og-image.py

Pipeline: hand-authored PDF (text + shapes) -> sips (rasterise) -> ffmpeg
(composite the logo mark). No third-party Python packages required.
"""

import os
import subprocess
import sys
import tempfile

W, H = 1200, 630
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "public", "og.png")
MARK = os.path.join(ROOT, "public", "logo-mark.png")

HEADLINE = ["Technology That", "Just Works."]
SUBLINE = "Computer repairs, upgrades, software, networking, and IT support."
FOOTLINE = "110 Aba Road, Garrison, Port Harcourt \267 0706 171 1126"


def esc(text: str) -> str:
    return text.replace("\\", r"\\").replace("(", r"\(").replace(")", r"\)")


def text_op(x, y, size, font, color, content, char_spacing=0.0):
    return (
        f"BT /{font} {size} Tf {char_spacing} Tc {color} rg "
        f"1 0 0 1 {x} {y} Tm ({esc(content)}) Tj ET\n"
    )


def build_content() -> str:
    ops = []
    # Background
    ops.append(f"0.031 0.031 0.039 rg 0 0 {W} {H} re f\n")

    # Accent rule across the top edge
    ops.append(f"0.059 0.384 0.996 rg 0 {H - 5} {W} 5 re f\n")

    ops.append(text_op(156, 512, 32, "Helvetica-Bold", "1 1 1", "JoJoe"))
    ops.append(
        text_op(
            157, 490, 13, "Helvetica", "0.55 0.55 0.58", "COMPUTER SERVICES", 2.4
        )
    )

    # Headline
    ops.append(text_op(78, 300, 86, "Helvetica-Bold", "1 1 1", HEADLINE[0]))
    ops.append(text_op(78, 208, 86, "Helvetica-Bold", "1 1 1", HEADLINE[1]))

    # Supporting line
    ops.append(text_op(80, 156, 25, "Helvetica", "0.62 0.62 0.65", SUBLINE))

    # Divider + address line
    ops.append(f"0.16 0.16 0.18 rg 80 108 {W - 160} 1 re f\n")
    ops.append("0.059 0.384 0.996 rg 80 68 9 9 re f\n")
    ops.append(text_op(104, 67, 21, "Helvetica", "0.72 0.72 0.75", FOOTLINE))

    return "".join(ops)


def build_pdf(path: str) -> None:
    content = build_content().encode("latin-1")

    objects = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        (
            f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {W} {H}] "
            f"/Resources << /Font << /Helvetica 5 0 R /Helvetica-Bold 6 0 R >> >> "
            f"/Contents 4 0 R >>"
        ).encode("latin-1"),
        b"<< /Length " + str(len(content)).encode() + b" >>\nstream\n" + content + b"\nendstream",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>",
        b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>",
    ]

    out = bytearray(b"%PDF-1.4\n")
    offsets = []
    for index, body in enumerate(objects, start=1):
        offsets.append(len(out))
        out += f"{index} 0 obj\n".encode() + body + b"\nendobj\n"

    xref_at = len(out)
    out += f"xref\n0 {len(objects) + 1}\n".encode()
    out += b"0000000000 65535 f \n"
    for offset in offsets:
        out += f"{offset:010d} 00000 n \n".encode()
    out += (
        f"trailer\n<< /Size {len(objects) + 1} /Root 1 0 R >>\n"
        f"startxref\n{xref_at}\n%%EOF\n"
    ).encode()

    with open(path, "wb") as handle:
        handle.write(bytes(out))


def run(*args: str) -> None:
    result = subprocess.run(args, capture_output=True)
    if result.returncode != 0:
        sys.exit(
            f"command failed: {' '.join(args)}\n{result.stderr.decode(errors='replace')}"
        )


def main() -> None:
    with tempfile.TemporaryDirectory() as tmp:
        pdf = os.path.join(tmp, "og.pdf")
        flat = os.path.join(tmp, "og-flat.png")

        build_pdf(pdf)
        run("sips", "-s", "format", "png", pdf, "--out", flat)
        run(
            "ffmpeg", "-v", "error", "-y",
            "-i", flat,
            "-i", MARK,
            "-filter_complex",
            "[1:v]scale=-1:58[mark];[0:v][mark]overlay=80:88",
            "-frames:v", "1",
            OUT,
        )

    print(f"wrote {OUT}")


if __name__ == "__main__":
    main()
