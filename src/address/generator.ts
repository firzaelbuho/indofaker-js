import { pickRegion } from "./pickers";
import { street } from "./street";
import { formatAddress } from "./format";

type AddressOptions = {
  lang?: "id" | "en"; // default "id"
};

export function getRandomAddress({ lang = "id" }: AddressOptions = {}) {
  const { province, reg, dist, vill } = pickRegion();
  const s = street();
  return formatAddress(province, reg, dist, vill, s.name, s.number, lang);
}
