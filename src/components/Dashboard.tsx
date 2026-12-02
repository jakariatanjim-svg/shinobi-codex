/* Shinobi Codex — databook overview. One bright moment (the spotlight
   artwork); every ranking around it is a quiet ink list. */

import { useMemo } from "react";
import type { CodexActions } from "../lib/actions";
import {
  currentAge,
  formatNumber,
  highestRank,
  kekkeiOf,
  powerOf,
  primaryVillage,
  rankColor,
  shortName,
  themeFor,
  uniq,
} from "../lib/derive";
import type { ClanStat, VillageStat } from "../hooks/useDatabook";
import type { Character } from "../lib/types";
import { CharacterCard } from "./CharacterCard";
import { Icon } from "./icons";
import { Button, Meter, Pill, SectionTitle, SmartImage, Stamp, StatTile } from "./ui";

interface DashboardProps {
  characters: Character[];
  ranked: Character[];
  tbvCharacters: Character[];
  powerById: Map<number, number>;
  clanStats: ClanStat[];
  villageStats: VillageStat[];
  kekkeiStats: { name: string; members: Character[] }[];
  beasts: Character[];
  actions: CodexActions;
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
    deceased: number;
    tbv?: number;
  };
}

/* Neutral bars for every rank except the leader, which carries the accent. */
const BAR_NEUTRAL = "#303748";
const BAR_ACCENT = "#ff9d3d";

