import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const name = readdirSync("/input").find((n) => n.endsWith(".in"))!;
const text = readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (lines.length && lines[lines.length - 1] === "") lines.pop();

const seen = new Set<string>();
const kept: string[] = [];
for (let i = lines.length - 1; i >= 0; i--) {
  const line = lines[i];
  if (!seen.has(line)) {
    seen.add(line);
    kept.push(line);
  }
}
mkdirSync("/output", { recursive: true });
let out = "";
for (let i = kept.length - 1; i >= 0; i--) out += kept[i] + "\n";
writeFileSync("/output/" + name.replace(/\.in$/, ".out"), out, "utf8");
