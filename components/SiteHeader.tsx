import Link from "next/link";
import { Logo } from "./Logo";
import { getSite } from "@/lib/data";

export function SiteHeader() {
  const site = getSite();
  return (
    <header className="site-header">
      <div className="wrap site-header__bar">
        <Link href="/" className="brand" aria-label={`${site.name} home`}>
          <Logo size={40} />
          <span className="brand__name">{site.name}</span>
        </Link>
        <nav aria-label="Main">
          <ul className="nav">
            <li><Link href="/">Rankings</Link></li>
            <li><Link href="/players">Players</Link></li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
