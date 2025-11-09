import streetPool from "../address/data/street_name.json" assert { type: "json" };
import { pick, randint } from "../utils/random";

export function street(): { name: string; number: number } {
  const category = pick(Object.keys(streetPool));
  // @ts-ignore
  const name: string = pick(streetPool[category]);
  return { name, number: randint(1, 200) };
}
