import type { Metadata } from "next";
import { PlayerBrowser, type BrowserPlayer } from "@/components/PlayerBrowser";
import { getAppearances, getPlayers, getSchoolMap, rankingName } from "@/lib/data";

export const metadata: Metadata = {
  title: "Players",
  description: "Search every ranked Massachusetts high school football player by name, school, position and class, with highlights.",
  alternates: { canonical: "/players" },
};

export default function PlayersPage() {
  const schools = getSchoolMap();
  const players: BrowserPlayer[] = getPlayers()
    .map((p) => {
      const ranks = getAppearances(p.id).map((a) => ({ label: rankingName(a.ranking), rank: a.rank }));
      const school = p.school ? schools.get(p.school) : undefined;
      return {
        id: p.id,
        name: p.name,
        position: p.position,
        classYear: p.classYear,
        school: school?.name,
        color: school?.color,
        hasFilm: p.highlights.length > 0,
        ranks,
        best: ranks.length ? Math.min(...ranks.map((r) => r.rank)) : 999,
      };
    })
    .sort((a, b) => a.best - b.best || a.name.localeCompare(b.name))
    .map(({ best: _best, ...p }) => p);

  return (
    <div className="wrap page">
      <header className="page__head">
        <h1>Players</h1>
        <p className="muted">Everyone who has been ranked, best rank first.</p>
      </header>
      <PlayerBrowser players={players} />
    </div>
  );
}
