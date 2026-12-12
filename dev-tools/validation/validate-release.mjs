// Read-only manifest and translation syntax validation; never runs generators.
import { readFile, readdir } from "node:fs/promises";
import { resolve, relative, isAbsolute, extname } from "node:path";
import { execFileSync } from "node:child_process";

const root = process.cwd();
const manifest = JSON.parse(await readFile("module.json", "utf8"));
if (!manifest.id || !manifest.version) throw new Error("Missing module identity/version");
const inside = (path) => {
  const resolved = resolve(root, path);
  const rel = relative(root, resolved);
  if (rel === ".." || rel.startsWith("..\\") || rel.startsWith("../") || isAbsolute(rel)) throw new Error(`Invalid module resource: ${path}`);
  return resolved;
};
let jsonCount = 1;
for (const directory of ["compendium", "lang"]) {
  for (const file of await readdir(directory)) {
    if (!file.endsWith(".json")) continue;
    JSON.parse(await readFile(inside(`${directory}/${file}`), "utf8"));
    jsonCount++;
  }
}
for (const language of manifest.languages ?? []) JSON.parse(await readFile(inside(language.path), "utf8"));
for (const path of [...(manifest.scripts ?? []), ...(manifest.esmodules ?? []), ...(manifest.styles ?? [])]) {
  await readFile(inside(path));
  if ([".js", ".mjs"].includes(extname(path))) execFileSync(process.execPath, ["--check", inside(path)], { stdio: "pipe" });
}
console.log(`OK: ${manifest.id} ${manifest.version}; ${jsonCount} JSON files; declared resources and entry-point syntax valid.`);
