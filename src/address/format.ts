import { randint } from "../utils/random.js";
import type { Province, Regency, District, Village } from "./types.js";

function postalCode(): string {
  return String(randint(10000, 99999));
}

export function formatAddress(
  province: Province,
  reg: Regency,
  dist: District,
  vill: Village,
  streetName: string,
  no: number,
  lang: "id" | "en"
): string {
  const rt = String(randint(1, 12)).padStart(2, "0");
  const rw = String(randint(1, 12)).padStart(2, "0");
  const kodepos = postalCode();

  // --- English Format (your requested format) ---
  if (lang === "en") {
    const village =
      vill.type === "desa"
        ? `${vill.name} Village`
        : `${vill.name} Sub-district`;

    const district = `${dist.name} District`;

    const regency =
      reg.type === "kab"
        ? `${reg.name} Regency`
        : `${reg.name} City`;

    const provinceName = `${province.name} Province`;

    return `${no} ${streetName} St, ${village}, ${district}, ${regency}, ${provinceName}, ${kodepos}`;
  }

  // --- Indonesian Format (default) ---
  const villageID = vill.type === "desa" ? `Desa ${vill.name}` : `Kel. ${vill.name}`;
  const districtID =
    province.id === "91" || province.id === "94"
      ? `Distrik ${dist.name}`
      : `Kec. ${dist.name}`;
  const regencyID = reg.type === "kab" ? `Kab. ${reg.name}` : `Kota ${reg.name}`;

  return `Jl. ${streetName} No. ${no}, RT ${rt}/RW ${rw}, ${villageID}, ${districtID}, ${regencyID}, ${province.name}, ${kodepos}`;
}
