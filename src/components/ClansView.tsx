/* Shinobi Codex — clan archive & leaderboards */

import { useMemo, useState } from "react";
import type { CodexActions } from "../lib/actions";
import { formatNumber, initials, kekkeiOf, powerOf, primaryVillage, shortName, themeFor, uniq } from "../lib/derive";
import type { ClanStat } from "../hooks/useDatabook";
import type { Character } from "../lib/types";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Button, Chip, EmptyState, Meter, Pill, SectionTitle, SmartImage, SortSelect, Toggle } from "./ui";

type ClanSort = "strength" | "size" | "peak" | "name";

const SORTS: { value: ClanSort; label: string }[] = [
  { value: "strength", label: "Most powerful" },
  { value: "size", label: "Largest" },
  { value: "peak", label: "Peak member" },
  { value: "name", label: "A → Z" },
];

const DOJUTSU_LIST = ["Sharingan", "Byakugan", "Rinnegan", "Tenseigan", "Jōgan", "Senrigan", "Ketsuryūgan", "Mangekyō Sharingan", "Ranmaru's Kekkei Genkai"];

const BAR_NEUTRAL = "#303748";
const BAR_ACCENT = "#ff9d3d";

interface ClansViewProps {
  clanStats: ClanStat[];
  actions: CodexActions;
}

