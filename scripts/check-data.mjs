// Validates everything in /data so a typo can't take the site down.
// Runs automatically before every build (`npm run build`), or by hand: `npm run check`.
import fs from "node:fs";
import path from "node:path";

const dir = path.join(process.cwd(), "data");
const errors = [];
const err = (m) => errors.push(m);
const read = (...p) => {
  const file = path.join(dir, ...p);
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"));
  } catch (e) {
    err(`${path.relative(process.cwd(), file)}: ${e.message}`);
    return null;
  }
};

const sports = read("sports.json") ?? [];
const schools = read("schools.json") ?? [];
const players = read("players.json") ?? [];
const sportIds = new Set(sports.map((s) => s.id));
const schoolIds = new Set();
const playerIds = new Set();

for (const s of schools) {
  if (schoolIds.has(s.id)) err(`schools.json: duplicate school id "${s.id}"`);
  schoolIds.add(s.id);
  if (!/^#[0-9a-f]{6}$/i.test(s.color ?? "")) err(`schools.json: "${s.id}" needs a color like #B7242C`);
  if (s.logo && !fs.existsSync(path.join(process.cwd(), "public", s.logo))) err(`schools.json: "${s.id}" logo file not found at public${s.logo}`);
}

const isUrl = (v) => {
  try {
    return ["http:", "https:"].includes(new URL(v).protocol);
  } catch {
    return false;
  }
};

for (const p of players) {
  if (!p.id || !/^[a-z0-9-]+$/.test(p.id)) err(`players.json: bad id "${p.id}" (lowercase letters, numbers, dashes)`);
  if (playerIds.has(p.id)) err(`players.json: duplicate player id "${p.id}"`);
  playerIds.add(p.id);
  if (!p.name) err(`players.json: "${p.id}" is missing a name`);
  if (!p.position) err(`players.json: "${p.id}" is missing a position`);
  if (p.school && !schoolIds.has(p.school)) err(`players.json: "${p.id}" has unknown school "${p.school}" (add it to schools.json)`);
  for (const h of p.highlights ?? []) {
    if (!isUrl(h.url)) err(`players.json: "${p.id}" has a highlight with an invalid url: ${h.url}`);
  }
  for (const [k, v] of Object.entries(p.links ?? {})) {
    if (!isUrl(v)) err(`players.json: "${p.id}" link "${k}" is not a full https:// url`);
  }
}

const rankingDir = path.join(dir, "rankings");
const rankingIds = new Set();
for (const f of fs.readdirSync(rankingDir).filter((f) => f.endsWith(".json"))) {
  const r = read("rankings", f);
  if (!r) continue;
  const where = `rankings/${f}`;
  if (r.id !== f.replace(/\.json$/, "")) err(`${where}: "id" must match the file name (${f.replace(/\.json$/, "")})`);
  if (rankingIds.has(r.id)) err(`${where}: duplicate ranking id`);
  rankingIds.add(r.id);
  if (!r.title) err(`${where}: missing title`);
  if (!sportIds.has(r.sport)) err(`${where}: unknown sport "${r.sport}" (add it to sports.json)`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(r.updated ?? "")) err(`${where}: "updated" must look like 2026-12-12`);
  const seen = new Set();
  (r.entries ?? []).forEach((e, i) => {
    const id = typeof e === "string" ? e : e.player;
    if (!playerIds.has(id)) err(`${where}: entry #${i + 1} "${id}" isn't in players.json`);
    if (seen.has(id)) err(`${where}: "${id}" is listed twice`);
    seen.add(id);
  });
  for (const id of r.previous ?? []) if (!playerIds.has(id)) err(`${where}: previous list has unknown player "${id}"`);
}

if (errors.length) {
  console.error(`\nData check failed (${errors.length}):\n` + errors.map((e) => `  - ${e}`).join("\n") + "\n");
  process.exit(1);
}
console.log(`Data OK: ${players.length} players, ${schools.length} schools, ${rankingIds.size} rankings.`);
