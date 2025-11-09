import { pickEthnicity, pickGender } from "./pickers";
import type { NameEntry, Ethnicity, Gender } from "./types";
import { pick, randint } from "../utils/random";

import commonRaw   from "./data/common.json"   assert { type: "json" };
import jawaRaw     from "./data/jawa.json"     assert { type: "json" };
import sundaRaw    from "./data/sunda.json"    assert { type: "json" };
import batakRaw    from "./data/batak.json"    assert { type: "json" };
import minangRaw   from "./data/minang.json"   assert { type: "json" };
import bugisRaw    from "./data/bugis.json"    assert { type: "json" };
import baliRaw     from "./data/bali.json"     assert { type: "json" };
import papuaRaw    from "./data/papua.json"    assert { type: "json" };
import tionghoaRaw from "./data/tionghoa.json" assert { type: "json" };
import arabRaw     from "./data/arab.json"     assert { type: "json" };

const pools: Record<Exclude<Ethnicity, "random">, NameEntry[]> = {
  common:   commonRaw   as NameEntry[],
  jawa:     jawaRaw     as NameEntry[],
  sunda:    sundaRaw    as NameEntry[],
  batak:    batakRaw    as NameEntry[],
  minang:   minangRaw   as NameEntry[],
  bugis:    bugisRaw    as NameEntry[],
  bali:     baliRaw     as NameEntry[],
  papua:    papuaRaw    as NameEntry[],
  tionghoa: tionghoaRaw as NameEntry[],
  arab:     arabRaw     as NameEntry[],
};

type NameOptions = {
  gender?: Gender;
  ethnicity?: Ethnicity; // default: "random"
};

export function getRandomName({ gender, ethnicity }: NameOptions = {}): string {
  const eth = pickEthnicity(ethnicity);
  const gen = pickGender(gender);

  const pool = pools[eth].filter(x => x.gender === gen || x.gender === "all");
  const first  = pool.filter(x => x.type === "first");
  const middle = pool.filter(x => x.type === "middle");
  const last   = pool.filter(x => x.type === "last");

  if (first.length === 0) {
    throw new Error(`No FIRST name available for ethnicity=${eth}, gender=${gen}`);
  }

  // aturan per-suku
  switch (eth) {
    case "batak": {
      // wajib marga (last)
      const f = pick(first).name;
      const l = last.length ? pick(last).name : fallbackLastFromCommon();
      return `${f} ${l}`;
    }
    case "tionghoa": {
      // prefer first + surname; kalau surname kosong → 1 kata
      const f = pick(first).name;
      if (last.length) {
        const l = pick(last).name;
        return `${f} ${l}`;
      }
      return f;
    }
    case "minang": {
      // dominan 2 kata; kadang 3 kata
      const f = pick(first).name;
      if (middle.length && randint(1, 100) <= 80) {
        const m = pick(middle).name;
        return `${f} ${m}`;
      }
      // fallback 1 kata jika middle kosong
      return f;
    }
    default: {
      // umum: 1–3 kata, dengan distribusi 5/40/40/10/5, tapi tanpa memaksa last
      const len = weightedNameLength();
      const f = pick(first).name;
      if (len === 1 || (middle.length === 0 && last.length === 0)) return f;

      if (len === 2) {
        if (middle.length) return `${f} ${pick(middle).name}`;
        if (last.length)   return `${f} ${pick(last).name}`;
        return f;
      }

      // len >= 3
      const parts = [f];
      if (middle.length) parts.push(pick(middle).name);
      if (last.length)   parts.push(pick(last).name);
      if (parts.length === 1 && (middle.length || last.length)) {
        parts.push(middle.length ? pick(middle).name : pick(last).name);
      }
      return parts.join(" ");
    }
  }

  function fallbackLastFromCommon(): string {
    const commons = pools.common.filter(x => x.type === "last");
    if (!commons.length) throw new Error("No common last-name fallback available");
    return pick(commons).name;
  }

  function weightedNameLength(): 1 | 2 | 3 | 4 | 5 {
    const table: [1 | 2 | 3 | 4 | 5, number][] = [
      [1, 5],
      [2, 40],
      [3, 40],
      [4, 10],
      [5, 5]
    ];
    const total = table.reduce((a, [, w]) => a + w, 0);
    let r = randint(1, total);
    for (const [v, w] of table) {
      if ((r -= w) <= 0) return v;
    }
    return 2;
  }
}
