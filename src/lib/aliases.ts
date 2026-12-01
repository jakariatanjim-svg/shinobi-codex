/* Shinobi Codex — Diacritic-insensitive normalization and character alias search */

import { prettyTitles } from "./derive";
import type { Character } from "./types";

/**
 * Normalizes text for search comparisons by stripping diacritics/macrons
 * (e.g. "Ōtsutsuki" -> "otsutsuki", "Tendō" -> "tendo", "Hanzō" -> "hanzo")
 * and folding to lowercase.
 */
export function normalizeSearch(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

/**
 * Curated well-known aliases, codenames, alternate spellings, and epithets
 * keyed by exact canonical character name in the databook.
 */
export const KNOWN_ALIASES: Record<string, string[]> = {
  "Pain (Six Paths of Pain)": [
    "Pain",
    "Pein",
    "Six Paths of Pain",
    "Pain Rikudō",
    "Deva Path",
    "Tendō",
    "Asura Path",
    "Shuradō",
    "Human Path",
    "Ningendō",
    "Animal Path",
    "Chikushōdō",
    "Preta Path",
    "Gakidō",
    "Naraka Path",
    "Jigokudō",
    "God of Amegakure",
    "Leader of Akatsuki",
  ],
  Nagato: [
    "Pain",
    "Pein",
    "Nagato Uzumaki",
    "Third Six Paths",
    "Child of the Prophecy",
    "Saviour of this World",
    "Outer Path",
  ],
  Yahiko: ["Pain Deva Path", "Deva Path", "Tendō", "Akatsuki Founder"],
  "Obito Uchiha": ["Tobi", "Masked Man", "Madara (imposter)", "Ten-Tails Jinchūriki"],
  "Minato Namikaze": ["Yellow Flash", "Konoha's Yellow Flash", "Fourth Hokage", "Yondaime"],
  "Kakashi Hatake": ["Copy Ninja", "Kakashi of the Sharingan", "Sixth Hokage", "Rokudaime"],
  "Naruto Uzumaki": ["Seventh Hokage", "Nanadaime", "Nine-Tails Jinchūriki", "Hero of the Hidden Leaf", "Baryon Mode"],
  "Sasuke Uchiha": ["Shadow Hokage", "Supporting Kage", "Last Uchiha"],
  "Boruto Uzumaki": ["Boruto Ōtsutsuki", "Two Blue Vortex"],
  "Madara Uchiha": ["Ghost of the Uchiha", "Uchiha Patriarch"],
  "Hashirama Senju": ["First Hokage", "Shodaime", "God of Shinobi"],
  "Tobirama Senju": ["Second Hokage", "Nidaime"],
  "Hiruzen Sarutobi": ["Third Hokage", "Sandaime", "The Professor", "God of Shinobi"],
  Tsunade: ["Fifth Hokage", "Godaime", "Slug Princess", "Legendary Sannin"],
  Jiraiya: ["Toad Sage", "Pervy Sage", "Ero-Sennin", "Legendary Sannin"],
  Orochimaru: ["Legendary Sannin", "White Snake"],
  "Itachi Uchiha": ["Clan Killer Itachi", "Anbu Captain Itachi"],
  "Shisui Uchiha": ["Shisui of the Body Flicker", "Shunshin no Shisui"],
  "Might Guy": ["Konoha's Sublime Green Beast", "Blue Beast", "Eight Gates Guy"],
  "Sakumo Hatake": ["Konoha's White Fang", "White Fang"],
  "Zabuza Momochi": ["Demon of the Hidden Mist"],
  "Killer B": ["Killer Bee", "Eight-Tails Jinchūriki", "Hachibi Jinchūriki"],
  "A (Fourth Raikage)": ["Fourth Raikage", "Ay", "Raikage"],
  "A (Third Raikage)": ["Third Raikage", "Ay"],
  Hanzō: ["Hanzō of the Salamander", "Salamander Hanzō"],
  Ōnoki: ["Third Tsuchikage", "Fence-Sitter Ōnoki"],
  "Koji Kashin": ["Kashin Koji", "Jiraiya Clone"],
  Eida: ["Ada"],
  "Amado Sanzu": ["Amado"],
  Amado: ["Amado Sanzu"],
  Kurama: ["Nine-Tails", "Kyūbi", "Nine-Tailed Demon Fox"],
  Gyūki: ["Eight-Tails", "Hachibi"],
  Shukaku: ["One-Tail", "Ichibi"],
  Jura: ["Ten-Tails Incarnation", "Shinju Leader"],
  Hidari: ["Sasuke Shinju", "Divine Tree Sasuke"],
  "Matsuri (Shinju)": ["Moegi Shinju"],
  "Ryū (Shinju)": ["Shinki Shinju"],
  Mamushi: ["Bug Shinju"],
};

/**
 * Canonical single-target owner for shared or alternate aliases.
 * Used for both ranked search tie-breaking and `findCharacter(alias)`.
 */
export const PRIMARY_ALIAS_OWNER: Record<string, string> = {
  pain: "Pain (Six Paths of Pain)",
  pein: "Pain (Six Paths of Pain)",
  "six paths of pain": "Pain (Six Paths of Pain)",
  "pain rikudo": "Pain (Six Paths of Pain)",
  "deva path": "Pain (Six Paths of Pain)",
  tendo: "Pain (Six Paths of Pain)",
  "nagato uzumaki": "Nagato",
  "third six paths": "Nagato",
  tobi: "Obito Uchiha",
  "masked man": "Obito Uchiha",
  "yellow flash": "Minato Namikaze",
  "fourth hokage": "Minato Namikaze",
  "copy ninja": "Kakashi Hatake",
  "sixth hokage": "Kakashi Hatake",
  "seventh hokage": "Naruto Uzumaki",
  "shadow hokage": "Sasuke Uchiha",
  "first hokage": "Hashirama Senju",
  "second hokage": "Tobirama Senju",
  "third hokage": "Hiruzen Sarutobi",
  "fifth hokage": "Tsunade",
  "toad sage": "Jiraiya",
  "white fang": "Sakumo Hatake",
  "killer bee": "Killer B",
  "kashin koji": "Koji Kashin",
  ada: "Eida",
  amado: "Amado Sanzu",
  kyubi: "Kurama",
  "nine-tails": "Kurama",
  hachibi: "Gyūki",
  "eight-tails": "Gyūki",
  ichibi: "Shukaku",
  "one-tail": "Shukaku",
};

const aliasCache = new WeakMap<Character, string[]>();

/**
 * Returns all searchable aliases for a character: curated `KNOWN_ALIASES`
 * merged with cleaned databook `personal.titles`, deduplicated and excluding
 * exact duplicates of the character's canonical name.
 */
export function aliasesOf(character: Character): string[] {
  const cached = aliasCache.get(character);
  if (cached) return cached;

  const normName = normalizeSearch(character.name);
  const seen = new Set<string>([normName]);
  const merged: string[] = [];

  const pushUnique = (raw: string) => {
    const clean = raw.trim();
    if (!clean) return;
    const norm = normalizeSearch(clean);
    if (!norm || seen.has(norm)) return;
    seen.add(norm);
    merged.push(clean);
  };

  for (const alias of KNOWN_ALIASES[character.name] ?? []) pushUnique(alias);
  for (const title of prettyTitles(character, 8)) pushUnique(title);

  aliasCache.set(character, merged);
  return merged;
}

function hasWordPrefix(text: string, needle: string): boolean {
  let idx = text.indexOf(needle);
  while (idx !== -1) {
    if (idx === 0 || /[\s(\-/'·—]/.test(text[idx - 1])) return true;
    idx = text.indexOf(needle, idx + 1);
  }
  return false;
}

export interface AliasSearchMatch {
  /** Lower rank = stronger match (0 exact name .. 5 alias substring). */
  rank: number;
  /** Matched alias when the query matched an alias rather than the canonical name. */
  matchedAlias: string | null;
}

/**
 * Matches a search query against both a character's canonical name and its
 * aliases/titles (diacritic-insensitively), returning match priority and the
 * best matching alias if applicable.
 */
export function matchCharacterSearch(character: Character, rawQuery: string): AliasSearchMatch | null {
  const q = normalizeSearch(rawQuery);
  if (!q) return null;

  const normName = normalizeSearch(character.name);
  if (normName === q) return { rank: 0, matchedAlias: null };
  if (normName.startsWith(q)) return { rank: 1, matchedAlias: null };

  const aliases = aliasesOf(character);
  const primaryOwner = PRIMARY_ALIAS_OWNER[q];
  let bestAliasRank = 99;
  let bestAlias: string | null = null;

  for (const alias of aliases) {
    const normAlias = normalizeSearch(alias);
    let rank = 99;
    if (normAlias === q) {
      rank = primaryOwner === character.name ? 1 : 2;
    } else if (normAlias.startsWith(q) || hasWordPrefix(normAlias, q)) {
      rank = 3;
    } else if (normAlias.includes(q)) {
      rank = 5;
    }
    if (rank < bestAliasRank) {
      bestAliasRank = rank;
      bestAlias = alias;
    }
  }

  // Primary alias exact owner outranks non-prefix name matches (e.g. "ada" -> Eida over Madara)
  if (bestAliasRank <= 1) return { rank: bestAliasRank, matchedAlias: bestAlias };
  if (hasWordPrefix(normName, q)) return { rank: 2, matchedAlias: null };
  if (bestAliasRank <= 3) return { rank: bestAliasRank, matchedAlias: bestAlias };
  if (normName.includes(q)) return { rank: 4, matchedAlias: null };
  if (bestAliasRank < 99) return { rank: bestAliasRank, matchedAlias: bestAlias };

  return null;
}
