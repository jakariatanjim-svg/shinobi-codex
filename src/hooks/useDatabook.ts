/* Shinobi Codex v3.5 — loads the databook once, merges Two Blue Vortex canon & multi-image galleries */

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { EMPTY_DATASET, loadDataset } from "../lib/api";
import { aliasesOf, normalizeSearch, PRIMARY_ALIAS_OWNER } from "../lib/aliases";
import { CURATED_CANON_CHARACTERS } from "../lib/curatedCharacters";
import { EXTRA_IMAGES } from "../lib/fallbackImages";
import { TBV_CHARACTER_UPDATES, TBV_NEW_CHARACTERS } from "../lib/tbvData";
import { affiliations, clansOf, kekkeiOf, powerOf, primaryVillage, toList, uniq } from "../lib/derive";
import { APP_VERSION_LABEL } from "../lib/version";
import type { Character, Dataset, LoadState } from "../lib/types";

export interface ClanStat {
  name: string;
  members: Character[];
  /** average Chakra Index of the five strongest members */
  strength: number;
  peak: number;
  villages: string[];
  kekkeiGenkai: string[];
  powerhouses: Character[];
}

export interface VillageStat {
  name: string;
  members: Character[];
  peak: number;
  strength: number;
  clans: string[];
  powerhouses: Character[];
}

export interface Databook {
  data: Dataset;
  state: LoadState;
  byId: Map<number, Character>;
  byName: Map<string, Character>;
  clanStats: ClanStat[];
  villageStats: VillageStat[];
  kekkeiStats: { name: string; members: Character[]; villages: string[] }[];
  teamStats: { name: string; members: Character[] }[];
  ranked: Character[];
  tbvCharacters: Character[];
  powerById: Map<number, number>;
  findCharacter: (name: string) => Character | undefined;
  totals: {
    characters: number;
    clans: number;
    villages: number;
    jutsu: number;
    teams: number;
    beasts: number;
    akatsuki: number;
    kara: number;
    kekkeiGenkai: number;
    classified: number;
    deceased: number;
    tbv: number;
  };
  refresh: () => void;
}

const INITIAL_STATE: LoadState = {
  phase: "idle",
  progress: 0,
  message: `Opening the Hokage's databook ${APP_VERSION_LABEL}…`,
  fromCache: false,
  error: null,
  counts: {
    characters: 0,
    clans: 0,
    villages: 0,
    "kekkei-genkai": 0,
    "tailed-beasts": 0,
    teams: 0,
    akatsuki: 0,
    kara: 0,
  },
};

