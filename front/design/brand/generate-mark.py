#!/usr/bin/env python3
"""Generate the Lamahat "Shamse" mark (geometry, VectorCraft batch, SVG).

The mark is an original six-fold Iranian-Islamic rosette (shamse) inspired by
classic Persian tilework and illumination: six interwoven kite petals whose
left outer edge sweeps over the neighbouring petal and curls back into a
tapered hook that kisses the neighbour's inner edge, a ray of five dots along
each petal axis, and a six-point star at the centre.

Usage:
  python3 design/brand/generate-mark.py
      writes design/brand/commands.json, design/brand/shamse.svg,
      public/brand-mark.svg and public/favicon.svg

  vectorcraft-cli run --commands design/brand/commands.json \
      --export public/brand-mark.svg --export design/brand/shamse.png --width 1024
      (re-renders the mark in VectorCraft from the same commands)

Coordinates live in a 512 x 512 artboard with the centre at (256, 256).
"""

from __future__ import annotations

import json
import math
from pathlib import Path

SIZE = 512.0
C = SIZE / 2
R = 196.0  # outer tip radius

# Petal proportions.
SHOULDER_R = 0.72 * R
SHOULDER_ANGLE = math.radians(30.0)  # shoulders sit on the bisectors between petals
INNER_TIP = 0.205 * R                 # radius where the inner V converges
STROKE = 14.5
GAP_OUTER = 22.0                      # cut on the right outer edge before the shoulder
GAP_INNER = 26.0                      # cut on the inner edge after the shoulder
HOOK_LAND = 0.60                      # where the hook tip meets the inner edge (0..1)
HOOK_BOW = 38.0                       # how far the hook bows into the neighbour interior

# Dots along each petal axis: (distance from centre, radius)
DOTS = [(152.0, 4.2), (127.0, 7.5), (100.0, 12.0), (74.0, 7.5), (57.0, 4.2)]

COLOR = "#e8b665"
FAVICON_BG = "#07090d"


def rot(vec: tuple[float, float], deg: float) -> tuple[float, float]:
    a = math.radians(deg)
    x, y = vec
    return (x * math.cos(a) - y * math.sin(a), x * math.sin(a) + y * math.cos(a))


def add(a, b):
    return (a[0] + b[0], a[1] + b[1])


def sub(a, b):
    return (a[0] - b[0], a[1] - b[1])


def mul(a, k):
    return (a[0] * k, a[1] * k)


def norm(a):
    length = math.hypot(a[0], a[1]) or 1.0
    return (a[0] / length, a[1] / length)


def to_global(angle: float, s: float, t: float) -> tuple[float, float]:
    """Petal-local (s outward along the axis, t clockwise/right) -> page."""
    u = rot((0.0, -1.0), angle)
    v = rot((1.0, 0.0), angle)
    return (C + s * u[0] + t * v[0], C + s * u[1] + t * v[1])


def cubic(p0, p1, p2, p3, t: float):
    mt = 1.0 - t
    x = mt**3 * p0[0] + 3 * mt**2 * t * p1[0] + 3 * mt * t**2 * p2[0] + t**3 * p3[0]
    y = mt**3 * p0[1] + 3 * mt**2 * t * p1[1] + 3 * mt * t**2 * p2[1] + t**3 * p3[1]
    return (x, y)


def cubic_tangent(p0, p1, p2, p3, t: float):
    mt = 1.0 - t
    x = 3 * mt**2 * (p1[0] - p0[0]) + 6 * mt * t * (p2[0] - p1[0]) + 3 * t**2 * (p3[0] - p2[0])
    y = 3 * mt**2 * (p1[1] - p0[1]) + 6 * mt * t * (p2[1] - p1[1]) + 3 * t**2 * (p3[1] - p2[1])
    return (x, y)


def fmt(p):
    return f"{p[0]:.2f} {p[1]:.2f}"


def r2(p):
    return (round(p[0], 2), round(p[1], 2))


def polyline_d(points) -> str:
    return "M " + " L ".join(fmt(p) for p in points)


def polygon_d(points) -> str:
    return polyline_d(points) + " Z"


def circle_d(cx: float, cy: float, r: float) -> str:
    return f"M {cx - r:.2f} {cy:.2f} a {r} {r} 0 1 0 {2 * r} 0 a {r} {r} 0 1 0 {-2 * r} 0 Z"


