export type Vec3 = [number, number, number];

/** Circumradius of the unit-edge icosahedron used below (sqrt(1 + phi^2)). */
export const ICO_RADIUS = 1.902;

/** Points sampled along every edge of an icosahedron (edge length 2). */
export function buildIcosahedronPoints(perEdge: number): Vec3[] {
  const phi = (1 + Math.sqrt(5)) / 2;
  const verts: Vec3[] = [];
  for (const a of [-1, 1]) {
    for (const b of [-phi, phi]) verts.push([0, a, b], [a, b, 0], [b, 0, a]);
  }

  const pts: Vec3[] = [];
  for (let i = 0; i < verts.length; i++) {
    for (let j = i + 1; j < verts.length; j++) {
      const a = verts[i], b = verts[j];
      if (Math.abs(Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) - 2) > 0.01) continue;
      for (let k = 0; k <= perEdge; k++) {
        const f = k / perEdge;
        pts.push([a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]);
      }
    }
  }
  return pts;
}
