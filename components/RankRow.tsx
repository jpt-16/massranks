import Link from "next/link";
import type { RankedPlayer } from "@/lib/types";
import { SchoolBadge } from "./SchoolBadge";

function Movement({ m }: { m: RankedPlayer["movement"] }) {
  if (m === null || m === 0) return <span className="move" aria-hidden="true" />;
  if (m === "new")
    return <span className="move move--new">New</span>;
  const up = m > 0;
  return (
    <span className={`move ${up ? "move--up" : "move--down"}`}>
      <span aria-hidden="true">{up ? "▲" : "▼"}</span>
      <span aria-hidden="true">{Math.abs(m)}</span>
      <span className="sr-only">
        {up ? "Up" : "Down"} {Math.abs(m)} {Math.abs(m) === 1 ? "spot" : "spots"}
      </span>
    </span>
  );
}

export function PlayerMeta({
  entry,
}: {
  entry: Pick<RankedPlayer, "player" | "school">;
}) {
  const { player, school } = entry;
  const bits = [school?.name, player.position, player.classYear ? `${player.classYear}` : null].filter(Boolean);
  return (
    <span className="meta">
      {bits.map((b) => (
        <span key={b}>{b}</span>
      ))}
    </span>
  );
}

export function RankRow({
  entry,
  size = "lg",
}: {
  entry: RankedPlayer;
  size?: "lg" | "sm";
}) {
  const { player, school, rank, note, movement } = entry;
  const hasFilm = player.highlights.length > 0;
  return (
    <li
      className={`row row--${size}`}
      style={{ "--school": school?.color ?? "var(--hairline)" } as React.CSSProperties}
    >
      <span className="row__num"><span className="sr-only">Rank </span>{rank}</span>
      <SchoolBadge school={school} size={size === "sm" ? 40 : 48} />
      <div className="row__who">
        <Link href={`/players/${player.id}`} className="row__name">
          {player.name}
        </Link>
        <PlayerMeta entry={entry} />
        {note ? <p className="row__note">{note}</p> : null}
      </div>
      <Movement m={movement} />
      {hasFilm ? (
        <Link
          href={`/players/${player.id}#highlights`}
          className="play"
          aria-label={`Watch ${player.name} highlights`}
        >
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.2v11.6L18 12z" fill="currentColor" /></svg>
        </Link>
      ) : (
        <span className="play play--empty" aria-hidden="true" />
      )}
    </li>
  );
}
