import { pickRegion } from "./pickers.js";
import { street } from "./street.js";
import { formatAddress } from "./format.js";

type AddressOptions = {
  lang?: "id" | "en"; // default "id"
};

export function getRandomAddress({ lang = "id" }: AddressOptions = {}) {
  const { province, reg, dist, vill } = pickRegion();
  const s = street();
  return formatAddress(province, reg, dist, vill, s.name, s.number, lang);
}
