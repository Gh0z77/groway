export const cl = x => (x < 0 ? 0 : x > 1 ? 1 : x);
export const ss = x => x * x * (3 - 2 * x);
export const sg = (v, a, b) => ss(cl((v - a) / (b - a)));
export const lerp = (a, b, t) => a + (b - a) * t;
export const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
export const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;
export const LOW = (navigator.hardwareConcurrency || 4) <= 4 || (navigator.deviceMemory || 8) <= 3;