export function Dashboard({
  characters,
  ranked,
  tbvCharacters,
  powerById,
  clanStats,
  villageStats,
  kekkeiStats,
  beasts,
  actions,
  totals,
}: DashboardProps) {
  const spotlight = useMemo(() => {
    // Hero spotlight: prefer famous characters with official art.
    const preferredIds = new Set([1344, 1307, 1294, 1309, 1341, 1208]);
    let pool = ranked.filter((c) => c.images && c.images.length > 0 && preferredIds.has(c.id));
    if (pool.length === 0) pool = ranked.filter((c) => c.images && c.images.length > 0).slice(0, 24);
    if (pool.length === 0) pool = ranked.slice(0, 24);
    if (!pool.length) return null;
    const day = Math.floor(Date.now() / 86400000);
    return pool[day % pool.length];
  }, [ranked]);

  const topClans = useMemo(
    () => clanStats.slice().sort((a, b) => b.strength - a.strength || b.members.length - a.members.length).slice(0, 8),
    [clanStats],
  );
  const biggestClans = useMemo(() => clanStats.slice().sort((a, b) => b.members.length - a.members.length).slice(0, 8), [clanStats]);
  const topVillages = useMemo(
    () => villageStats.slice().sort((a, b) => b.members.length - a.members.length).slice(0, 8),
    [villageStats],
  );
  const rankMix = useMemo(() => {
    const counts = new Map<string, number>();
    characters.forEach((character) => {
      const rank = highestRank(character);
      if (rank) counts.set(rank, (counts.get(rank) ?? 0) + 1);
    });
    return Array.from(counts.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 6);
  }, [characters]);
  const kgRanking = useMemo(() => kekkeiStats.slice(0, 8), [kekkeiStats]);

  return (
    <div className="space-y-12">
      {/* ------------------------------------------------ hero */}
      <section className="card animate-rise overflow-hidden">
        <div className="grid lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <div className="p-6 sm:p-8">
            <p className="text-xs text-paper-500">A fan-made databook</p>
            <h1 className="mt-2 text-3xl font-medium leading-tight text-paper-100 sm:text-4xl">
              Every shinobi on record
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper-300 sm:text-base">
              Naruto, Shippūden and Boruto: Two Blue Vortex — {formatNumber(totals.characters)} characters with jutsu,
              bloodlines, era timelines and printed databook stats, synced from the Dattebayo archive.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Button variant="primary" size="lg" iconRight="arrow-right" onClick={() => actions.go("characters")}>
                Browse {formatNumber(totals.characters)} shinobi
              </Button>
              <Button size="lg" onClick={() => actions.category("classification", "Two Blue Vortex")}>
                Two Blue Vortex ({tbvCharacters.length})
              </Button>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              <StatTile label="Shinobi" value={formatNumber(totals.characters)} />
              <StatTile label="Clans" value={totals.clans} hint={`${biggestClans[0]?.name ?? "—"} largest`} />
              <StatTile label="Villages" value={totals.villages} hint={`${topVillages[0]?.name ?? "—"} leads`} />
              <StatTile label="Jutsu logged" value={formatNumber(totals.jutsu)} />
              <StatTile label="Kekkei genkai" value={totals.kekkeiGenkai} />
              <StatTile label="Teams" value={totals.teams} />
              <StatTile label="Akatsuki" value={totals.akatsuki} />
              <StatTile label="Tailed beasts" value={totals.beasts} />
            </div>
          </div>

          {spotlight && (
            <SpotlightCard character={spotlight} power={powerById.get(spotlight.id) ?? 0} onOpen={actions.openCharacter} />
          )}
        </div>
      </section>

      {/* ------------------------------------------------ quick categories */}
      <section>
        <SectionTitle
          kanji="門"
          kicker="Jump to a category"
          title="Enter the databook"
          subtitle="One tap switches the whole archive to that category — filters and leaderboards follow."
        />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Konohagakure", hint: "Hidden Leaf", action: () => actions.category("village", "Konohagakure"), kanji: "葉" },
            { label: "Akatsuki", hint: "Crimson dawn", action: () => actions.category("org", "Akatsuki"), kanji: "暁" },
            { label: "Jinchūriki", hint: "Beast hosts", action: () => actions.category("classification", "Jinchūriki"), kanji: "人" },
            { label: "Kage", hint: "Village leaders", action: () => actions.category("rank", "Kage"), kanji: "影" },
            { label: "Sharingan", hint: "Uchiha dōjutsu", action: () => actions.category("kekkei", "Sharingan"), kanji: "写" },
            { label: "Byakugan", hint: "Hyūga dōjutsu", action: () => actions.category("kekkei", "Byakugan"), kanji: "白" },
            { label: "Sage", hint: "Senjutsu users", action: () => actions.category("classification", "Sage"), kanji: "仙" },
            { label: "Kara", hint: "The inner shell", action: () => actions.category("org", "Kara"), kanji: "殻" },
          ].map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={item.action}
              className="card card-hover group flex cursor-pointer items-center gap-3 p-4 text-left"
            >
              <Stamp kanji={item.kanji} size={40} />
              <span className="min-w-0">
                <span className="block truncate text-sm font-medium text-paper-100">{item.label}</span>
                <span className="block truncate text-xs text-paper-500">{item.hint}</span>
              </span>
              <Icon name="arrow-right" className="ml-auto shrink-0 text-paper-500 transition-colors group-hover:text-ember-300" />
            </button>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ Boruto: Two Blue Vortex */}
      {tbvCharacters.length > 0 && (
        <section className="card p-5 sm:p-6">
          <SectionTitle
            kanji="渦"
            kicker="Manga canon"
            title="Boruto: Two Blue Vortex"
            subtitle="Timeskip shinobi, Shinjutsu cyborgs and the sentient Divine Trees, with manga artwork and updated jutsu."
            right={
              <Button iconRight="arrow-right" onClick={() => actions.category("classification", "Two Blue Vortex")}>
                View all {tbvCharacters.length}
              </Button>
            }
          />
          <div className="scroll-rail -mx-1 flex gap-4 overflow-x-auto px-1 pb-2">
            {tbvCharacters.map((character, index) => (
              <div key={character.id} className="w-[200px] shrink-0">
                <CharacterCard character={character} index={index} onOpen={actions.openCharacter} compact />
              </div>
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------ strongest shinobi */}
      <section>
        <SectionTitle
          kanji="力"
          kicker="Chakra index"
          title="Strongest shinobi on record"
          subtitle="The Chakra Index blends recorded jutsu, nature transformations, kekkei genkai, rank and classification into one comparable score."
          right={
            <Button variant="ghost" iconRight="arrow-right" onClick={() => actions.go("characters")}>
              Full roster
            </Button>
          }
        />
        <div className="scroll-rail -mx-1 flex gap-4 overflow-x-auto px-1 pb-3">
          {ranked.slice(0, 12).map((character, index) => (
            <div key={character.id} className="w-[200px] shrink-0">
              <CharacterCard character={character} index={index} onOpen={actions.openCharacter} compact />
            </div>
          ))}
        </div>
      </section>

      {/* ------------------------------------------------ clan rankings */}
      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2.5 text-base font-medium text-paper-100">
              <Stamp kanji="族" size={24} /> Mightiest clans
            </h3>
            <Button variant="ghost" onClick={() => actions.go("clans")}>
              All clans
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-paper-500">Ranked by the average Chakra Index of their five strongest shinobi.</p>
          <div className="mt-3">
            {topClans.map((clan, index) => (
              <ClanRow key={clan.name} clan={clan} index={index} onOpen={actions.category} onCharacter={actions.openCharacter} />
            ))}
          </div>
        </div>

        <div className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2.5 text-base font-medium text-paper-100">
              <Stamp kanji="族" size={24} /> Largest bloodlines
            </h3>
            <Button variant="ghost" onClick={() => actions.go("clans")}>
              All clans
            </Button>
          </div>
          <p className="mt-1.5 text-xs text-paper-500">Ranked by how many members appear in the databook.</p>
          <div className="mt-3">
            {biggestClans.map((clan, index) => (
              <ClanRow
                key={clan.name}
                clan={clan}
                index={index}
                mode="size"
                onOpen={actions.category}
                onCharacter={actions.openCharacter}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------ villages + rank/kekkei */}
      <section className="grid gap-4 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
        <div className="card p-5">
          <div className="flex items-center justify-between gap-3">
            <h3 className="flex items-center gap-2.5 text-base font-medium text-paper-100">
              <Stamp kanji="里" size={24} /> Hidden village strength
            </h3>
            <Button variant="ghost" onClick={() => actions.go("villages")}>
              Village reports
            </Button>
          </div>
          <div className="mt-3">
            {topVillages.map((village, index) => {
              const theme = themeFor(village.name);
              const pct = (village.members.length / Math.max(1, characters.length)) * 100;
              return (
                <button
                  key={village.name}
                  type="button"
                  onClick={() => actions.category("village", village.name)}
                  className="block w-full cursor-pointer border-b border-line py-3 text-left last:border-0"
                >
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="flex min-w-0 items-center gap-2 text-sm font-medium text-paper-100">
                      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: theme.accent }} />
                      <span className="truncate">{village.name}</span>
                    </span>
                    <span className="tabular shrink-0 font-mono text-xs text-paper-500">
                      {formatNumber(village.members.length)} shinobi · peak {village.peak}
                    </span>
                  </div>
                  <div className="mt-2">
                    <Meter value={pct} color={index === 0 ? BAR_ACCENT : BAR_NEUTRAL} height={4} />
                  </div>
                  <div className="mt-1.5 flex flex-wrap gap-x-1.5 text-xs text-paper-500">
                    {village.powerhouses.slice(0, 4).map((member) => (
                      <span key={member.id}>{member.name}</span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="flex items-center gap-2.5 text-base font-medium text-paper-100">
              <Stamp kanji="位" size={24} /> Rank distribution
            </h3>
            <div className="mt-3">
              {rankMix.map((entry, index) => (
                <button
                  key={entry.label}
                  type="button"
                  onClick={() => actions.category("rank", entry.label)}
                  className="block w-full cursor-pointer border-b border-line py-2.5 text-left last:border-0"
                >
                  <div className="flex items-center justify-between text-xs">
                    <span className="flex items-center gap-2 text-paper-300">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: rankColor(entry.label) }} />
                      {entry.label}
                    </span>
                    <span className="tabular font-mono text-paper-500">{formatNumber(entry.count)}</span>
                  </div>
                  <div className="mt-1.5">
                    <Meter
                      value={(entry.count / Math.max(1, characters.length)) * 100}
                      color={index === 0 ? BAR_ACCENT : BAR_NEUTRAL}
                      height={4}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="card p-5">
            <h3 className="flex items-center gap-2.5 text-base font-medium text-paper-100">
              <Stamp kanji="血" size={24} /> Bloodline limits
            </h3>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {kgRanking.map((item) => (
                <button key={item.name} type="button" className="cursor-pointer" onClick={() => actions.category("kekkei", item.name)}>
                  <Pill>
                    {item.name} <span className="tabular font-mono text-paper-500">{item.members.length}</span>
                  </Pill>
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => actions.go("beasts")}
              className="card-hover mt-4 flex w-full cursor-pointer items-center gap-3 rounded-lg border border-line bg-ink-800 p-3 text-left"
            >
              <Stamp kanji="尾" size={36} />
              <span className="min-w-0">
                <span className="block text-sm font-medium text-paper-100">Tailed beasts</span>
                <span className="block truncate text-xs text-paper-500">
                  {beasts.length} bijū catalogued with jinchūriki and techniques
                </span>
              </span>
              <Icon name="arrow-right" className="ml-auto shrink-0 text-paper-500" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SpotlightCard({
  character,
  power,
  onOpen,
}: {
  character: Character;
  power: number;
  onOpen: (character: Character) => void;
}) {
  const theme = themeFor(primaryVillage(character));
  const kg = kekkeiOf(character);
  const age = currentAge(character);

  return (
    <button
      type="button"
      onClick={() => onOpen(character)}
      className="group relative flex min-h-[320px] cursor-pointer flex-col justify-end overflow-hidden border-t border-line text-left lg:border-t-0 lg:border-l"
    >
      <div className="absolute inset-0">
        <SmartImage
          src={character.images?.[character.images.length > 1 ? 1 : 0]}
          name={character.name}
          alt={character.name}
          width={760}
          className="h-full w-full"
          eager
        />
      </div>
      <div className="portrait-scrim absolute inset-0" />

      <div className="relative p-5 sm:p-6">
        <p className="font-mono text-[11px] text-paper-300">Shinobi of the day</p>
        <h3 className="mt-1 text-2xl font-medium text-paper-100 transition-colors group-hover:text-ember-300 sm:text-3xl">
          {character.name}
        </h3>
        <p className="mt-1 flex items-center gap-1.5 text-sm text-paper-300">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: theme.accent }} />
          {primaryVillage(character) ? shortName(primaryVillage(character)!) : "Wandering"} · {highestRank(character) ?? "Unranked"}
          {age !== null && ` · Age ${age}`}
        </p>
        {kg.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {kg.slice(0, 3).map((entry) => (
              <Pill key={entry}>{entry}</Pill>
            ))}
          </div>
        )}
        <div className="mt-4 flex items-baseline gap-2">
          <span className="tabular font-mono text-2xl font-medium text-ember-300">{power}</span>
          <span className="text-xs text-paper-500">chakra index</span>
          <span className="ml-auto flex items-center gap-1.5 text-xs text-paper-300 transition-colors group-hover:text-ember-300">
            Open profile <Icon name="arrow-right" size={14} />
          </span>
        </div>
        <div className="mt-2">
          <Meter value={power} color={BAR_ACCENT} height={4} />
        </div>
      </div>
    </button>
  );
}

function ClanRow({
  clan,
  index,
  mode = "strength",
  onOpen,
  onCharacter,
}: {
  clan: ClanStat;
  index: number;
  mode?: "strength" | "size";
  onOpen: CodexActions["category"];
  onCharacter: (character: Character) => void;
}) {
  const value = mode === "strength" ? clan.strength : Math.min(100, clan.members.length * 6);
  const leader = index === 0;
  return (
    <div className="border-b border-line py-3 last:border-0">
      <div className="flex items-center gap-3">
        <span className="tabular w-5 shrink-0 font-mono text-xs text-paper-500">{index + 1}</span>
        <button type="button" onClick={() => onOpen("clan", clan.name)} className="min-w-0 flex-1 cursor-pointer text-left">
          <span className="block truncate text-sm font-medium text-paper-100 transition-colors hover:text-ember-300">
            {clan.name}
          </span>
          <span className="block truncate text-xs text-paper-500">
            {clan.members.length} members · {clan.villages.map(shortName).join(", ") || "unaffiliated"}
            {uniq(clan.kekkeiGenkai).length > 0 && ` · ${uniq(clan.kekkeiGenkai).slice(0, 2).join(" / ")}`}
          </span>
        </button>
        <span className="hidden shrink-0 items-center gap-1 sm:flex">
          {clan.powerhouses.slice(0, 3).map((member) => (
            <button
              key={member.id}
              type="button"
              title={`${member.name} · ${powerOf(member).score}`}
              onClick={() => onCharacter(member)}
              className="h-6 w-6 cursor-pointer overflow-hidden rounded-full border border-line"
            >
              <SmartImage src={member.images?.[0]} name={member.name} alt={member.name} width={90} className="h-full w-full" />
            </button>
          ))}
        </span>
        <span className={`tabular ml-auto shrink-0 font-mono text-sm ${leader ? "text-ember-300" : "text-paper-100"}`}>
          {mode === "strength" ? clan.strength : clan.members.length}
        </span>
      </div>
      <div className="mt-2 pl-8">
        <Meter value={value} color={leader ? BAR_ACCENT : BAR_NEUTRAL} height={4} />
      </div>
    </div>
  );
}
