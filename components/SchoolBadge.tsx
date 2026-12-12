import type { School } from "@/lib/types";

/** School logo if a file is configured, otherwise a monogram in the school's color. */
export function SchoolBadge({ school, size = 44 }: { school: School | null | undefined; size?: number }) {
  if (!school) return <span className="badge badge--none" style={{ width: size, height: size }} aria-hidden="true" />;
  const style = { width: size, height: size, "--badge": school.color, fontSize: size * 0.34 } as React.CSSProperties;
  if (school.logo) {
    return (
      <span className="badge badge--logo" style={style}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={school.logo} alt={`${school.name} logo`} width={size} height={size} loading="lazy" />
      </span>
    );
  }
  const abbr = school.abbr ?? school.name.split(/\s+/).map((w) => w[0]).join("").slice(0, 3).toUpperCase();
  return (
    <span className="badge" style={style} role="img" aria-label={`${school.name} (no logo yet)`}>
      <span aria-hidden="true">{abbr}</span>
    </span>
  );
}
