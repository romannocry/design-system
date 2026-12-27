import { readFileSync, writeFileSync } from "node:fs";
const tokens = JSON.parse(readFileSync(new URL("../src/tokens/tokens.json", import.meta.url)));
const lines = Object.entries(tokens).flatMap(([group, values]) =>
  Object.entries(values).map(([name, value]) => `  --ds-${group}-${name}: ${value};`));
writeFileSync(new URL("../src/tokens/tokens.css", import.meta.url), `:root {\n${lines.join("\n")}\n}\n`);
