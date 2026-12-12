"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type BrowserPlayer = {
  id: string;
  name: string;
  position: string;
  classYear?: number;
  school?: string;
  color?: string;
  hasFilm: boolean;
  ranks: { label: string; rank: number }[];
};

export function PlayerBrowser({ players }: { players: BrowserPlayer[] }) {
  const [q, setQ] = useState("");
  const [pos, setPos] = useState("");
  const [cls, setCls] = useState("");
  const [film, setFilm] = useState(false);

  const positions = useMemo(() => [...new Set(players.map((p) => p.position))].sort(), [players]);
  const classes = useMemo(
    () => [...new Set(players.map((p) => p.classYear).filter((c): c is number => !!c))].sort(),
    [players],
  );

  const results = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return players.filter(
      (p) =>
        (!needle || `${p.name} ${p.school ?? ""}`.toLowerCase().includes(needle)) &&
        (!pos || p.position === pos) &&
        (!cls || String(p.classYear) === cls) &&
        (!film || p.hasFilm),
    );
  }, [players, q, pos, cls, film]);

  const filtered = q || pos || cls || film;

  return (
    <div>
      <form className="filters" role="search" onSubmit={(e) => e.preventDefault()}>
        <label className="field field--grow">
          <span>Search by name or school</span>
          <input
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoComplete="off"
            enterKeyHint="search"
            placeholder="Brady Scott, Tabor…"
          />
        </label>
        <label className="field">
          <span>Position</span>
          <select value={pos} onChange={(e) => setPos(e.target.value)}>
            <option value="">All</option>
            {positions.map((p) => <option key={p}>{p}</option>)}
          </select>
        </label>
        {classes.length ? (
          <label className="field">
            <span>Class</span>
            <select value={cls} onChange={(e) => setCls(e.target.value)}>
              <option value="">All</option>
              {classes.map((c) => <option key={c}>{c}</option>)}
            </select>
          </label>
        ) : null}
        <label className="check">
          <input type="checkbox" checked={film} onChange={(e) => setFilm(e.target.checked)} />
          <span>Has highlights</span>
        </label>
      </form>

      <p className="muted count" role="status" aria-live="polite">
        {results.length} {results.length === 1 ? "player" : "players"}
        {filtered ? " match" : ""}
      </p>

      {results.length ? (
        <ul className="directory">
          {results.map((p) => (
            <li
              key={p.id}
              className="dir"
              style={{ "--school": p.color ?? "var(--hairline)" } as React.CSSProperties}
            >
              <span className="row__bar" aria-hidden="true" />
              <div className="dir__who">
                <Link href={`/players/${p.id}`} className="row__name">{p.name}</Link>
                <span className="meta">
                  {[p.school, p.position, p.classYear].filter(Boolean).map((b) => (
                    <span key={String(b)}>{b}</span>
                  ))}
                </span>
              </div>
              <ul className="dir__ranks" aria-label="Rankings">
                {p.ranks.map((r) => (
                  <li key={r.label}>
                    <span className="dir__n">{r.rank}</span> {r.label}
                  </li>
                ))}
              </ul>
              {p.hasFilm ? (
                <Link href={`/players/${p.id}#highlights`} className="play" aria-label={`Watch ${p.name} highlights`}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 6.2v11.6L18 12z" fill="currentColor" /></svg>
                </Link>
              ) : (
                <span className="play play--empty" aria-hidden="true" />
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty">
          No players match. Try a shorter name, or clear the position and class filters.
        </p>
      )}
    </div>
  );
}
