/* Shinobi Codex — the faceted shinobi browser */

import { useMemo, useState } from "react";
import { DIMENSIONS, SORT_OPTIONS, activeFacetCount, type CharacterFilter, type Dimension } from "../lib/filters";
import { clansOf, formatNumber, highestRank, powerOf, primaryVillage, rankColor, shortName } from "../lib/derive";
import { facetOptions, runQuery } from "../lib/query";
import type { Character } from "../lib/types";
import { cn } from "../utils/cn";
import { CharacterCard } from "./CharacterCard";
import { Icon } from "./icons";
import { Button, Chip, EmptyState, Meter, SmartImage, SortSelect, Stamp, Toggle } from "./ui";

const PAGE = 24;
const BAR_NEUTRAL = "#303748";

interface CharactersViewProps {
  characters: Character[];
  powerById: Map<number, number>;
  filter: CharacterFilter;
  onChange: (next: CharacterFilter) => void;
  onOpen: (character: Character) => void;
}

export function CharactersView({ characters, powerById, filter, onChange, onOpen }: CharactersViewProps) {
  const [dimension, setDimension] = useState<Dimension>("village");
  const [dense, setDense] = useState(false);
  const [visible, setVisible] = useState(PAGE);
  const [filtersOpen, setFiltersOpen] = useState(false);

  const { results, scoped } = useMemo(
    () => runQuery(characters, filter, powerById, dimension),
    [characters, filter, powerById, dimension],
  );

  const options = useMemo(() => facetOptions(scoped, dimension), [scoped, dimension]);
  const banner = useMemo(() => buildBanner(results, powerById), [results, powerById]);
  const signature = `${JSON.stringify(filter.facets)}|${filter.sort}|${filter.query}|${filter.minPower}|${filter.artworkOnly}`;

  const setFacet = (key: Dimension, value: string | undefined) => {
    const facets = { ...filter.facets, [key]: value };
    if (value === undefined) delete facets[key];
    onChange({ ...filter, facets });
    setVisible(PAGE);
  };

  const activeValue = filter.facets[dimension];
  const activeCount = activeFacetCount(filter);

  return (
    <div className="grid gap-6 xl:grid-cols-[280px_minmax(0,1fr)]">
      {/* ------------------------------------------------ filters */}
      <aside className="xl:sticky xl:top-[120px] xl:self-start">
        <div className="mb-3 xl:hidden">
          <Button
            className="w-full justify-between"
            onClick={() => setFiltersOpen(!filtersOpen)}
            aria-expanded={filtersOpen}
          >
            <span className="flex items-center gap-2">
              <Icon name="sliders" />
              Filters
              {activeCount > 0 && <span className="tabular font-mono text-xs text-ember-300">{activeCount} active</span>}
            </span>
            <Icon name="chevron-down" className={cn("transition-transform", filtersOpen && "rotate-180")} />
          </Button>
        </div>

        <div className={cn("card p-4", !filtersOpen && "hidden xl:block")}>
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-medium text-paper-100">Filters</h3>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={() => onChange({ ...filter, facets: {}, query: "", minPower: 0, artworkOnly: false })}
                className="cursor-pointer text-xs text-paper-500 transition-colors hover:text-negative"
              >
                Reset
              </button>
            )}
          </div>

          <label className="mt-3 flex h-9 items-center gap-2 rounded-lg border border-line bg-ink-900 px-3 transition-colors focus-within:border-ember-400/50">
            <Icon name="search" size={14} className="shrink-0 text-paper-500" />
            <input
              value={filter.query}
              onChange={(event) => onChange({ ...filter, query: event.target.value })}
              placeholder="Name, jutsu, clan"
              aria-label="Filter by name, jutsu or clan"
              className="w-full bg-transparent text-sm text-paper-100 placeholder:text-paper-500 focus:outline-none"
            />
          </label>

          <div className="mt-3">
            <Toggle
              label="Official artwork only"
              checked={filter.artworkOnly}
              onChange={(next) => onChange({ ...filter, artworkOnly: next })}
            />
          </div>

          <div className="mt-4">
            <div className="flex items-center justify-between text-xs text-paper-500">
              <span>Min chakra index</span>
              <span className="tabular font-mono text-paper-300">{filter.minPower}</span>
            </div>
            <input
              type="range"
              min={0}
              max={95}
              value={filter.minPower}
              onChange={(event) => onChange({ ...filter, minPower: Number(event.target.value) })}
              aria-label="Minimum chakra index"
              className="mt-2 w-full accent-ember-400"
            />
          </div>

          <div className="mt-4">
            {DIMENSIONS.map((item) => (
              <FilterSection
                key={item.id}
                label={item.label}
                kanji={item.kanji}
                options={facetOptions(scoped, item.id)}
                active={filter.facets[item.id]}
                onSelect={(value) => setFacet(item.id, value === filter.facets[item.id] ? undefined : value)}
              />
            ))}
          </div>
        </div>
      </aside>

      {/* ------------------------------------------------ categories + grid */}
      <section className="min-w-0">
        <div className="scroll-rail -mx-1 flex gap-1 overflow-x-auto px-1 pb-1" role="tablist" aria-label="Filter dimension">
          {DIMENSIONS.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={dimension === item.id}
              onClick={() => setDimension(item.id)}
              className={cn(
                "flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3",
                dimension === item.id ? "bg-ink-800 text-paper-100" : "text-paper-300 hover:bg-ink-850 hover:text-paper-100",
              )}
            >
              <Stamp kanji={item.kanji} size={20} active={dimension === item.id} />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>

        <div className="scroll-rail mt-3 flex gap-2 overflow-x-auto pb-2">
          <Chip active={!activeValue} onClick={() => setFacet(dimension, undefined)}>
            All · <span className="tabular font-mono">{formatNumber(scoped.length)}</span>
          </Chip>
          {options.slice(0, 40).map((option) => {
            const selected = activeValue === option.value;
            return (
              <Chip
                key={option.value}
                active={selected}
                onClick={() => setFacet(dimension, option.value === activeValue ? undefined : option.value)}
                title={`${option.value} — ${option.count} shinobi`}
              >
                {shorten(option.value)}
                <span className="tabular font-mono text-paper-500">{option.count}</span>
              </Chip>
            );
          })}
        </div>

        <div key={`${dimension}-${activeValue ?? "all"}`} className="card animate-rise mt-4 p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-xs text-paper-500">{DIMENSIONS.find((item) => item.id === dimension)?.label}</p>
              <h2 className="mt-0.5 text-xl font-medium text-paper-100 sm:text-2xl">
                {activeValue ?? "Every recorded shinobi"}
              </h2>
              <p className="mt-1 max-w-xl text-sm leading-relaxed text-paper-300">{banner.summary}</p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-2">
              <MiniStat label="Shinobi" value={formatNumber(results.length)} />
              <MiniStat label="Avg index" value={String(banner.average)} />
              <MiniStat label="Clans" value={String(banner.clans)} />
              <MiniStat label="Villages" value={String(banner.villages)} />
            </div>
          </div>

          {banner.strongest && (
            <div className="mt-4 flex flex-wrap items-center gap-3 rounded-lg border border-line bg-ink-900 p-3">
              <div className="h-12 w-12 shrink-0 overflow-hidden rounded-md border border-line">
                <SmartImage
                  src={banner.strongest.images?.[0]}
                  name={banner.strongest.name}
                  alt={banner.strongest.name}
                  width={160}
                  className="h-full w-full"
                />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-paper-500">Strongest on record</p>
                <button
                  type="button"
                  onClick={() => onOpen(banner.strongest!)}
                  className="cursor-pointer truncate text-sm font-medium text-paper-100 transition-colors hover:text-ember-300"
                >
                  {banner.strongest.name}
                </button>
                <p className="text-xs text-paper-500">
                  Chakra index {powerOf(banner.strongest).score} · {powerOf(banner.strongest).tier}
                </p>
              </div>
              <div className="ml-auto hidden min-w-[180px] flex-1 gap-2 sm:block">
                {banner.rankMix.slice(0, 4).map((entry, index) => (
                  <div key={entry.label} className="mb-1.5">
                    <div className="flex justify-between text-xs text-paper-500">
                      <span className="flex items-center gap-1.5">
                        <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: rankColor(entry.label) }} />
                        {entry.label}
                      </span>
                      <span className="tabular font-mono">{entry.count}</span>
                    </div>
                    <Meter
                      value={(entry.count / Math.max(1, results.length)) * 100}
                      color={index === 0 ? "#ff9d3d" : BAR_NEUTRAL}
                      height={4}
                    />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <p className="text-xs text-paper-500">
            <span className="tabular font-mono text-paper-100">{formatNumber(results.length)}</span> results
          </p>
          <div className="ml-auto flex flex-wrap items-center gap-2">
            <SortSelect label="Sort" value={filter.sort} options={SORT_OPTIONS} onChange={(sort) => onChange({ ...filter, sort })} />
            <Button onClick={() => setDense((prev) => !prev)} aria-pressed={dense}>
              {dense ? "Comfortable" : "Dense"}
            </Button>
          </div>
        </div>

        {Object.entries(filter.facets).filter(([, value]) => Boolean(value)).length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2">
            {Object.entries(filter.facets)
              .filter(([, value]) => Boolean(value))
              .map(([key, value]) => (
                <Chip key={key} active onClick={() => setFacet(key as Dimension, undefined)}>
                  {shorten(String(value))} <Icon name="x" size={12} />
                </Chip>
              ))}
          </div>
        )}

        {results.length === 0 ? (
          <div className="mt-6">
            <EmptyState title="No shinobi match these filters" hint="Try clearing a filter or lowering the chakra index." />
          </div>
        ) : (
          <>
            <div
              key={signature}
              className={cn(
                "mt-5 grid gap-4",
                dense
                  ? "grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 2xl:grid-cols-5"
                  : "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4",
              )}
            >
              {results.slice(0, visible).map((character, index) => (
                <CharacterCard key={character.id} character={character} index={index} onOpen={onOpen} compact={dense} />
              ))}
            </div>

            {visible < results.length && (
              <div className="mt-8 flex justify-center">
                <Button size="lg" onClick={() => setVisible((prev) => prev + PAGE * 2)}>
                  Show {Math.min(PAGE * 2, results.length - visible)} more
                </Button>
              </div>
            )}
          </>
        )}
      </section>
    </div>
  );
}

function shorten(value: string): string {
  return value.length > 22 ? `${value.slice(0, 21)}…` : value;
}

function MiniStat({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-xs text-paper-500">{label}</p>
      <p className="tabular font-mono text-lg font-medium text-paper-100">{value}</p>
    </div>
  );
}

function FilterSection({
  label,
  kanji,
  options,
  active,
  onSelect,
}: {
  label: string;
  kanji: string;
  options: { value: string; count: number }[];
  active?: string;
  onSelect: (value: string) => void;
}) {
  const [expanded, setExpanded] = useState(false);
  const [search, setSearch] = useState("");
  if (options.length === 0) return null;
  const filtered = search ? options.filter((item) => item.value.toLowerCase().includes(search.toLowerCase())) : options;
  const shown = expanded ? filtered : filtered.slice(0, 6);

  return (
    <div className="border-b border-line py-3 last:border-0">
      <button type="button" onClick={() => setExpanded((prev) => !prev)} className="flex w-full cursor-pointer items-center gap-2 text-left">
        <Stamp kanji={kanji} size={20} />
        <span className="text-xs font-medium text-paper-300">{label}</span>
        {active && <span className="ml-auto max-w-[110px] truncate text-[11px] text-ember-300">{active}</span>}
        <Icon
          name="chevron-down"
          size={14}
          className={cn("shrink-0 text-paper-500 transition-transform", active ? "ml-1" : "ml-auto", expanded && "rotate-180")}
        />
      </button>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {shown.map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => onSelect(item.value)}
            aria-pressed={active === item.value}
            className={cn(
              "inline-flex h-7 cursor-pointer items-center gap-1 rounded-md border px-2 text-[11px] whitespace-nowrap",
              active === item.value
                ? "border-ember-400/40 bg-ember-400/10 text-ember-300"
                : "border-line bg-ink-800 text-paper-300 hover:border-line-strong hover:text-paper-100",
            )}
          >
            {shorten(item.value)} <span className="tabular font-mono text-paper-500">{item.count}</span>
          </button>
        ))}
      </div>
      {expanded && filtered.length > 12 && (
        <input
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          placeholder={`Filter ${label.toLowerCase()}`}
          aria-label={`Filter ${label.toLowerCase()} options`}
          className="mt-2 h-8 w-full rounded-lg border border-line bg-ink-900 px-3 text-xs text-paper-100 placeholder:text-paper-500 focus:border-ember-400/50 focus:outline-none"
        />
      )}
      {filtered.length > 6 && (
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="mt-2 cursor-pointer text-xs text-paper-500 transition-colors hover:text-ember-300"
        >
          {expanded ? "Show less" : `Show all ${filtered.length}`}
        </button>
      )}
    </div>
  );
}