def center_star(outer: float = 14.5, inner: float = 5.4, points: int = 6):
    coords = []
    for i in range(points * 2):
        r = outer if i % 2 == 0 else inner
        a = math.radians(-90.0 + i * 180.0 / points)
        coords.append((C + r * math.cos(a), C + r * math.sin(a)))
    return coords


def petal_shapes(angle: float):
    """Return (strokes, fills, dots) for one petal at the given axis angle."""
    s_sh = SHOULDER_R * math.cos(SHOULDER_ANGLE)
    t_sh = SHOULDER_R * math.sin(SHOULDER_ANGLE)

    tip = to_global(angle, R, 0.0)
    sh_r = to_global(angle, s_sh, t_sh)
    sh_l = to_global(angle, s_sh, -t_sh)
    inner = to_global(angle, INNER_TIP, 0.0)

    # Inner V: straight arms from just below each shoulder to the inner tip.
    left_dir = norm(sub(inner, sh_l))
    right_dir = norm(sub(inner, sh_r))
    left_start = add(sh_l, mul(left_dir, GAP_INNER))
    right_start = add(sh_r, mul(right_dir, GAP_INNER))
    inner_v = [left_start, inner, right_start]

    # Outer arch: right edge (cut before the shoulder) -> tip -> left shoulder.
    edge_len = math.hypot(tip[0] - sh_r[0], tip[1] - sh_r[1])
    right_cut = add(sh_r, mul(sub(tip, sh_r), GAP_OUTER / edge_len))
    arch = [right_cut, tip, sh_l]

    # Hook ribbon: in the left neighbour's frame (angle - 60), leaving its
    # right shoulder tangent to our outer edge, arcing over the dotted ray and
    # landing on the neighbour's inner edge with a sharp tip.
    n_angle = angle - 60.0
    q0 = to_global(n_angle, s_sh, t_sh)
    n_inner = to_global(n_angle, INNER_TIP, 0.0)
    q3 = to_global(
        n_angle,
        s_sh + (INNER_TIP - s_sh) * HOOK_LAND,
        t_sh * (1.0 - HOOK_LAND),
    )

    start_dir = norm(sub(sh_l, tip))       # direction of our left outer edge
    end_dir = norm(sub(n_inner, q0))       # neighbour's inner edge direction

    # Bow the hook into the neighbour's interior (towards its dotted ray) so a
    # slender white leaf opens between the hook and the inner edge. The
    # neighbour's interior lies on the -t side of its right inner edge.
    v_n = (math.cos(math.radians(n_angle)), math.sin(math.radians(n_angle)))
    perp = (-end_dir[1], end_dir[0])
    if perp[0] * -v_n[0] + perp[1] * -v_n[1] < 0:
        perp = (-perp[0], -perp[1])
    c1 = add(q0, mul(start_dir, 24.0))
    c2 = add(add(q3, mul(end_dir, -30.0)), mul(perp, HOOK_BOW))

    # Extend the ribbon slightly backwards along its start tangent so it merges
    # seamlessly with the outer edge stroke.
    t0 = norm(cubic_tangent(q0, c1, c2, q3, 0.0))
    q0_ext = sub(q0, mul(t0, 6.0))

    n = 16
    left_side = []
    right_side = []
    for i in range(n + 1):
        u = i / n
        if i == 0:
            pt = q0_ext
            tan = t0
            half = STROKE / 2
        else:
            pt = cubic(q0, c1, c2, q3, u)
            tan = norm(cubic_tangent(q0, c1, c2, q3, u))
            half = (STROKE / 2) * max(0.0, 1.0 - u**1.45) ** 0.95
        normal = (-tan[1], tan[0])
        left_side.append(r2(add(pt, mul(normal, half))))
        right_side.append(r2(sub(pt, mul(normal, half))))
    hook = left_side + list(reversed(right_side))

    dots = [(to_global(angle, s, 0.0), r) for s, r in DOTS]
    return [inner_v, arch], [hook], dots


def mark_shapes():
    """Return {"strokes": [[pts...]], "fills": [[pts...]], "circles": [(p, r)]}."""
    strokes, fills, circles = [], [], []
    for k in range(6):
        petal_strokes, petal_fills, petal_dots = petal_shapes(60.0 * k)
        strokes.extend(petal_strokes)
        fills.extend(petal_fills)
        circles.extend(petal_dots)
    fills.append(center_star())
    return {"strokes": strokes, "fills": fills, "circles": circles}


