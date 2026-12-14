import { readdir, readFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import path from "node:path";

const ignored = new Set([".git", "node_modules", "dist", "artifacts"]);
const errors = [];
const warnings = [];
const jsonFiles = [];
const jsFiles = [];
const jsonByPath = new Map();

async function walk(dir) {
  let entries;
  try { entries = await readdir(dir, { withFileTypes: true }); }
  catch { return; }

  for (const entry of entries) {
    if (ignored.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await walk(full);
    else if (entry.isFile()) {
      if (entry.name.endsWith(".json")) jsonFiles.push(full);
      if (entry.name.endsWith(".js") || entry.name.endsWith(".mjs")) jsFiles.push(full);
    }
  }
}

await walk(".");
for (const file of jsonFiles) {
  try {
    const parsed = JSON.parse(await readFile(file, "utf8"));
    jsonByPath.set(file.replaceAll("\\", "/"), parsed);
  } catch (error) {
    errors.push(file + ": " + error.message);
  }
}
for (const file of jsFiles) {
  const result = spawnSync(process.execPath, ["--check", file], { encoding: "utf8" });
  if (result.status !== 0) errors.push(file + ": " + (result.stderr || result.stdout));
}

const fail = (message) => errors.push(message);
const bpManifest = jsonByPath.get("Behavior_Pack/manifest.json");
const rpManifest = jsonByPath.get("Resource_Pack/manifest.json");
if (!bpManifest) fail("Behavior_Pack/manifest.json is missing.");
if (!rpManifest) fail("Resource_Pack/manifest.json is missing.");
if (bpManifest && rpManifest) {
  const rpUuid = rpManifest.header?.uuid;
  const linksRp = (bpManifest.dependencies || []).some((dependency) => dependency.uuid === rpUuid);
  if (!linksRp) fail("Behavior Pack manifest does not depend on the Resource Pack UUID.");
}

const itemIds = new Set();
for (const [file, json] of jsonByPath) {
  if (file.startsWith("Behavior_Pack/items/")) {
    const id = json["minecraft:item"]?.description?.identifier;
    if (id) itemIds.add(id);
  }
}

const geometryIds = new Set();
for (const [file, json] of jsonByPath) {
  if (!file.endsWith(".geo.json")) continue;
  for (const geometry of json["minecraft:geometry"] || []) {
    if (geometry.description?.identifier) geometryIds.add(geometry.description.identifier);
  }
}

for (const [file, json] of jsonByPath) {
  if (!file.startsWith("Resource_Pack/attachables/")) continue;
  const description = json["minecraft:attachable"]?.description;
  if (!description?.identifier) {
    fail(file + ": attachable identifier is missing.");
    continue;
  }
  if (!itemIds.has(description.identifier)) {
    fail(file + ": no Behavior Pack item is registered for " + description.identifier + ".");
  }
  for (const geometryId of Object.values(description.geometry || {})) {
    if (!geometryIds.has(geometryId)) fail(file + ": geometry " + geometryId + " does not exist.");
  }
  for (const texturePath of Object.values(description.textures || {})) {
    const textureFile = "Resource_Pack/" + texturePath + ".png";
    try { await readFile(textureFile); }
    catch { warnings.push(file + ": texture is not yet present at " + textureFile + "."); }
  }
}

for (const [file, json] of jsonByPath) {
  if (!file.startsWith("Resource_Pack/entity/")) continue;
  const description = json["minecraft:client_entity"]?.description;
  if (!description?.identifier) {
    fail(file + ": client entity identifier is missing.");
    continue;
  }
  for (const geometryId of Object.values(description.geometry || {})) {
    if (!geometryIds.has(geometryId)) fail(file + ": geometry " + geometryId + " does not exist.");
  }
  if (description.enable_attachables !== true) {
    warnings.push(file + ": enable_attachables is not true; item-slot attachments may not render.");
  }
}

for (const [file, json] of jsonByPath) {
  if (!file.startsWith("Behavior_Pack/entities/")) continue;
  const entity = json["minecraft:entity"];
  const entityId = entity?.description?.identifier;
  if (!entityId) {
    fail(file + ": behavior entity identifier is missing.");
    continue;
  }
  const clientExists = [...jsonByPath.values()].some((candidate) =>
    candidate["minecraft:client_entity"]?.description?.identifier === entityId
  );
  if (!clientExists) fail(file + ": no matching Resource Pack client entity for " + entityId + ".");
  const equipmentTable = entity.components?.["minecraft:equipment"]?.table;
  if (equipmentTable && !jsonByPath.has("Behavior_Pack/" + equipmentTable)) {
    fail(file + ": equipment table " + equipmentTable + " does not exist.");
  }
}

if (errors.length) {
  console.error("Validation failed:");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}
console.log("Validation passed: " + jsonFiles.length + " JSON file(s), " + jsFiles.length + " JavaScript file(s).");
for (const warning of [...new Set(warnings)]) console.warn("WARNING: " + warning);
console.log("Note: source validation does not prove Minecraft runtime compatibility.");
