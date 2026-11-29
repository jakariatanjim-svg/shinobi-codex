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
  for (const [key, value] of Object.entries(record as Record<string, unknown>)) {
    if (typeof value === "string") {
      const cleaned = cleanStringValue(value, false);
      if (cleaned == null || cleaned.length === 0) {
        changed = true; // pure artifact string — drop the field
      } else {
        if (cleaned !== value) changed = true;
        out[key] = cleaned;
      }
    } else if (Array.isArray(value)) {
      const list = cleanStringList(value.filter((item): item is string => typeof item === "string"));
      if (list.length === 0 || list.length !== value.length) {
        changed = true; // the array held artifacts — drop or replace the field
      }
      if (list.length > 0) out[key] = list;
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
