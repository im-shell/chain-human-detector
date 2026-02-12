export function scoreAddress(history: any): number {
  // Placeholder scoring heuristic:
  // - Base 50
  // - Boost for diverse interactions
  // - Penalties for very young accounts or unusual gaps (simplified)
  let score = 50;
  const interactions = history?.history ?? [];
  const diversity = new Set(interactions.map((e: any) => e.to)).size;
  score += Math.min(diversity * 2, 20);
  // Simple dummy age heuristic
  const ageBlocks = (history?.history?.length ?? 0);
  score += Math.max(0, Math.min(ageBlocks, 20) - 5);
  return Math.max(0, Math.min(100, score));
}
