import type { Highlight } from "./types";

export type HighlightInfo = {
  url: string;
  title: string;
  platform: "youtube" | "hudl" | "instagram" | "tiktok" | "x" | "other";
  platformName: string;
  youtubeId?: string;
};

const NAMES: Record<HighlightInfo["platform"], string> = {
  youtube: "YouTube",
  hudl: "Hudl",
  instagram: "Instagram",
  tiktok: "TikTok",
  x: "X",
  other: "Video",
};

function youtubeId(u: URL): string | undefined {
  const host = u.hostname.replace(/^www\./, "");
  const ok = /^[\w-]{11}$/;
  let id: string | undefined;
  if (host === "youtu.be") id = u.pathname.slice(1);
  else if (host === "youtube.com" || host === "m.youtube.com") {
    if (u.pathname === "/watch") id = u.searchParams.get("v") ?? undefined;
    else id = u.pathname.match(/^\/(?:shorts|embed|live)\/([\w-]{11})/)?.[1];
  }
  return id && ok.test(id) ? id : undefined;
}

export function describeHighlight(h: Highlight): HighlightInfo {
  let platform: HighlightInfo["platform"] = "other";
  let id: string | undefined;
  try {
    const u = new URL(h.url);
    const host = u.hostname.replace(/^www\./, "");
    id = youtubeId(u);
    if (id) platform = "youtube";
    else if (host.endsWith("hudl.com")) platform = "hudl";
    else if (host.endsWith("instagram.com")) platform = "instagram";
    else if (host.endsWith("tiktok.com")) platform = "tiktok";
    else if (host === "x.com" || host === "twitter.com") platform = "x";
  } catch {
    /* validated by scripts/check-data.mjs */
  }
  return {
    url: h.url,
    title: h.title ?? `${NAMES[platform]} highlights`,
    platform,
    platformName: NAMES[platform],
    youtubeId: id,
  };
}
