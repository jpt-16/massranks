export type Site = {
  name: string;
  tagline: string;
  url: string;
  instagram: string;
  /** Graduating classes shown in the "By class" section on the home page. */
  classes: number[];
};

export type Sport = { id: string; name: string };

export type School = {
  id: string;
  name: string;
  color: string;
  /** 2-4 letters shown in the monogram badge when there is no logo file. */
  abbr?: string;
  /** Path under /public, e.g. "/logos/tabor.png". Overrides the monogram. */
  logo?: string;
};

export type Highlight = { url: string; title?: string };

export type PlayerLinks = {
  instagram?: string;
  x?: string;
  hudl?: string;
  youtube?: string;
};

export type Player = {
  id: string;
  name: string;
  position: string;
  school?: string;
  classYear?: number;
  height?: string;
  weight?: string;
  hometown?: string;
  highlights: Highlight[];
  links?: PlayerLinks;
};

export type RankingEntryInput = string | { player: string; note?: string };

export type RankingFile = {
  id: string;
  title: string;
  label?: string;
  sport: string;
  region: string;
  position: string;
  classYear?: number;
  updated: string;
  /** Optional: player ids in the order of the previous version, used to show movement. */
  previous?: string[];
  entries: RankingEntryInput[];
};

export type RankedPlayer = {
  rank: number;
  /** Positive = moved up, negative = moved down, null = no previous data, "new" = not on previous list. */
  movement: number | null | "new";
  note?: string;
  player: Player;
  school: School | null;
};

export type Ranking = Omit<RankingFile, "entries" | "previous"> & {
  entries: RankedPlayer[];
};
