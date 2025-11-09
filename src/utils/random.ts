export function pick<T>(arr: T[]): T {
  if (arr.length === 0) {
    throw new Error("pick() called on empty array");
  }
  return arr[Math.floor(Math.random() * arr.length)]!;
}

export function randint(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
