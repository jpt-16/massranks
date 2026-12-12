import { getSite } from "@/lib/data";

export function SiteFooter() {
  const site = getSite();
  return (
    <footer className="site-footer">
      <div className="wrap site-footer__bar">
        <p>{site.name}. Rankings are one person&rsquo;s opinion, updated several times a week.</p>
        {site.instagram ? (
          <a href={site.instagram} rel="noopener">Follow on Instagram</a>
        ) : null}
      </div>
    </footer>
  );
}
