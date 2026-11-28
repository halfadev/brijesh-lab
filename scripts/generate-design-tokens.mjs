import { readFile, writeFile } from "node:fs/promises";

const source = new URL("../visual-language-kit/tokens.json", import.meta.url);
const target = new URL("../app/design-tokens.css", import.meta.url);
const tokens = JSON.parse(await readFile(source, "utf8"));
const declarations = Object.entries(tokens).flatMap(([group, values]) =>
  Object.entries(values).map(([name, value]) => `  --${group}-${name}: ${value};`),
);
const css = [
  "/* Generated from visual-language-kit/tokens.json by npm run design:tokens. */",
  ":root {",
  ...declarations,
  "}",
  "",
].join("\n");

if (process.argv.includes("--check")) {
  const current = await readFile(target, "utf8").catch(() => "");
  if (current !== css) {
    console.error("Design tokens differ from the generated stylesheet. Run npm run design:tokens.");
    process.exitCode = 1;
  }
} else {
  await writeFile(target, css);
}
