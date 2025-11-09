export type Province = { id: string; name: string };
export type Regency  = { id: string; province_id: string; name: string; type: "kab" | "kota" };
export type District = { id: string; regency_id: string; name: string };
export type Village  = { id: string; district_id: string; name: string; type: "desa" | "kelurahan" };
