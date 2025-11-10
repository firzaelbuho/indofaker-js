import { getRandomName } from "../name/index.js";

import { randint, pick } from "../utils/random.js";

type EmailOptions = {
  domain?: string; // default: gmail.com
};

export function getRandomEmail({ domain = "gmail.com" }: EmailOptions = {}): string {
  // ambil nama full dari module name
  const full = getRandomName();
  const parts = full.split(/\s+/);

  // gabungkan kata jadi username
  // 50% underscore, 50% langsung sambung
  const joiner = Math.random() < 0.5 ? "" : "_";
  let username = parts.join(joiner).toLowerCase();

  // kemungkinan tambah angka 0–4 digit (tapi hanya 40% kasus)
  if (Math.random() < 0.4) {
    const digitCount = randint(1, 4); // 1–4 digit
    let digits = "";
    for (let i = 0; i < digitCount; i++) digits += String(randint(0, 9));
    username += digits;
  }

  return `${username}@${domain}`;
}
