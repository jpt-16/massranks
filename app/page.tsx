import Link from "next/link";
import { RankRow } from "@/components/RankRow";
import { SchoolBadge } from "@/components/SchoolBadge";
import { formatDate, getRankings, getSite, getSports, rankingName } from "@/lib/data";

export default function Home() {
  const rankings = getRankings();
  const sports = getSports();
  const site = getSite();
  const latest = rankings.find((r) => r.region === "Massachusetts") ?? rankings[0];
  const mass = rankings.filter((r) => r.region === "Massachusetts").length;

  return (
    <>
      <section className="hero wrap">
        <div className="hero__copy">
          <h1>Massachusetts football, ranked.</h1>
          <p className="lede">{site.tagline}</p>
          <p className="hero__actions">
            <Link href="#rankings" className="btn">Browse rankings</Link>
            <Link href="/players" className="btn btn--ghost">Find a player</Link>
          </p>
        </div>

        {latest ? (
          <div className="board" aria-labelledby="board-title">
            <div className="board__head">
              <div>
                <h2 id="board-title">{rankingName(latest)}</h2>
                <p className="muted">
                  {latest.region} · Updated {formatDate(latest.updated)}
                </p>
              </div>
            </div>
            <ol className="rows rows--sm">
              {latest.entries.slice(0, 5).map((e) => (
                <RankRow key={e.player.id} entry={e} size="sm" />
              ))}
            </ol>
            <Link href={`/rankings/${latest.id}`} className="board__more">
              See the full top {latest.entries.length}
            </Link>
          </div>
        ) : null}
      </section>

      <section className="wrap section" id="rankings" aria-labelledby="all-rankings">
        <div className="section__head">
          <h2 id="all-rankings">All rankings</h2>
          <p className="muted">{rankings.length} lists, {mass} for Massachusetts</p>
        </div>

        {sports.map((sport) => {
          const lists = rankings.filter((r) => r.sport === sport.id);
          if (!lists.length) return null;
          return (
            <div key={sport.id} className="sport">
              {sports.length > 1 ? <h3 className="sport__name">{sport.name}</h3> : null}
              <ul className="cards">
                {lists.map((r) => (
                  <li key={r.id} className="card">
                    <h3 className="card__title">
                      <Link href={`/rankings/${r.id}`}>{rankingName(r)}</Link>
                    </h3>
                    <p className="muted">
                      {r.region} · Updated {formatDate(r.updated)}
                    </p>
                    <ol className="card__top">
                      {r.entries.slice(0, 3).map((e) => (
                        <li key={e.player.id}>
                          <span className="card__rank">{e.rank}</span>
                          <SchoolBadge school={e.school} size={32} />
                          <span className="card__who">
                            <span>{e.player.name}</span>
                            <span className="muted">{e.school?.name ?? e.player.position}</span>
                          </span>
                        </li>
                      ))}
                    </ol>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </section>

      {site.classes?.length ? (
        <section className="wrap section section--classes" aria-labelledby="by-class">
          <div className="section__head">
            <h2 id="by-class">By class</h2>
            <p className="muted">Younger classes are being added.</p>
          </div>
          <ul className="classes">
            {site.classes.map((year) => {
              const lists = rankings.filter((r) => r.classYear === year);
              return (
                <li key={year} className={`class ${lists.length ? "" : "class--soon"}`}>
                  <h3>Class of {year}</h3>
                  {lists.length ? (
                    <ul className="class__lists">
                      {lists.map((r) => (
                        <li key={r.id}>
                          <Link href={`/rankings/${r.id}`}>{rankingName(r)}</Link>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="class__soon">Rankings coming soon</p>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      ) : null}
    </>
  );
}