function buildBanner(results: Character[], powerById: Map<number, number>) {
  if (results.length === 0) {
    return {
      summary: "Widen the filters to bring these shinobi back into view.",
      average: 0,
      clans: 0,
      villages: 0,
      strongest: null as Character | null,
      rankMix: [] as { label: string; count: number }[],
    };
  }
  const clans = new Set<string>();
  const villages = new Set<string>();
  const ranks = new Map<string, number>();
  let totalPower = 0;
  let strongest = results[0];
  for (const character of results) {
    const score = powerById.get(character.id) ?? 0;
    totalPower += score;
    if (score > (powerById.get(strongest.id) ?? 0)) strongest = character;
    if (character.personal?.clan) {
      const first = Array.isArray(character.personal.clan) ? character.personal.clan[0] : character.personal.clan;
      if (first) clans.add(first);
    }
    const village = primaryVillage(character);
    if (village) villages.add(village);
    const rank = highestRank(character);
    if (rank) ranks.set(rank, (ranks.get(rank) ?? 0) + 1);
  }
  const topClan = modeOf(countBy(results, (c) => clansOf(c)[0]));
  const topVillage = modeOf(countBy(results, (c) => primaryVillage(c)));
  return {
    summary: [
      `${formatNumber(results.length)} fighters`,
      topClan ? `most from the ${topClan} clan` : null,
      topVillage ? `largely out of ${shortName(topVillage)}` : null,
      strongest ? `${strongest.name} tops the field at index ${powerById.get(strongest.id) ?? 0}` : null,
    ]
      .filter(Boolean)
      .join(" · "),
    average: Math.round(totalPower / results.length),
    clans: clans.size,
    villages: villages.size,
    strongest,
    rankMix: Array.from(ranks.entries())
      .map(([label, count]) => ({ label, count }))
      .sort((a, b) => b.count - a.count),
  };
}

function countBy(items: Character[], pick: (c: Character) => string | null | undefined) {
  const map = new Map<string, number>();
  for (const item of items) {
    const key = pick(item);
    if (key) map.set(key, (map.get(key) ?? 0) + 1);
  }
  return map;
}

function modeOf(map: Map<string, number>): string | null {
  let best: string | null = null;
  let max = 0;
  map.forEach((count, key) => {
    if (count > max) {
      max = count;
      best = key;
    }
  });
  return best;
}