export function ClansView({ clanStats, actions }: ClansViewProps) {
  const [sort, setSort] = useState<ClanSort>("strength");
  const [query, setQuery] = useState("");
  const [minMembers, setMinMembers] = useState(1);
  const [dōjutsuOnly, setDōjutsuOnly] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);

  const clans = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return clanStats
      .filter((clan) => clan.members.length >= minMembers)
      .filter((clan) => (needle ? clan.name.toLowerCase().includes(needle) : true))
      .filter((clan) => (dōjutsuOnly ? clan.kekkeiGenkai.some((entry) => DOJUTSU_LIST.includes(entry)) : true))
      .sort((a, b) => {
        switch (sort) {
          case "size":
            return b.members.length - a.members.length;
          case "peak":
            return b.peak - a.peak;
          case "name":
            return a.name.localeCompare(b.name);
          default:
            return b.strength - a.strength;
        }
      });
  }, [clanStats, minMembers, query, dōjutsuOnly, sort]);

  const medals = useMemo(() => {
    const byStrength = clanStats.slice().sort((a, b) => b.strength - a.strength);
    const bySize = clanStats.slice().sort((a, b) => b.members.length - a.members.length);
    return {
      strongest: byStrength[0] ?? null,
      largest: bySize[0] ?? null,
      peak: clanStats.slice().sort((a, b) => b.peak - a.peak)[0] ?? null,
      widest: clanStats.slice().sort((a, b) => b.villages.length - a.villages.length)[0] ?? null,
    };
  }, [clanStats]);

  return (
    <div className="space-y-8">
      <SectionTitle
        kanji="族"
        kicker="Bloodlines"
        title="Clan archive"
        subtitle={`${formatNumber(clanStats.length)} clans indexed from the Dattebayo databook. Strength is the average Chakra Index of a clan's five strongest members.`}
      />

      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <CrownCard label="Most powerful" clan={medals.strongest} metric={(clan) => `${clan.strength} index`} onClick={actions.category} />
        <CrownCard label="Largest clan" clan={medals.largest} metric={(clan) => `${clan.members.length} members`} onClick={actions.category} />
        <CrownCard label="Highest peak" clan={medals.peak} metric={(clan) => `${clan.peak} index`} onClick={actions.category} />
        <CrownCard label="Most widespread" clan={medals.widest} metric={(clan) => `${clan.villages.length} villages`} onClick={actions.category} />
      </div>

      <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="card h-fit p-4 xl:sticky xl:top-[120px]">
          <h3 className="text-sm font-medium text-paper-100">Clan filters</h3>
          <input
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search clans"
            aria-label="Search clans"
            className="mt-3 h-9 w-full rounded-lg border border-line bg-ink-900 px-3 text-sm text-paper-100 placeholder:text-paper-500 focus:border-ember-400/50 focus:outline-none"
          />
          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-paper-500">
              <span>Minimum members</span>
              <span className="tabular font-mono text-paper-300">{minMembers}</span>
            </div>
            <input
              type="range"
              min={1}
              max={30}
              value={minMembers}
              onChange={(event) => setMinMembers(Number(event.target.value))}
              aria-label="Minimum members"
              className="mt-2 w-full accent-ember-400"
            />
          </div>
          <div className="mt-4">
            <Toggle label="Dōjutsu wielders only" checked={dōjutsuOnly} onChange={setDōjutsuOnly} />
          </div>
          <div className="mt-4 flex flex-wrap gap-1.5">
            {DOJUTSU_LIST.slice(0, 6).map((entry) => (
              <Chip key={entry} onClick={() => actions.category("kekkei", entry)}>
                {entry.replace("'s Kekkei Genkai", "")}
              </Chip>
            ))}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-paper-500">
            {formatNumber(clans.length)} clans match the current filters, covering{" "}
            {formatNumber(clans.reduce((sum, clan) => sum + clan.members.length, 0))} shinobi.
          </p>
        </aside>

        <section>
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs text-paper-500">
              <span className="tabular font-mono text-paper-100">{clans.length}</span> clans
            </p>
            <div className="ml-auto">
              <SortSelect label="Rank by" value={sort} options={SORTS} onChange={setSort} />
            </div>
          </div>

          {clans.length === 0 ? (
            <div className="mt-6">
              <EmptyState title="No clan matches those filters" hint="Lower the member threshold or clear the search." />
            </div>
          ) : (
            <div className="mt-4 space-y-3">
              {clans.map((clan, index) => (
                <ClanCard
                  key={clan.name}
                  clan={clan}
                  rank={index + 1}
                  expanded={expanded === clan.name}
                  onToggle={() => setExpanded((prev) => (prev === clan.name ? null : clan.name))}
                  onCategory={actions.category}
                  onCharacter={actions.openCharacter}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function CrownCard({
  label,
  clan,
  metric,
  onClick,
}: {
  label: string;
  clan: ClanStat | null;
  metric: (clan: ClanStat) => string;
  onClick: (dimension: "clan", value: string) => void;
}) {
  if (!clan) return null;
  return (
    <button type="button" onClick={() => onClick("clan", clan.name)} className="card card-hover cursor-pointer p-4 text-left">
      <p className="text-xs text-paper-500">{label}</p>
      <p className="mt-1 truncate text-lg font-medium text-paper-100">{clan.name}</p>
      <p className="tabular mt-1 font-mono text-sm text-ember-300">{metric(clan)}</p>
    </button>
  );
}

function ClanCard({
  clan,
  rank,
  expanded,
  onToggle,
  onCategory,
  onCharacter,
}: {
  clan: ClanStat;
  rank: number;
  expanded: boolean;
  onToggle: () => void;
  onCategory: CodexActions["category"];
  onCharacter: (character: Character) => void;
}) {
  const withArt = clan.members.filter((member) => member.images?.length);
  const leader = rank === 1;

  return (
    <div className="card overflow-hidden">
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={expanded}
        className="flex w-full cursor-pointer items-center gap-3 p-4 text-left"
      >
        <span className="tabular w-6 shrink-0 font-mono text-xs text-paper-500">{rank}</span>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg border border-line bg-ink-800 font-mono text-sm text-paper-300">
          {initials(clan.name)}
        </span>

        <span className="min-w-0 flex-1">
          <span className="block truncate text-base font-medium text-paper-100">{clan.name}</span>
          <span className="block text-xs text-paper-500">
            {clan.members.length} {clan.members.length === 1 ? "member" : "members"}
          </span>
        </span>

        <span className="hidden w-36 shrink-0 sm:block">
          <span className="flex items-baseline justify-between text-xs text-paper-500">
            <span>Strength</span>
            <span className={cn("tabular font-mono", leader ? "text-ember-300" : "text-paper-100")}>{clan.strength}</span>
          </span>
          <span className="mt-1 block">
            <Meter value={clan.strength} color={leader ? BAR_ACCENT : BAR_NEUTRAL} height={4} />
          </span>
          <span className="mt-1 flex items-baseline justify-between text-xs text-paper-500">
            <span>Peak</span>
            <span className="tabular font-mono text-paper-300">{clan.peak}</span>
          </span>
        </span>

        <span className="hidden shrink-0 items-center gap-1 lg:flex">
          {withArt.slice(0, 4).map((member) => (
            <span key={member.id} className="h-9 w-9 overflow-hidden rounded-full border border-line">
              <SmartImage src={member.images?.[0]} name={member.name} alt={member.name} width={100} className="h-full w-full" />
            </span>
          ))}
        </span>

        <Icon name="chevron-down" className={cn("shrink-0 text-paper-500 transition-transform", expanded && "rotate-180")} />
      </button>

      <div className="-mt-1 flex flex-wrap gap-1.5 px-4 pb-3">
        {clan.villages.slice(0, 3).map((village) => (
          <button key={village} type="button" className="cursor-pointer" onClick={() => onCategory("village", village)}>
            <Pill color={themeFor(village).accent}>{shortName(village)}</Pill>
          </button>
        ))}
        {clan.kekkeiGenkai.slice(0, 3).map((kg) => (
          <button key={kg} type="button" className="cursor-pointer" onClick={() => onCategory("kekkei", kg)}>
            <Pill>{kg}</Pill>
          </button>
        ))}
      </div>

      {expanded && (
        <div className="animate-fade border-t border-line bg-ink-900 p-4">
          <div className="flex flex-wrap items-center gap-3">
            <p className="text-xs text-paper-500">Roster</p>
            <Button variant="ghost" className="ml-auto" iconRight="arrow-right" onClick={() => onCategory("clan", clan.name)}>
              Open in character browser
            </Button>
          </div>
          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
            {clan.members.slice(0, 18).map((member) => (
              <button
                key={member.id}
                type="button"
                onClick={() => onCharacter(member)}
                className="card-hover flex cursor-pointer items-center gap-3 rounded-lg border border-line bg-ink-850 p-2 text-left"
              >
                <span className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-line">
                  <SmartImage src={member.images?.[0]} name={member.name} alt={member.name} width={120} className="h-full w-full" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-sm font-medium text-paper-100">{member.name}</span>
                  <span className="block truncate text-xs text-paper-500">
                    {powerOf(member).score} index · {uniq(kekkeiOf(member)).slice(0, 1).join("") || primaryVillage(member) || "—"}
                  </span>
                </span>
              </button>
            ))}
          </div>
          {clan.members.length > 18 && (
            <p className="mt-3 text-center text-xs text-paper-500">+{clan.members.length - 18} more in the full browser</p>
          )}
        </div>
      )}
    </div>
  );
}
