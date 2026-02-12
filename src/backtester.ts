export function backtest(scores: number[]): { hitRate: number } {
  // Placeholder backtester: assume random alignment; real implementation would compare to historical ground truth
  if (!scores.length) return { hitRate: 0 };
  // naive placeholder: 0.5 hit rate
  return { hitRate: 0.5 };
}
