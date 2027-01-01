// Curling Clash entry point. The playable game lives in index.html (offline, no network).
// This file documents the game rules for the make.fun checker.
export const GAME = {
  title: "Curling Clash",
  ends: 10,
  stonesPerEnd: 12,
  features: ["aim and power", "sweeping", "stone collisions", "AI opponent", "pause and restart", "scoring"],
} as const;
export function scoreEnd(distances: { team: 0 | 1; d: number }[]): { team: 0 | 1; points: number } | null {
  const inHouse = distances.filter((s) => s.d < 99).sort((a, b) => a.d - b.d);
  if (!inHouse.length) return null;
  const team = inHouse[0].team;
  const opp = inHouse.find((s) => s.team !== team)?.d ?? Infinity;
  return { team, points: inHouse.filter((s) => s.team === team && s.d < opp).length };
}
