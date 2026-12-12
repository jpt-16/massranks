import fs from "node:fs";
import path from "node:path";
import { cache } from "react";
import type {
  Player,
  Ranking,
  RankingFile,
  RankedPlayer,
  School,
  Site,
  Sport,
} from "./types";

const dataDir = path.join(process.cwd(), "data");

function readJson<T>(...parts: string[]): T {
  return JSON.parse(fs.readFileSync(path.join(dataDir, ...parts), "utf8")) as T;
}

export const getSite = cache(() => readJson<Site>("site.json"));
export const getSports = cache(() => readJson<Sport[]>("sports.json"));
export const getSchools = cache(() => readJson<School[]>("schools.json"));
export const getPlayers = cache(() => readJson<Player[]>("players.json"));

export const getSchoolMap = cache(
  () => new Map(getSchools().map((s) => [s.id, s])),
);
export const getPlayerMap = cache(
  () => new Map(getPlayers().map((p) => [p.id, p])),
);

export const getRankings = cache((): Ranking[] => {
  const dir = path.join(dataDir, "rankings");
  const players = getPlayerMap();
  const schools = getSchoolMap();

  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".json"))
    .map((f) => readJson<RankingFile>("rankings", f))
    .map((file) => {
      const prev = file.previous;
      const entries: RankedPlayer[] = file.entries.map((raw, i) => {
        const input = typeof raw === "string" ? { player: raw } : raw;
        const player = players.get(input.player);
        if (!player) throw new Error(`${file.id}: unknown player "${input.player}"`);
        let movement: RankedPlayer["movement"] = null;
        if (prev) {
          const was = prev.indexOf(player.id);
          movement = was === -1 ? "new" : was - i;
        }
        return {
          rank: i + 1,
          movement,
          note: input.note,
          player,
          school: player.school ? (schools.get(player.school) ?? null) : null,
        };
      });
      const { previous: _previous, entries: _entries, ...meta } = file;
      return { ...meta, entries };
    })
    .sort((a, b) => b.updated.localeCompare(a.updated) || a.id.localeCompare(b.id));
});

export function getRanking(id: string) {
  return getRankings().find((r) => r.id === id);
}

export function getPlayer(id: string) {
  return getPlayerMap().get(id);
}

/** Every list a player appears on, with their rank on it. */
export function getAppearances(playerId: string) {
  return getRankings().flatMap((r) => {
    const hit = r.entries.find((e) => e.player.id === playerId);
    return hit ? [{ ranking: r, rank: hit.rank, movement: hit.movement }] : [];
  });
}

export function rankingName(r: Pick<Ranking, "title" | "label" | "classYear">) {
  return [r.title, r.classYear ? `Class of ${r.classYear}` : null, r.label]
    .filter(Boolean)
    .join(" · ");
}

export function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00`).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