def build_commands() -> list[dict]:
    """VectorCraft headless batch that draws the mark."""
    steps: list[dict] = [
        {
            "command": "file.new",
            "params": {
                "width": SIZE,
                "height": SIZE,
                "units": "Pixels",
                "backgroundContents": "transparent",
                "name": "lamahat-shamse",
            },
        }
    ]
    shapes = mark_shapes()
    for pts in shapes["strokes"]:
        steps.append({"command": "path.create", "params": {"d": polyline_d(pts), "closed": False}})
        steps.append({"command": "paint.setFill", "params": {"none": True}})
        steps.append({"command": "paint.setStroke", "params": {"color": COLOR}})
        steps.append(
            {
                "command": "stroke.set",
                "params": {"weight": STROKE, "cap": "butt", "join": "miter", "miterLimit": 12},
            }
        )
    for pts in shapes["fills"]:
        steps.append({"command": "path.create", "params": {"d": polygon_d(pts), "closed": True}})
        steps.append({"command": "paint.setStroke", "params": {"none": True}})
        steps.append({"command": "paint.setFill", "params": {"color": COLOR}})
    for (cx, cy), r in shapes["circles"]:
        steps.append({"command": "path.create", "params": {"d": circle_d(cx, cy, r), "closed": True}})
        steps.append({"command": "paint.setStroke", "params": {"none": True}})
        steps.append({"command": "paint.setFill", "params": {"color": COLOR}})
    return steps


def mark_svg_group(shapes, color: str = COLOR, decimals: int = 1) -> str:
    """Standalone SVG group markup of the mark (VectorCraft coordinates)."""

    def f(v):
        s = f"{v:.{decimals}f}"
        return s.rstrip("0").rstrip(".") if "." in s else s

    def pts_str(points):
        return " ".join(f"{f(x)},{f(y)}" for x, y in points)

    out = []
    for pts in shapes["strokes"]:
        out.append(
            f'<polyline points="{pts_str(pts)}" fill="none" stroke="{color}" '
            f'stroke-width="{f(STROKE)}" stroke-miterlimit="12"/>'
        )
    for pts in shapes["fills"]:
        out.append(f'<polygon points="{pts_str(pts)}" fill="{color}"/>')
    for (cx, cy), r in shapes["circles"]:
        out.append(f'<circle cx="{f(cx)}" cy="{f(cy)}" r="{f(r)}" fill="{color}"/>')
    return "\n    ".join(out)


def brand_svg(shapes) -> str:
    group = mark_svg_group(shapes)
    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        f'<svg xmlns="http://www.w3.org/2000/svg" width="{int(SIZE)}" height="{int(SIZE)}" '
        f'viewBox="0 0 {int(SIZE)} {int(SIZE)}" role="img" aria-label="Lamahat shamse">\n'
        f"  <g>\n    {group}\n  </g>\n</svg>\n"
    )


def favicon_svg(shapes) -> str:
    # Fit the mark (radius ~R + stroke/2) inside a 64 x 64 rounded tile.
    extent = R + STROKE / 2
    scale = 27.0 / extent
    group = mark_svg_group(shapes, color=COLOR, decimals=2)
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">\n'
        f'  <rect width="64" height="64" rx="14" fill="{FAVICON_BG}"/>\n'
        f'  <g transform="translate(32 32) scale({scale:.5f}) translate({-C} {-C})">\n'
        f"    {group}\n"
        "  </g>\n</svg>\n"
    )


if __name__ == "__main__":
    here = Path(__file__).resolve().parent
    repo = here.parent.parent
    shapes = mark_shapes()

    commands = build_commands()
    (here / "commands.json").write_text(json.dumps(commands, indent=1), encoding="utf-8")

    # VectorCraft renders the canonical public SVG; the same shapes also let us
    # write the favicon without a second source of truth.
    (here / "shamse.svg").write_text(brand_svg(shapes), encoding="utf-8")
    (repo / "public" / "brand-mark.svg").write_text(brand_svg(shapes), encoding="utf-8")
    (repo / "public" / "favicon.svg").write_text(favicon_svg(shapes), encoding="utf-8")
    print(
        f"wrote {len(commands)} VectorCraft steps, brand-mark.svg and favicon.svg "
        f"({len(shapes['strokes'])} strokes, {len(shapes['fills'])} fills, {len(shapes['circles'])} dots)"
    )
