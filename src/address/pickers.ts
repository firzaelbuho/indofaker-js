import provincesRaw from "./data/provinces.json" with { type: "json" };;
import regenciesRaw from "./data/regencies.json" with { type: "json" };;
import districtsRaw from "./data/districts.json" with { type: "json" };;
import villagesRaw from "./data/villages.json" with { type: "json" };;

import { pick } from "../utils/random.js";
import type { Province, Regency, District, Village } from "./types.js";

export const provinces = provincesRaw as Province[];
export const regencies = regenciesRaw as Regency[];
export const districts = districtsRaw as District[];
export const villages  = villagesRaw  as Village[];

export function pickRegion() {
  const province = pick(provinces);
  const reg = pick(regencies.filter(r => r.province_id === province.id));
  const dist = pick(districts.filter(d => d.regency_id === reg.id));
  const vill = pick(villages.filter(v => v.district_id === dist.id));
  return { province, reg, dist, vill };
}
