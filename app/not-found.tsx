import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap page">
      <h1>That page isn&rsquo;t ranked.</h1>
      <p className="lede">The link may be old, or the player or list was renamed.</p>
      <p className="hero__actions">
        <Link href="/" className="btn">See all rankings</Link>
        <Link href="/players" className="btn btn--ghost">Search players</Link>
      </p>
    </div>
  );
}
