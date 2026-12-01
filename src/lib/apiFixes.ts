/* Shinobi Codex — scrub wiki-scraping artifacts out of Dattebayo API records */

import type { Character, Personal, RankInfo } from "./types";

/**
 * The Dattebayo API scrapes Narutopedia infoboxes, and a number of records come
 * back with wiki markup artifacts instead of real data:
 *   - "The Springtime of Youth wiki has an article about this topic:" notices
 *     (plus the topic label that follows them) standing in for a jutsu list.
 *   - "This article is a stub." notices replacing an entire field.
 *   - Semantic MediaWiki validation errors such as `Ame Orphans"Ame Orphans"
 *     is not in the list (…)` inside affiliation/classification values.
 *   - Game-release artifacts such as "Naruto: Ultimate Ninja Online14 April
 *     201320 July 2016" (a glued game title + launch dates) in jutsu/tools.
 *   - Fields whose scraped shape is corrupted (e.g. `personal` arriving as an
 *     array of notice strings instead of an object).
 *
 * The sanitizer strips these generically from every character-shaped record so
 * no wiki garbage ever reaches the UI. It is idempotent: clean records are
 * returned as the same object reference, with no copies made.
 */

const CROSSREF_NOTICE = "wiki has an article about this topic";
const STUB_NOTICE = "article is a stub";
const SMW_LIST_ERROR = " is not in the list ";
/** A day-month-year date inside a scraped value — only game-release artifacts carry dates. */
const GLUED_DATE = /\d{1,2}\s+(January|February|March|April|May|June|July|August|September|October|November|December)\s+\d{4}/;

function isWikiNotice(value: string): boolean {
  return value.includes(CROSSREF_NOTICE) || value.includes(STUB_NOTICE);
}

/**
 * Recovers the real value out of Semantic MediaWiki errors such as
 * `Ame Orphans"Ame Orphans" is not in the list (…) of allowed values …`.
 * Returns null when nothing usable survives.
 */
function extractSmwValue(value: string): string | null {
  if (!value.includes(SMW_LIST_ERROR)) return value;
  const quote = value.indexOf('"');
  const prefix = quote > 0 ? value.slice(0, quote).trim() : "";
  return prefix.length > 0 ? prefix : null;
}

/** Cleans one scraped string; returns null when the value is a pure artifact. */
function cleanStringValue(value: string, dropDates: boolean): string | null {
  if (isWikiNotice(value)) return null;
  if (dropDates && GLUED_DATE.test(value)) return null;
  return extractSmwValue(value);
}

/**
 * Cleans a scraped string array. A cross-reference notice is always followed
 * by its topic label (e.g. "Mei Terumī"), which is not real data either, so
 * the element after a notice is dropped along with the notice itself.
 */
function cleanStringList(values: string[]): string[] {
  const out: string[] = [];
  let skippingLabel = false;
  for (const value of values) {
    if (skippingLabel) {
      skippingLabel = isWikiNotice(value); // chained notices keep skipping
      continue;
    }
    if (isWikiNotice(value)) {
      skippingLabel = true;
      continue;
    }
    const cleaned = cleanStringValue(value, true);
    if (cleaned && cleaned.length > 0) out.push(cleaned);
  }
  return out;
}

function sameList(cleaned: string[], original: string[]): boolean {
  return cleaned.length === original.length && cleaned.every((value, index) => value === original[index]);
}

function cleanOptionalList(values: string[] | undefined): string[] | undefined {
  if (!values || values.length === 0) return values;
  const cleaned = cleanStringList(values);
  if (sameList(cleaned, values)) return values;
  return cleaned.length > 0 ? cleaned : undefined;
}

/**
 * Cleans the scalar/array fields inside `personal` and `rank` objects.
 * Artifact values are dropped; the record itself is dropped when nothing
 * survives. Nested era maps (age/height/weight/ninjaRank) are never affected.
 */
