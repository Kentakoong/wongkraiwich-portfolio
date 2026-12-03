/**
 * Displacement map for a rounded-rect glass lens.
 *
 * Each pixel stores where the backdrop should be sampled from, as an offset
 * in the red (x) and green (y) channels around a neutral 128. Inside the
 * bezel band the offset points inward along the surface normal, strongest at
 * the rim, so the edge of the glass bends what sits behind it. The flat
 * middle stays neutral and just shows the (blurred) backdrop.
 *
 * Technique: an SDF for a rounded box gives distance and normal per pixel,
 * the same idea used in shader-based glass. Written for this site.
 */
export function createDisplacementMap(
  width: number,
  height: number,
  radius: number,
  bezel: number
): string | null {
  const w = Math.max(1, Math.round(width));
  const h = Math.max(1, Math.round(height));
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const image = ctx.createImageData(w, h);
  const data = image.data;
  const r = Math.min(radius, w / 2, h / 2);
  const hx = w / 2 - r;
  const hy = h / 2 - r;
  const band = Math.max(1, Math.min(bezel, w / 2, h / 2));

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      // Position relative to the centre
      const px = x + 0.5 - w / 2;
      const py = y + 0.5 - h / 2;
      const qx = Math.abs(px) - hx;
      const qy = Math.abs(py) - hy;

      // Signed distance to the rounded edge (negative inside)
      const ox = Math.max(qx, 0);
      const oy = Math.max(qy, 0);
      const outside = Math.hypot(ox, oy);
      const dist = outside + Math.min(Math.max(qx, qy), 0) - r;

      // Outward normal from the SDF gradient
      let nx = 0;
      let ny = 0;
      if (qx > 0 && qy > 0) {
        nx = (ox / (outside || 1)) * Math.sign(px);
        ny = (oy / (outside || 1)) * Math.sign(py);
      } else if (qx > qy) {
        nx = Math.sign(px);
      } else {
        ny = Math.sign(py);
      }

      // 0 at the rim, 1 where the bezel meets the flat top
      const t = Math.min(Math.max(-dist / band, 0), 1);
      // Convex lens profile: steep at the rim, flat in the middle
      const strength = (1 - t) ** 2.2;

      const i = (y * w + x) * 4;
      data[i] = 128 - nx * strength * 127; // sample inward → bend
      data[i + 1] = 128 - ny * strength * 127;
      data[i + 2] = 128;
      data[i + 3] = 255;
    }
  }

  ctx.putImageData(image, 0, 0);
  return canvas.toDataURL();
}

/** SVG filters in backdrop-filter only render in Chromium. */
export function supportsBackdropSvgFilter(): boolean {
  if (typeof navigator === "undefined") return false;
  const brands = (
    navigator as Navigator & {
      userAgentData?: { brands?: Array<{ brand: string }> };
    }
  ).userAgentData?.brands;
  return Boolean(brands?.some((b) => /Chromium|Chrome|Edge/.test(b.brand)));
}
