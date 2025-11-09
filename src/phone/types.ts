export type Provider =
  | "all"
  | "telkomsel"
  | "xl"
  | "indosat"
  | "tri"
  | "smartfren";

export type Operator = {
  id: Exclude<Provider, "all">;
  name: string;
  prefixes: string[];
};