function cleanRecordFields<T extends Personal | RankInfo>(record: T): T | undefined {
  let changed = false;
  const out: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(record)) {
    if (typeof value === "string") {
      const cleaned = cleanStringValue(value, false);
      if (cleaned == null || cleaned.length === 0) {
        changed = true; // pure artifact string — drop the field
      } else {
        if (cleaned !== value) changed = true;
        out[key] = cleaned;
      }
    } else if (Array.isArray(value)) {
      const source = value.filter((item): item is string => typeof item === "string");
      const list = cleanStringList(source);
      if (list.length > 0) {
        if (!sameList(list, source)) changed = true; // SMW values were recovered inside the array
        out[key] = list;
      } else {
        changed = true; // the whole array was artifacts — drop the field
      }
    } else {
      out[key] = value;
    }
  }
  if (!changed) return record;
  return Object.keys(out).length > 0 ? (out as unknown as T) : undefined;
}

function cleanPersonalOrRank<T extends Personal | RankInfo>(record: T | undefined): T | undefined {
  if (record == null) return record;
  // Corrupt scrape: the field holds notice text where a struct should be.
  if (Array.isArray(record)) return undefined;
  return cleanRecordFields(record);
}

/**
 * Strips wiki-scraping artifacts from one API record. Already-clean records
 * return the same object reference (idempotent, no needless copies).
 */
export function sanitizeCharacter(character: Character): Character {
  const jutsu = cleanOptionalList(character.jutsu);
  const natureType = cleanOptionalList(character.natureType);
  const uniqueTraits = cleanOptionalList(character.uniqueTraits);
  const tools = cleanOptionalList(character.tools);
  const personal = cleanPersonalOrRank(character.personal);
  const rank = cleanPersonalOrRank(character.rank);

  if (
    jutsu === character.jutsu &&
    natureType === character.natureType &&
    uniqueTraits === character.uniqueTraits &&
    tools === character.tools &&
    personal === character.personal &&
    rank === character.rank
  ) {
    return character;
  }

  return { ...character, jutsu, natureType, uniqueTraits, tools, personal, rank };
}

/* ------------------------------------------------------------------ */
/* Curated jutsu restoration                                          */
/* ------------------------------------------------------------------ */

/**
 * Canonical jutsu lists for characters whose scraped jutsu list was nothing
 * but artifacts — the sanitizer empties those lists, and these replacements
 * restore what Narutopedia actually documents (names verified against the
 * Narutopedia infoboxes). Entries marked "(Anime only)" follow the wiki's
 * own labelling, matching how the rest of the dataset annotates such values.
 *
 * A fix only applies while the API list is empty, so real scraped data wins
 * if the upstream scraper ever improves. Deliberately exhaustive only for
 * characters the scraper left with no usable jutsu at all.
 */
