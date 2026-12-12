"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Rankings", match: (p: string) => p === "/" || p.startsWith("/rankings") },
  { href: "/players", label: "Players", match: (p: string) => p.startsWith("/players") },
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="nav">
      {links.map((l) => (
        <li key={l.href}>
          <Link href={l.href} aria-current={l.match(pathname) ? "page" : undefined}>
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
