import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { RankRow } from "@/components/RankRow";
import { ShareButton } from "@/components/ShareButton";
import { formatDate, getRanking, getRankings, getSite, rankingName } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return getRankings().map((r) => ({ slug: r.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const r = getRanking(slug);
  if (!r) return {};
  const name = rankingName(r);
  const top = r.entries.slice(0, 3).map((e) => e.player.name).join(", ");
  return {
    title: `${name}: ${r.region} ${r.sport} rankings`,
    description: `${name} for ${r.region}. ${top} lead the list. Updated ${formatDate(r.updated)}.`,
    alternates: { canonical: `/rankings/${r.id}` },
  };
}

export default async function RankingPage({ params }: Props) {
  const { slug } = await params;
  const r = getRanking(slug);
  if (!r) notFound();
  const site = getSite();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `${rankingName(r)} (${r.region})`,
    dateModified: r.updated,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: r.entries.length,
    itemListElement: r.entries.map((e) => ({
      "@type": "ListItem",
      position: e.rank,
      url: `${site.url}/players/${e.player.id}`,
      name: e.player.name,
    })),
  };

  return (
    <div className="wrap page">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
      />
      <nav aria-label="Breadcrumb" className="crumb">
        <Link href="/#rankings">All rankings</Link>
      </nav>
      <header className="page__head">
        <h1>{rankingName(r)}</h1>
        <p className="muted">
          {r.region} · Updated {formatDate(r.updated)}
        </p>
        <ShareButton title={`${rankingName(r)} | ${site.name}`} />
      </header>
      <ol className="rows">
        {r.entries.map((e) => (
          <RankRow key={e.player.id} entry={e} />
        ))}
      </ol>
    </div>
  );
}
