// Small deterministic helpers for drawing plan-view plant symbols and contour lines.
// Everything here is pure so server and client renders match exactly.

const r2 = (n: number) => Math.round(n * 100) / 100;

/** Scalloped circle: the standard plan symbol for a tree or shrub canopy. */
export function scallopPath(cx: number, cy: number, r: number, bumps = 9, depth = 0.12): string {
  const step = (Math.PI * 2) / bumps;
  let d = "";
  for (let i = 0; i < bumps; i++) {
    const a0 = i * step;
    const a1 = (i + 1) * step;
    const x0 = cx + r * Math.cos(a0);
    const y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1);
    const y1 = cy + r * Math.sin(a1);
    const am = (a0 + a1) / 2;
    const rc = r * (1 + depth * 2.2);
    const qx = cx + rc * Math.cos(am);
    const qy = cy + rc * Math.sin(am);
    if (i === 0) d += `M${r2(x0)} ${r2(y0)}`;
    d += ` Q${r2(qx)} ${r2(qy)} ${r2(x1)} ${r2(y1)}`;
  }
  return d + "Z";
}

/** Branch lines radiating from a tree's trunk point. */
export function branchPath(cx: number, cy: number, r: number, count = 7, rotate = 0.3): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = rotate + (i * Math.PI * 2) / count;
    const x = cx + r * 0.72 * Math.cos(a);
    const y = cy + r * 0.72 * Math.sin(a);
    d += `M${r2(cx)} ${r2(cy)}L${r2(x)} ${r2(y)}`;
  }
  return d;
}

/** Fern / sedge burst: short strokes radiating from a point. */
export function burstPath(cx: number, cy: number, r: number, count = 10, rotate = 0): string {
  let d = "";
  for (let i = 0; i < count; i++) {
    const a = rotate + (i * Math.PI * 2) / count;
    const x0 = cx + r * 0.25 * Math.cos(a);
    const y0 = cy + r * 0.25 * Math.sin(a);
    const x1 = cx + r * Math.cos(a);
    const y1 = cy + r * Math.sin(a);
    d += `M${r2(x0)} ${r2(y0)}L${r2(x1)} ${r2(y1)}`;
  }
  return d;
}

/** Closed wobbly loop, used for contour lines and organic bed outlines. */
export function blobPath(cx: number, cy: number, rx: number, ry: number, seed = 1, wobble = 0.08, points = 48): string {
  const pts: [number, number][] = [];
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2;
    const k =
      1 +
      wobble * Math.sin(a * 3 + seed) +
      wobble * 0.6 * Math.sin(a * 5 + seed * 1.7) +
      wobble * 0.3 * Math.cos(a * 2 + seed * 0.4);
    pts.push([cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]);
  }
  // Catmull-Rom to cubic Bezier for a smooth closed curve
  let d = `M${r2(pts[0][0])} ${r2(pts[0][1])}`;
  for (let i = 0; i < points; i++) {
    const p0 = pts[(i - 1 + points) % points];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % points];
    const p3 = pts[(i + 2) % points];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${r2(c1x)} ${r2(c1y)} ${r2(c2x)} ${r2(c2y)} ${r2(p2[0])} ${r2(p2[1])}`;
  }
  return d + "Z";
}

/** Point and tangent angle (degrees) on a cubic Bezier at t. */
export function bezierAt(
  p0: [number, number],
  p1: [number, number],
  p2: [number, number],
  p3: [number, number],
  t: number,
): { x: number; y: number; angle: number } {
  const u = 1 - t;
  const x = u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0];
  const y = u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1];
  const dx = 3 * u * u * (p1[0] - p0[0]) + 6 * u * t * (p2[0] - p1[0]) + 3 * t * t * (p3[0] - p2[0]);
  const dy = 3 * u * u * (p1[1] - p0[1]) + 6 * u * t * (p2[1] - p1[1]) + 3 * t * t * (p3[1] - p2[1]);
  return { x: r2(x), y: r2(y), angle: r2((Math.atan2(dy, dx) * 180) / Math.PI) };
}
