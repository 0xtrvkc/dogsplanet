/** How long a stretch of road is, and how wide. */
export const CHUNK = 30, ROAD = 7.4;
/** The land beside the road: flat where houses stand, then soft hills. It meets itself at both ends of a stretch. */
export const land = (x, z, k = 1) => { const a = Math.max(0, Math.abs(x) - 3.9), e = Math.min(1, a / 1.6), f = Math.max(0, Math.abs(x) - 13), t = z / CHUNK * 2 * Math.PI; return -.05 + e * e * (3 - 2 * e) * (.1 + .05 * Math.sin(t * 2 + x)) * k + k * Math.min(1, f / 22) * (2.2 + 1.5 * Math.sin(x * .13 + 1) + .9 * Math.sin(t + x * .21) + .5 * Math.sin(t * 2 - x * .1)) * (f > 0 ? 1 : 0); };
