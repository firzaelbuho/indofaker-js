export type Gender = "male" | "female";

export type Ethnicity =
  | "common"
  | "jawa"
  | "sunda"
  | "batak"
  | "minang"
  | "bugis"
  | "bali"
  | "papua"
  | "tionghoa"
  | "arab"
  | "random";

export type NamePartType = "first" | "middle" | "last";

export type NameEntry = {
  name: string;
  gender: Gender | "all";
  ethnicity: Ethnicity | "all";
  type: NamePartType;
};
