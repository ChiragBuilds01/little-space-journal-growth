export type Palette = { background: string; surface: string; text: string; mutedText: string; primary: string; accent: string };

export const DEFAULT_PALETTE: Palette = {
  background: "#F7F3EC", surface: "#EDE5DA", text: "#493F36", mutedText: "#817568", primary: "#87917A", accent: "#D6BFA9",
};

function hslToHex(h: number, s: number, l: number): string {
  s /= 100; l /= 100;
  const k = (n: number) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n: number) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return "#" + [f(0), f(8), f(4)].map((x) => Math.round(x * 255).toString(16).padStart(2, "0")).join("").toUpperCase();
}

/** Warm, soft palettes: a muted hue for primary, an analogous/complementary accent, near-neutral backgrounds. */
export function generatePalette(rand: () => number = Math.random): Palette {
  const base = Math.floor(rand() * 360);
  const warm = 30 + Math.floor(rand() * 20);
  const accentHue = (base + (rand() > 0.5 ? 150 : 40)) % 360;
  return {
    background: hslToHex(warm, 35 + rand() * 15, 95),
    surface: hslToHex(warm, 25 + rand() * 10, 89),
    text: hslToHex(warm, 12, 24),
    mutedText: hslToHex(warm, 9, 44),
    primary: hslToHex(base, 12 + rand() * 18, 50),
    accent: hslToHex(accentHue, 28 + rand() * 20, 76),
  };
}

function lum(hex: string): number {
  const v = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * (v[0] ?? 0) + 0.7152 * (v[1] ?? 0) + 0.0722 * (v[2] ?? 0);
}
export function contrast(a: string, b: string): number {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return ((x ?? 0) + 0.05) / ((y ?? 0) + 0.05);
}
export const rating = (r: number) => (r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA Large" : "Fail");