export const API_JUTSU_FIXES: Record<string, string[]> = {
  "Black Zetsu": [
    "All-Killing Ash Bones",
    "Black Receiver",
    "Chakra Transfer Technique",
    "Event Recording",
    "Hiding in Surface Technique",
    "Hiding with Camouflage Technique (Anime only)",
    "Kamui",
    "Mayfly",
    "Possession",
    "Projection Technique",
    "Sea of Trees Erosion",
    "Sensing Technique",
    "Spore Technique",
    "Temporary Paralysis Technique",
    "Yomotsu Hirasaka",
  ],
  "Demonic Statue of the Outer Path": [
    "Black Receiver",
    "Demonic Statue Chains",
    "Sealing Technique: Phantom Dragons Nine Consuming Seals",
  ],
  // Five Kage & village leaders
  "Mei Terumī": [
    "Boil Release: Skilled Mist Technique",
    "Hiding in Mist Technique",
    "Lava Release: Melting Apparition Technique",
    "Lightning Water Dragon Bullet",
    "Water Release: Water Bullet Technique",
    "Water Release: Water Dragon Bullet Technique",
    "Water Release: Water Formation Pillar",
  ],
  Ōnoki: [
    "Akuta (Anime only)",
    "Dust Release: Detachment of the Primitive World Technique",
    "Earth Release: Added-Weight Rock Technique",
    "Earth Release: Fist Rock Technique",
    "Earth Release: Golem Technique",
    "Earth Release: Light-Weight Rock Technique",
    "Earth Release: Moving Earth Core",
    "Earth Release: Ultra-Added-Weight Rock Technique",
    "Earth Release: Ultralight-Weight Rock Technique",
    "Rock Clone Technique",
  ],
  Akatsuchi: ["Earth Release: Golem Technique"],
  Kitsuchi: ["Earth Release: Opening Earth Rising Excavation"],
  Mabui: ["Heavenly Transfer Technique"],
  // Akatsuki
  Nagato: [
    "Amplification Summoning Technique",
    "Animal Path",
    "Asura Attack",
    "Asura Path",
    "Banshō Ten'in",
    "Black Receiver",
    "Blocking Technique Absorption Seal",
    "Chakra Disguise",
    "Chibaku Tensei",
    "Deva Path",
    "Earth Release: Earth-Style Wall (Anime only)",
    "Five-Seal Barrier",
    "Flaming Arrow Warhead",
    "Flaming Arrow of Amazing Ability",
    "Genjutsu Protect",
    "Hidden Doorway Technique",
    "Human Path",
    "Magic Lantern Body Technique",
    "Mirrored Sudden Attacker Technique",
    "Naraka Path",
    "Outer Path",
    "Outer Path — Samsara of Heavenly Life Technique",
    "Preta Path",
    "Rain Tiger at Will Technique",
    "Sealing Technique: Phantom Dragons Nine Consuming Seals",
    "Sensing Technique",
    "Shadow Clone Technique (Anime only)",
    "Shapeshifting Technique",
    "Shinra Tensei",
    "Six Paths Technique",
    "Six Paths of Pain",
    "Summoning Rinnegan",
    "Summoning Technique (Demonic Statue of the Outer Path, Konan)",
    "Summoning: Demonic Statue of the Outer Path",
    "Water Release: Exploding Water Colliding Wave (Anime only)",
    "Water Release: Wild Water Wave",
    "Wind Release: Air Bullets (Anime only)",
    "Wind Release: Gale Palm",
  ],
  Kakuzu: [
    "Earth Grudge Fear",
    "Earth Release: Earth Spear",
    "Fire Release: Intelligent Hard Work",
    "Lightning Release: False Darkness",
    "Strange Mask Exploding Flame",
    "Water Clone Technique (Anime only)",
    "Water Release: Hiding in Water Technique (Anime only)",
    "Water Release: Water Formation Wall (Anime only)",
    "Wind Release: Pressure Damage",
  ],
  // Hyūga clan
  "Hanabi Hyūga": [
    "Eight Trigrams Palms Revolving Heaven (Anime only)",
    "Eight Trigrams Vacuum Palm (Anime only)",
    "Gentle Fist",
    "Palm Bottom (Anime only)",
  ],
  "Neji Hyūga": [
    "Eight Trigrams One Hundred Twenty-Eight Palms (Anime only)",
    "Eight Trigrams Palms Revolving Heaven",
    "Eight Trigrams Sixty-Four Palms",
    "Eight Trigrams Vacuum Palm",
    "Eight Trigrams Vacuum Wall Palm",
    "Gentle Fist",
  ],
  "Hiashi Hyūga": [
    "Eight Trigrams Palms Revolving Heaven",
    "Eight Trigrams Vacuum Wall Palm",
    "Gentle Fist",
  ],
  "Hizashi Hyūga": ["Gentle Fist"],
  // Sound Four & Otogakure
  Kimimaro: [
    "Dance of the Camellia",
    "Dance of the Clematis: Flower",
    "Dance of the Clematis: Vine",
    "Dance of the Larch",
    "Dance of the Seedling Ferns",
    "Dance of the Willow",
    "Ten-Finger Drilling Bullets",
  ],
  Kidōmaru: [
    "Armour of Sticky Gold",
    "Barrier Method Formation",
    "Combination Transformation",
    "Four Black Fogs Formation",
    "Four Violet Flames Formation",
    "Rain of Spiders",
    "Sound Four's Cursed Seals",
    "Sound Four: Summoning: Four Beasts Encirclement Formation (Anime only)",
    "Space–Time Technique Formula: Underworld Turnover (Anime only)",
    "Spider Bind",
    "Spider Cocoon",
    "Spider Sticking Spit",
    "Spider Sticky Gold",
    "Spider War Bow: Terrible Split",
    "Spider Web Area",
    "Spider Web Flower",
    "Spider Web Unrolling",
    "Summoning Technique (Kyodaigumo)",
  ],
  Jirōbō: [
    "Arhat Fist",
    "Barrier Method Formation",
    "Combination Transformation",
    "Earth Release Barrier: Earth Prison Dome of Magnificent Nothingness",
    "Earth Release: Earth Mausoleum Dumpling",
    "Earth Release: Earth Shore Return",
    "Earth Release: Hiding Like a Mole Technique",
    "Four Black Fogs Formation",
    "Four Violet Flames Formation",
    "Sound Four's Cursed Seals",
    "Sound Four: Summoning: Four Beasts Encirclement Formation (Anime only)",
    "Space–Time Technique Formula: Underworld Turnover (Anime only)",
    "Summoning Technique (Earth Prison Golem) (Anime only)",
  ],
  "Sakon and Ukon": [
    "Attack of the Twin Demons",
    "Barrier Method Formation",
    "Combination Transformation",
    "Dark Sealing Method",
    "Four Black Fogs Formation",
    "Four Violet Flames Formation",
    "Multiple Connected Feet",
    "Multiple Connected Fists",
    "Multiple Connected Whirlwinds (Anime only)",
    "Parasite Demon Demolition Technique",
    "Sound Four's Cursed Seals",
    "Sound Four: Summoning: Four Beasts Encirclement Formation (Anime only)",
    "Space–Time Technique Formula: Underworld Turnover (Anime only)",
    "Summoning Technique",
    "Summoning: Rashōmon",
    "Summoning: Triple Rashōmon (Anime only)",
  ],
  "Zaku Abumi": [
    "Decapitating Airwaves",
    "Extreme Decapitating Airwaves",
  ],
  Guren: [
    "Crystal Release: Crystal Encampment Wall",
    "Crystal Release: Jade Crystal Blade",
    "Crystal Release: Tearing Crystal Falling Dragon",
  ],
  // Konoha shinobi & affiliates
  "Kurenai Yūhi": ["Demonic Illusion: Tree Binding Death"],
  "Fugaku Uchiha": [
    "Fire Release: Great Fireball Technique",
    "Genjutsu: Sharingan",
  ],
  "Rin Nohara": ["Mystical Palm Technique"],
  "Kushina Uzumaki": [
    "Adamantine Sealing Chains",
    "Eight Trigrams Sealing Style",
    "Four Symbols Seal",
  ],
  "Dan Katō": ["Spirit Transformation Technique"],
  "Shikaku Nara": [
    "Shadow Imitation Technique",
    "Shadow–Neck Binding Technique",
  ],
  "Might Duy": ["Eight Gates"],
  "Chōchō Akimichi": [
    "Human Bullet Tank",
    "Multi-Size Technique",
    "Partial Multi-Size Technique",
  ],
  Pakura: ["Scorch Release: Extremely Steaming Murder"],
  Rōshi: ["Lava Release: Quicklime Congealing Technique"],
  // Tailed beasts
  Kurama: [
    "Chakra Arms",
    "Chakra Transfer Technique",
    "Tailed Beast Ball",
  ],
  Gyūki: [
    "Chakra Arms",
    "Tailed Beast Ball",
  ],
};

/**
 * Restores a curated jutsu list for characters the scraper left with no real
 * jutsu. Only fills empty lists — genuine scraped data always wins.
 */
export function applyApiJutsuFix(character: Character): Character {
  const fix = API_JUTSU_FIXES[character.name];
  if (!fix || (character.jutsu?.length ?? 0) > 0) return character;
  return { ...character, jutsu: fix };
}

/**
 * Canonical epithets/titles missing from the Dattebayo scrape. Only applied
 * when the API returned no titles at all.
 */
export const API_TITLE_FIXES: Record<string, string[]> = {
  Nagato: [
    "長門",
    "Pain",
    "Third Six Paths",
    "Child of the Prophecy",
    "Saviour of this World",
  ],
};

export function applyApiTitleFix(character: Character): Character {
  const titles = API_TITLE_FIXES[character.name];
  if (!titles || (character.personal?.titles?.length ?? 0) > 0) return character;
  return {
    ...character,
    personal: {
      ...(character.personal ?? {}),
      titles,
    },
  };
}