export function useDatabook(): Databook {
  const [data, setData] = useState<Dataset>(EMPTY_DATASET);
  const [state, setState] = useState<LoadState>(INITIAL_STATE);
  const started = useRef(false);
  const hasData = useRef(false);

  const run = useCallback(async (force: boolean) => {
    if (force) {
      hasData.current = false;
      setData(EMPTY_DATASET);
      setState({
        ...INITIAL_STATE,
        counts: { ...INITIAL_STATE.counts },
        phase: "fetching",
        message: `Re-summoning the databook ${APP_VERSION_LABEL}…`,
      });
    }
    setState((prev) => ({ ...prev, phase: "fetching", error: null }));
    try {
      const dataset = await loadDataset({
        force,
        onPhase: (message, progress) =>
          setState((prev) => ({ ...prev, message, progress, phase: "fetching" })),
        onCount: (collection, loaded) =>
          setState((prev) => ({
            ...prev,
            counts: { ...prev.counts, [collection]: loaded },
          })),
        onDataset: (partial) => {
          hasData.current = partial.characters.length > 0;
          setData(partial);
          setState((prev) => ({
            ...prev,
            phase: "fetching",
            fromCache: !force,
            counts: {
              characters: partial.characters.length || prev.counts.characters,
              clans: partial.clans.length || prev.counts.clans,
              villages: partial.villages.length || prev.counts.villages,
              "kekkei-genkai": partial.kekkeiGenkai.length || prev.counts["kekkei-genkai"],
              "tailed-beasts": partial.tailedBeasts.length || prev.counts["tailed-beasts"],
              teams: partial.teams.length || prev.counts.teams,
              akatsuki: partial.akatsuki.length || prev.counts.akatsuki,
              kara: partial.kara.length || prev.counts.kara,
            },
          }));
        },
      });
      hasData.current = dataset.characters.length > 0;
      setData(dataset);
      setState((prev) => ({
        ...prev,
        phase: "ready",
        progress: 1,
        message: `Databook ${APP_VERSION_LABEL} online`,
        fromCache: false,
        counts: {
          characters: dataset.characters.length,
          clans: dataset.clans.length,
          villages: dataset.villages.length,
          "kekkei-genkai": dataset.kekkeiGenkai.length,
          "tailed-beasts": dataset.tailedBeasts.length,
          teams: dataset.teams.length,
          akatsuki: dataset.akatsuki.length,
          kara: dataset.kara.length,
        },
      }));
    } catch (err) {
      setState((prev) => ({
        ...prev,
        phase: hasData.current ? "ready" : "error",
        error: err instanceof Error ? err.message : "Unknown error",
      }));
    }
  }, []);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    void run(false);
  }, [run]);

  const indexed = useMemo(() => {
    const applyTbvEnrichment = (char: Character): Character => {
      const update = TBV_CHARACTER_UPDATES[char.name];
      const extraImgs = EXTRA_IMAGES[char.name];
      const existingImgs = char.images ?? [];
      // Put EXTRA_IMAGES first so dynamic combat/TBV art replaces plain static default portraits
      const mergedImages = extraImgs?.length ? uniq([...extraImgs, ...existingImgs]) : existingImgs;

      if (!update) {
        if (mergedImages !== existingImgs) {
          return { ...char, images: mergedImages };
        }
        return char;
      }

      const personal = { ...(char.personal ?? {}) };
      if (update.extraKekkei) {
        personal.kekkeiGenkai = uniq([...toList(personal.kekkeiGenkai), ...update.extraKekkei]);
      }
      if (update.extraClassifications) {
        personal.classification = uniq([...toList(personal.classification), ...update.extraClassifications]);
      }
      if (update.extraOccupation) {
        personal.occupation = uniq([...update.extraOccupation, ...toList(personal.occupation)]);
      }
      if (update.extraJinchuriki) {
        personal.jinchūriki = uniq([...toList(personal.jinchūriki), ...update.extraJinchuriki]);
      }
      if (update.ageUpdate) {
        personal.age = { ...(personal.age ?? {}), ...update.ageUpdate };
      }
      if (update.titlesUpdate) {
        personal.titles = uniq([...(personal.titles ?? []), ...update.titlesUpdate]);
      }
      if (update.statusUpdate) {
        personal.status = update.statusUpdate;
      }

      const rank = { ...(char.rank ?? {}) };
      if (update.rankUpdate) {
        rank.ninjaRank = { ...(rank.ninjaRank ?? {}), ...update.rankUpdate };
      }

      return {
        ...char,
        images: mergedImages,
        jutsu: update.extraJutsu ? uniq([...update.extraJutsu, ...(char.jutsu ?? [])]) : char.jutsu,
        natureType: update.extraNatures ? uniq([...update.extraNatures, ...(char.natureType ?? [])]) : char.natureType,
        uniqueTraits: update.extraTraits ? uniq([...update.extraTraits, ...(char.uniqueTraits ?? [])]) : char.uniqueTraits,
        tools: update.extraTools ? uniq([...update.extraTools, ...(char.tools ?? [])]) : char.tools,
        personal,
        rank,
      };
    };

    // Merge base API characters with curated canon entries and Two Blue Vortex additions
    const rawCharacters = data.characters.slice();
    const existingNames = new Set(rawCharacters.map((c) => c.name.toLowerCase()));
    const hasAlias = (name: string) => {
      const lower = name.toLowerCase();
      if (existingNames.has(lower)) return true;
      // Avoid duplicating Amado if the base API already lists him under the mononym "Amado"
      if (lower === "amado sanzu" && existingNames.has("amado")) return true;
      return false;
    };

    for (const canonChar of CURATED_CANON_CHARACTERS) {
      if (!hasAlias(canonChar.name)) {
        rawCharacters.push(canonChar);
        existingNames.add(canonChar.name.toLowerCase());
      }
    }

    for (const tbvChar of TBV_NEW_CHARACTERS) {
      if (!hasAlias(tbvChar.name)) {
        rawCharacters.push(tbvChar);
        existingNames.add(tbvChar.name.toLowerCase());
      }
    }

    const characters = rawCharacters.map(applyTbvEnrichment);

    const byId = new Map<number, Character>();
    const byName = new Map<string, Character>();
    const byNormalizedName = new Map<string, Character>();
    const byAlias = new Map<string, Character>();
    const clanMap = new Map<string, Character[]>();
    const villageMap = new Map<string, Character[]>();
    const kekkeiMap = new Map<string, Character[]>();
    const teamMap = new Map<string, Character[]>();

    const ensure = (map: Map<string, Character[]>, key: string) => {
      let bucket = map.get(key);
      if (!bucket) {
        bucket = [];
        map.set(key, bucket);
      }
      return bucket;
    };

    let jutsuCount = 0;
    let classified = 0;
    let deceased = 0;
    const tbvCharacters: Character[] = [];

    for (const character of characters) {
      byId.set(character.id, character);
      byName.set(character.name.toLowerCase(), character);
      byNormalizedName.set(normalizeSearch(character.name), character);
      jutsuCount += character.jutsu?.length ?? 0;
      if (character.rank?.ninjaRank || character.rank?.ninjaRegistration) classified++;
      if (character.personal?.status?.toLowerCase().includes("deceas")) deceased++;

      const isTbv =
        toList(character.personal?.classification).some((c) => c.toLowerCase().includes("two blue vortex")) ||
        Boolean(character.personal?.age?.["Two Blue Vortex"]) ||
        Boolean(character.rank?.ninjaRank?.["Two Blue Vortex"]);
      if (isTbv) tbvCharacters.push(character);

      clansOf(character).forEach((clan) => ensure(clanMap, clan).push(character));
      affiliations(character).forEach((affiliation) => ensure(villageMap, affiliation).push(character));
      kekkeiOf(character).forEach((kg) => ensure(kekkeiMap, kg).push(character));
      (character.personal?.team ? (Array.isArray(character.personal.team) ? character.personal.team : [character.personal.team]) : []).forEach(
        (team) => ensure(teamMap, team).push(character),
      );
    }

    const decorated = characters.map((character) => ({ character, power: powerOf(character).score }));
    decorated.sort((a, b) => b.power - a.power || a.character.name.localeCompare(b.character.name));
    const powerById = new Map(decorated.map((entry) => [entry.character.id, entry.power]));
    const ranked = decorated.map((entry) => entry.character);

    // Populate alias lookup (canonical primary owners first, then ranked fallback)
    for (const [aliasKey, ownerName] of Object.entries(PRIMARY_ALIAS_OWNER)) {
      const target = byName.get(ownerName.toLowerCase()) ?? byNormalizedName.get(normalizeSearch(ownerName));
      if (target) byAlias.set(aliasKey, target);
    }
    for (const character of ranked) {
      for (const alias of aliasesOf(character)) {
        const key = normalizeSearch(alias);
        if (key && !byAlias.has(key)) byAlias.set(key, character);
      }
    }

    tbvCharacters.sort((a, b) => (powerById.get(b.id) ?? 0) - (powerById.get(a.id) ?? 0));

    const clanNames = uniq([...data.clans.map((clan) => clan.name), ...clanMap.keys()]).sort();
    const clanStats: ClanStat[] = clanNames.map((name) => {
      const members = (clanMap.get(name) ?? []).slice().sort((a, b) => (powerById.get(b.id) ?? 0) - (powerById.get(a.id) ?? 0));
      const top = members.slice(0, 5);
      const strength = top.length ? Math.round(top.reduce((sum, c) => sum + (powerById.get(c.id) ?? 0), 0) / top.length) : 0;
      const villageCounts = new Map<string, number>();
      members.forEach((member) => {
        const key = primaryVillage(member);
        if (key) villageCounts.set(key, (villageCounts.get(key) ?? 0) + 1);
      });
      const villages = Array.from(villageCounts.entries())
        .sort((a, b) => b[1] - a[1])
        .map(([vName]) => vName);
      return {
        name,
        members,
        strength,
        peak: members.length ? powerById.get(members[0].id) ?? 0 : 0,
        villages: villages.slice(0, 4),
        kekkeiGenkai: uniq(members.flatMap((member) => kekkeiOf(member))).slice(0, 5),
        powerhouses: members.slice(0, 4),
      };
    });

    const villageNames = uniq([...data.villages.map((village) => village.name), ...villageMap.keys()]).sort();
    const villageStats: VillageStat[] = villageNames.map((name) => {
      const members = (villageMap.get(name) ?? []).slice().sort((a, b) => (powerById.get(b.id) ?? 0) - (powerById.get(a.id) ?? 0));
      const top = members.slice(0, 10);
      const strength = top.length ? Math.round(top.reduce((sum, c) => sum + (powerById.get(c.id) ?? 0), 0) / top.length) : 0;
      return {
        name,
        members,
        strength,
        peak: members.length ? powerById.get(members[0].id) ?? 0 : 0,
        clans: uniq(members.flatMap((member) => clansOf(member))).slice(0, 6),
        powerhouses: members.slice(0, 4),
      };
    });

    const kekkeiStats = uniq([...data.kekkeiGenkai.map((kg) => kg.name), ...kekkeiMap.keys()])
      .sort((a, b) => (kekkeiMap.get(b)?.length ?? 0) - (kekkeiMap.get(a)?.length ?? 0))
      .map((name) => {
        const members = (kekkeiMap.get(name) ?? []).slice().sort((a, b) => (powerById.get(b.id) ?? 0) - (powerById.get(a.id) ?? 0));
        return { name, members, villages: uniq(members.flatMap((member) => affiliations(member))).slice(0, 4) };
      });

    const teamStats = uniq([...data.teams.map((team) => team.name), ...teamMap.keys()])
      .map((name) => {
        const members = (teamMap.get(name) ?? []).slice().sort((a, b) => (powerById.get(b.id) ?? 0) - (powerById.get(a.id) ?? 0));
        return { name, members };
      })
      .sort((a, b) => b.members.length - a.members.length);

    // Apply Two Blue Vortex updates to tailed beasts (e.g. Kurama reincarnated in Himawari)
    const enrichedBeasts = data.tailedBeasts.map(applyTbvEnrichment);

    // Enrich Akatsuki roster with enriched character records and curated canon members (e.g. Pain)
    const akatsukiNames = new Set(data.akatsuki.map((member) => member.name.toLowerCase()));
    const enrichedAkatsuki = [
      ...data.akatsuki.map((member) => byName.get(member.name.toLowerCase()) ?? applyTbvEnrichment(member)),
      ...CURATED_CANON_CHARACTERS.filter(
        (c) => !akatsukiNames.has(c.name.toLowerCase()) && affiliations(c).includes("Akatsuki"),
      ).map((c) => byName.get(c.name.toLowerCase()) ?? applyTbvEnrichment(c)),
    ];

    // Enrich Kara / Shinju roster with Two Blue Vortex operatives
    const karaIds = new Set(data.kara.map((k) => k.name.toLowerCase()));
    const enrichedKara = [
      ...data.kara.map((member) => byName.get(member.name.toLowerCase()) ?? applyTbvEnrichment(member)),
      ...TBV_NEW_CHARACTERS.filter(
        (c) =>
          !karaIds.has(c.name.toLowerCase()) &&
          !(c.name.toLowerCase() === "amado sanzu" && karaIds.has("amado")) &&
          (affiliations(c).includes("Kara") || affiliations(c).includes("Shinju")),
      ),
    ];

    const enrichedDataset: Dataset = {
      ...data,
      characters,
      tailedBeasts: enrichedBeasts,
      akatsuki: enrichedAkatsuki,
      kara: enrichedKara,
    };

    return {
      enrichedDataset,
      byId,
      byName,
      byNormalizedName,
      byAlias,
      clanStats,
      villageStats,
      kekkeiStats,
      teamStats,
      powerById,
      ranked,
      tbvCharacters,
      totals: {
        characters: characters.length,
        clans: clanStats.length,
        villages: villageStats.length,
        jutsu: jutsuCount,
        teams: teamStats.length,
        beasts: data.tailedBeasts.length,
        akatsuki: enrichedAkatsuki.length,
        kara: enrichedKara.length,
        kekkeiGenkai: kekkeiStats.length,
        classified,
        deceased,
        tbv: tbvCharacters.length,
      },
    };
  }, [data]);

  const refresh = useCallback(() => {
    void run(true);
  }, [run]);

  const findCharacter = useCallback(
    (name: string) => {
      const trimmed = name.trim().toLowerCase();
      const exact = indexed.byName.get(trimmed);
      if (exact) return exact;
      const normalized = normalizeSearch(name);
      return indexed.byNormalizedName.get(normalized) ?? indexed.byAlias.get(normalized);
    },
    [indexed],
  );

  return {
    data: indexed.enrichedDataset,
    state,
    refresh,
    findCharacter,
    byId: indexed.byId,
    byName: indexed.byName,
    clanStats: indexed.clanStats,
    villageStats: indexed.villageStats,
    kekkeiStats: indexed.kekkeiStats,
    teamStats: indexed.teamStats,
    powerById: indexed.powerById,
    ranked: indexed.ranked,
    tbvCharacters: indexed.tbvCharacters,
    totals: indexed.totals,
  };
}
