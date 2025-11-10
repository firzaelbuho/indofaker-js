import { randint } from "../utils/random.js";
import type { Ethnicity, Gender } from "./types.js";

const ethnicityWeights: [Exclude<Ethnicity, "random">, number][] = [
  ["common",   20],
  ["jawa",     30],
  ["sunda",    15],
  ["batak",     8],
  ["minang",    8],
  ["bugis",     5],
  ["bali",      4],
  ["papua",     4],
  ["tionghoa",  4],
  ["arab",      2]
];

const genderWeights: [Gender, number][] = [
  ["male",   50],
  ["female", 50]
];

function weightedPick<T extends string>(set: [T, number][]): T {
  const total = set.reduce((a, x) => a + x[1], 0);
  let r = randint(1, total);
  for (const [v, w] of set) {
    if ((r -= w) <= 0) return v;
  }
  return set[set.length - 1][0];
}

export function pickEthnicity(e?: Ethnicity): Exclude<Ethnicity, "random"> {
  if (!e || e === "random") return weightedPick(ethnicityWeights);
  return e;
}

export function pickGender(g?: Gender): Gender {
  if (!g) return weightedPick(genderWeights);
  return g;
}
