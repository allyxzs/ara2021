// ARA 2021 3D Printed House Planner core: transparent weighted scoring.
export const AGENT = "ara2021";
export const PORT = 20210;
export const VERSION = "1.0.0";
export const DATE = "2026-12-18";
export const FIELDS = [{"key": "wall_length_m", "max": 120, "weight": 20, "sign": 1}, {"key": "wall_height_m", "max": 4, "weight": 20, "sign": 1}, {"key": "layer_height_mm", "max": 50, "weight": 25, "sign": 1}, {"key": "print_speed_m_min", "max": 12, "weight": 35, "sign": 1}] as const;
export const DCOEF = [4, 0, 0, 0, 0, 0.055]; // base, a, b, c, d, a*b
export const DEMO_ITEMS: any[] = [{"name": "Studio house shell", "wall_length_m": 64, "wall_height_m": 2.8, "layer_height_mm": 25, "print_speed_m_min": 7}, {"name": "Duplex shell", "wall_length_m": 110, "wall_height_m": 3.2, "layer_height_mm": 30, "print_speed_m_min": 8}, {"name": "Garden wall and studio", "wall_length_m": 48, "wall_height_m": 2.4, "layer_height_mm": 20, "print_speed_m_min": 6}, {"name": "Rural clinic shell", "wall_length_m": 92, "wall_height_m": 3.0, "layer_height_mm": 28, "print_speed_m_min": 7.5}, {"name": "School block shell", "wall_length_m": 118, "wall_height_m": 3.4, "layer_height_mm": 35, "print_speed_m_min": 9}];
const round1 = (v: number): number => Math.round(v * 10) / 10;
const level = (s: number): string => (s >= 75 ? "strong" : s >= 55 ? "steady" : "review");
export function analyze(items: any): any {
  if (!Array.isArray(items) || items.length === 0) throw new Error("items must be a non-empty list");
  const rows = items.map((it: any) => {
    if (!it || typeof it.name !== "string" || !it.name.trim()) throw new Error("item name is required");
    const vals: number[] = []; let score = 0; const flags: string[] = [];
    for (const f of FIELDS) {
      const v = it[f.key];
      if (typeof v !== "number" || !Number.isFinite(v) || v < 0) throw new Error("field " + f.key + " must be a finite number >= 0");
      vals.push(v);
      const r = Math.min(v / f.max, 1);
      score += f.weight * (f.sign > 0 ? r : 1 - r);
      if (f.sign < 0 && v > 0.75 * f.max) flags.push("watch:" + f.key);
    }
    score = round1(score);
    if (score < 45) flags.push("review");
    if (score >= 80) flags.push("strong");
    const derived = round1(DCOEF[0] + DCOEF[1]*vals[0] + DCOEF[2]*vals[1] + DCOEF[3]*vals[2] + DCOEF[4]*vals[3] + DCOEF[5]*vals[0]*vals[1]);
    return { name: it.name, score, level: level(score), derived, flags };
  });
  const best = rows.reduce((a: any, b: any) => (b.score > a.score ? b : a), rows[0]);
  return { agent: AGENT, date: DATE, items: rows, summary: {
    count: rows.length,
    average: round1(rows.reduce((s: number, r: any) => s + r.score, 0) / rows.length),
    best: best.name,
    caution: rows.filter((r: any) => r.score < 55 || r.flags.length).length,
    total_derived: round1(rows.reduce((s: number, r: any) => s + r.derived, 0)),
  } };
}
export const demo = (): any => analyze(DEMO_ITEMS);
