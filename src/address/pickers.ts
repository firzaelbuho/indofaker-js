import provincesRaw from "../address/data/provinces.json" assert { type: "json" };
import regenciesRaw from "../address/data/regencies.json" assert { type: "json" };
import districtsRaw from "../address/data/districts.json" assert { type: "json" };
import villagesRaw from "../address/data/villages.json" assert { type: "json" };

import { pick } from "../utils/random";
import type { Province, Regency, District, Village } from "./types";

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
