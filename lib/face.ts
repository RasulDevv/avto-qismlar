export function euclideanDistance(a: number[], b: number[]) {
  if (a.length !== b.length) return Infinity;
  let sum = 0;
  for (let i = 0; i < a.length; i++) {
    const d = a[i] - b[i];
    sum += d * d;
  }
  return Math.sqrt(sum);
}

export function isFaceMatch(a: number[], b: number[], threshold = 0.55) {
  return euclideanDistance(a, b) <= threshold;
}
