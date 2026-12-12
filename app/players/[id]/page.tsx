import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HighlightCard } from "@/components/HighlightCard";
import { getAppearances, getPlayer, getPlayers, getSchoolMap, getSite, rankingName } from "@/lib/data";
import { describeHighlight } from "@/lib/video";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return getPlayers().map((p) => ({ id: p.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const p = getPlayer(id);
  if (!p) return {};
  const school = p.school ? getSchoolMap().get(p.school)?.name : undefined;
  const best = getAppearances(id)[0];
  const rankText = best ? `Ranked #${best.rank} on ${rankingName(best.ranking)}. ` : "";
  return {
    title: `${p.name}${school ? `, ${school}` : ""} ${p.position}`,
    description: `${rankText}${p.name} (${p.position}${school ? `, ${school}` : ""}) rankings and highlight film.`,
    alternates: { canonical: `/players/${p.id}` },
  };
}

const LINK_LABELS: Record<string, string> = {
  instagram: "Instagram",
  x: "X",
  hudl: "Hudl",
  youtube: "YouTube",
};

export default async function PlayerPage({ params }: Props) {
  const { id } = await params;
  const p = getPlayer(id);
  if (!p) notFound();
  const school = p.school ? (getSchoolMap().get(p.school) ?? null) : null;
  const appearances = getAppearances(id);
  const film = p.highlights.map(describeHighlight);
  const site = getSite();

  const facts = [
    ["Position", p.position],
    ["Class", p.classYear ? String(p.classYear) : null],
    ["Height", p.height ?? null],
    ["Weight", p.weight ?? null],
    ["Hometown", p.hometown ?? null],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: p.name,
    url: `${site.url}/players/${p.id}`,
    ...(school ? { affiliation: { "@type": "SportsTeam", name: school.name, sport: "American football" } } : {}),
  };

  return (
    <div
      className="wrap page"
      style={{ "--school": school?.color ?? "var(--hairline)" } as React.CSSProperties}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="crumb">
        <Link href="/players">All players</Link>
      </nav>

      <header className="profile">
        <span className="profile__bar" aria-hidden="true" />
        <div>
          <h1>{p.name}</h1>
          {school ? <p className="profile__school">{school.name}</p> : null}
        </div>
      </header>

      <dl className="facts">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>

      {appearances.length ? (
        <section aria-labelledby="ranked-on" className="block">
          <h2 id="ranked-on">Rankings</h2>
          <ul className="appearances">
            {appearances.map(({ ranking, rank }) => (
              <li key={ranking.id}>
                <Link href={`/rankings/${ranking.id}`}>
                  <span className="appearances__rank">{rank}</span>
                  <span>
                    <strong>{rankingName(ranking)}</strong>
                    <span className="muted">{ranking.region}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="highlights" aria-labelledby="film-title" className="block">
        <h2 id="film-title">Highlights</h2>
        {film.length ? (
          <div className="films">
            {film.map((h) => (
              <HighlightCard key={h.url} h={h} name={p.name} />
            ))}
          </div>
        ) : (
          <p className="empty">No highlights linked for {p.name} yet.</p>
        )}
      </section>

      {p.links && Object.keys(p.links).length ? (
        <section aria-labelledby="elsewhere" className="block">
          <h2 id="elsewhere">Elsewhere</h2>
          <ul className="links">
            {Object.entries(p.links).map(([k, url]) => (
              <li key={k}>
                <a href={url} target="_blank" rel="noopener noreferrer">
                  {LINK_LABELS[k] ?? k}<span className="sr-only"> (new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}
    </div>
  );
}
