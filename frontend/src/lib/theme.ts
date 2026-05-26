/* ═══════════════════════════════════════════════════════
   NEXUS AI CRM — Theme Constants
   Centralized chart colors, gradient helpers, and
   reusable Recharts styling tokens.
   ═══════════════════════════════════════════════════════ */

// ─── Chart palette (mirrors CSS --chart-* vars) ─────────
export const CHART_COLORS = {
  primary: "hsl(234 89% 74%)",    // --chart-1  indigo
  teal: "hsl(173 80% 50%)",       // --chart-2  teal
  violet: "hsl(258 90% 66%)",     // --chart-3  violet
  amber: "hsl(43 96% 56%)",       // --chart-4  amber
  rose: "hsl(339 90% 55%)",       // --chart-5  rose
} as const;

export const CHART_COLORS_ARRAY = Object.values(CHART_COLORS);

// ─── Recharts axis / grid styling ───────────────────────
export const AXIS_STYLE = {
  fontSize: 10,
  fill: "hsl(217 19% 50%)",
} as const;

export const GRID_COLOR = "hsl(224 30% 14%)";

export const AXIS_PROPS = {
  axisLine: false,
  tickLine: false,
  tick: AXIS_STYLE,
} as const;

// ─── Gradient factory for area fills ────────────────────
export function areaGradientId(name: string) {
  return `gradient-area-${name}`;
}

export function areaGradientDef(
  name: string,
  color: string,
  topOpacity = 0.3,
  bottomOpacity = 0,
) {
  return { id: areaGradientId(name), color, topOpacity, bottomOpacity };
}

// ─── Active dot styling ─────────────────────────────────
export function activeDotStyle(color: string) {
  return {
    r: 4,
    fill: color,
    stroke: "hsl(228 50% 6%)",
    strokeWidth: 2,
  };
}

// ─── Background color (for active dot strokes etc.) ─────
export const BG_COLOR = "hsl(228 50% 6%)";
