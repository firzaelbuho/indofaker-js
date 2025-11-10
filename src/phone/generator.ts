import operatorsRaw from "../phone/data/operators.json" with { type: "json" };
import { pick, randint } from "../utils/random.js";
import type { Operator, Provider } from "./types.js";

const operators: Operator[] = (operatorsRaw as any[]).map(o => ({
  id: o.id,
  name: o.name,
  prefixes: o.prefixes
}));

function pickLength(): 11 | 12 | 13 {
  const r = Math.random() * 100;
  if (r < 60) return 12;
  if (r < 90) return 11;
  return 13;
}

function randDigits(n: number): string {
  let s = "";
  for (let i = 0; i < n; i++) s += String(randint(0, 9));
  return s;
}

function resolveOperator(provider: Provider): Operator[] {
  if (provider === "all") return operators;
  return operators.filter(o => o.id === provider);
}

type PhoneOptions = {
  provider?: Provider;
  format?: "local" | "intl";
};

export function getRandomPhone({ provider = "all", format = "local" }: PhoneOptions = {}): string {
  const pool = resolveOperator(provider);
  const op = pick(pool);
  const prefix = pick(op.prefixes);
  const total = pickLength();
  const tail = randDigits(Math.max(0, total - prefix.length));

  const raw = prefix + tail; // "0878xxxx"

  return format === "local"
    ? raw
    : "+62" + raw.slice(1);
}

export function listProviders(): Provider[] {
  return ["all", "telkomsel", "xl", "indosat", "tri", "smartfren"];
}
