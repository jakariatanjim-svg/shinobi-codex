/* Shinobi Codex — Era Timeline explorer.
   Every character in the databook has a timeline; the major cast have
   hand-authored ones, everyone else gets a timeline derived from their own
   recorded age brackets, ranks and measurements. */

import { useDeferredValue, useMemo, useState } from "react";
import type { Character } from "../lib/types";
import { currentAge, formatNumber, powerOf, primaryVillage, shortName, themeFor } from "../lib/derive";
import { eraCountLabel, hasAuthoredTimeline, timelineFor } from "../lib/eras";
import { useMultiSourceImages } from "../lib/imageSources";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Button, Chip, EmptyState, Meter, Pill, SectionTitle, SmartImage, Stamp } from "./ui";

const PAGE = 30;
const BAR_NEUTRAL = "#303748";
const BAR_ACCENT = "#ff9d3d";

interface VersionsViewProps {
  characters: Character[];
  ranked: Character[];
  selected: Character | null;
  onSelect: (character: Character | null) => void;
  onOpen: (character: Character) => void;
}

type Scope = "all" | "authored" | "multi";

export function VersionsView({ characters, ranked, selected, onSelect, onOpen }: VersionsViewProps) {
  const [query, setQuery] = useState("");
  const [scope, setScope] = useState<Scope>("all");
  const [visible, setVisible] = useState(PAGE);
  const deferredQuery = useDeferredValue(query);

  const counts = useMemo(() => {
    let authored = 0;
    let multi = 0;
    for (const character of characters) {
      if (hasAuthoredTimeline(character)) authored++;
      if (timelineFor(character).length > 1) multi++;
    }
    return { authored, multi, all: characters.length };
  }, [characters]);

  const results = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();
    // Rank order keeps the recognisable cast at the top of an unfiltered list.
    let pool = ranked.length === characters.length ? ranked : characters;
    if (scope === "authored") pool = pool.filter(hasAuthoredTimeline);
    if (scope === "multi") pool = pool.filter((character) => timelineFor(character).length > 1);
    if (needle) pool = pool.filter((character) => character.name.toLowerCase().includes(needle));
    return pool;
  }, [deferredQuery, scope, ranked, characters]);

  if (selected) {
    return <VersionTimeline character={selected} onBack={() => onSelect(null)} onOpen={onOpen} />;
  }

  return (
    <div className="space-y-6">
      <SectionTitle
        kanji="版"
        kicker="Era explorer"
        title="Version timelines"
        subtitle="Every shinobi on record has a timeline — childhood through final form — with the Chakra Index recalculated for each era so you can see exactly how they grew."
      />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <input
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setVisible(PAGE);
          }}
          placeholder="Search any shinobi"
          aria-label="Search shinobi timelines"
          className="h-10 w-full rounded-lg border border-line bg-ink-850 px-3 text-sm text-paper-100 placeholder:text-paper-500 focus:border-ember-400/50 focus:outline-none sm:max-w-sm"
        />
        <div className="flex flex-wrap gap-2">
          {(
            [
              { id: "all", label: "Everyone", count: counts.all },
              { id: "multi", label: "Multi-era", count: counts.multi },
              { id: "authored", label: "Full lore", count: counts.authored },
            ] as { id: Scope; label: string; count: number }[]
          ).map((option) => (
            <Chip
              key={option.id}
              active={scope === option.id}
              onClick={() => {
                setScope(option.id);
                setVisible(PAGE);
              }}
            >
              {option.label}
              <span className="tabular font-mono text-paper-500">{formatNumber(option.count)}</span>
            </Chip>
          ))}
        </div>
      </div>

      <p className="text-xs text-paper-500">
        <span className="tabular font-mono text-paper-100">{formatNumber(results.length)}</span> shinobi listed
      </p>

      {results.length === 0 ? (
        <EmptyState title="No shinobi found" hint="Try another name or switch the filter back to Everyone." />
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
            {results.slice(0, visible).map((character, index) => {
              const theme = themeFor(primaryVillage(character));
              const timeline = timelineFor(character);
              const authored = hasAuthoredTimeline(character);
              return (
                <button
                  key={character.id}
                  type="button"
                  onClick={() => onSelect(character)}
                  style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}
                  className="card card-hover animate-rise flex cursor-pointer items-center gap-3 p-3 text-left"
                >
                  <span className="h-16 w-14 shrink-0 overflow-hidden rounded-md border border-line">
                    <SmartImage src={character.images?.[0]} name={character.name} alt={character.name} width={160} className="h-full w-full" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium text-paper-100">{character.name}</span>
                    <span className="mt-0.5 flex items-center gap-1.5 text-xs text-paper-500">
                      <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: theme.accent }} />
                      {primaryVillage(character) ? shortName(primaryVillage(character)!) : "Unaffiliated"}
                    </span>
                    <span className="mt-1 flex items-center gap-1.5">
                      <span className="text-xs text-paper-300">{eraCountLabel(timeline.length)}</span>
                      {authored && <Pill>Lore</Pill>}
                    </span>
                  </span>
                  <Icon name="arrow-right" className="shrink-0 text-paper-500" />
                </button>
              );
            })}
          </div>

          {visible < results.length && (
            <div className="flex justify-center pt-2">
              <Button size="lg" onClick={() => setVisible((prev) => prev + PAGE * 2)}>
                Show {Math.min(PAGE * 2, results.length - visible)} more
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function VersionTimeline({
  character,
  onBack,
  onOpen,
}: {
  character: Character;
  onBack: () => void;
  onOpen: (character: Character) => void;
}) {
  const { urls } = useMultiSourceImages(character);
  const baseScore = powerOf(character).score;
  const timeline = useMemo(() => timelineFor(character, urls), [character, urls]);
  const authored = hasAuthoredTimeline(character);
  const peak = Math.max(baseScore, ...timeline.map((entry) => entry.powerIndex ?? 0));
  const growth =
    timeline.length > 1
      ? (timeline[timeline.length - 1].powerIndex ?? baseScore) - (timeline[0].powerIndex ?? baseScore)
      : 0;

  return (
    <div className="space-y-6">
      <Button variant="ghost" icon="arrow-left" onClick={onBack}>
        All timelines
      </Button>

      <div className="card animate-rise flex flex-wrap items-center gap-4 p-5 sm:p-6">
        <button
          type="button"
          onClick={() => onOpen(character)}
          className="h-24 w-20 shrink-0 cursor-pointer overflow-hidden rounded-lg border border-line hover:border-line-strong"
          title={`Open ${character.name}'s dossier`}
        >
          <SmartImage src={character.images?.[0]} name={character.name} alt={character.name} width={240} className="h-full w-full" eager />
        </button>
        <div className="min-w-0 flex-1">
          <p className="text-xs text-paper-500">Era timeline{authored && " · full lore"}</p>
          <h2 className="mt-0.5 text-2xl font-medium leading-tight text-paper-100 sm:text-3xl">{character.name}</h2>
          <p className="mt-1 text-sm text-paper-300">
            {eraCountLabel(timeline.length)} · peak index {peak}
            {currentAge(character) !== null && ` · age ${currentAge(character)}`}
          </p>
        </div>
        {growth > 0 && (
          <div className="shrink-0 rounded-lg border border-line bg-ink-900 px-3 py-2 text-right">
            <p className="text-xs text-paper-500">Lifetime growth</p>
            <p className="tabular font-mono text-xl font-medium leading-tight text-positive">+{growth}</p>
          </div>
        )}
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {timeline.map((entry, index) => {
          const score = entry.powerIndex ?? baseScore;
          const prev = index > 0 ? timeline[index - 1].powerIndex ?? baseScore : null;
          const delta = prev === null ? null : score - prev;
          return (
            <article
              key={`${entry.eraLabel}-${index}`}
              style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}
              className="card animate-rise flex flex-col p-4"
            >
              <div className="flex items-start gap-3">
                <span className="tabular grid h-9 w-9 shrink-0 place-items-center rounded-md border border-line font-mono text-sm text-paper-300">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-medium leading-tight text-paper-100">{entry.eraLabel}</h3>
                  <p className="mt-0.5 text-xs text-paper-500">Age {entry.ageValue}</p>
                </div>
                <div className="shrink-0 text-right">
                  <p className="tabular font-mono text-xl font-medium leading-tight text-paper-100">{score}</p>
                  {delta !== null && delta !== 0 && (
                    <p className={cn("tabular font-mono text-xs", delta > 0 ? "text-positive" : "text-negative")}>
                      {delta > 0 ? `+${delta}` : delta}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-2.5">
                <Meter value={(score / Math.max(1, peak)) * 100} color={BAR_ACCENT} height={4} />
              </div>

              <div className="mt-3 h-44 overflow-hidden rounded-lg border border-line sm:h-52">
                <SmartImage
                  src={entry.imageUrl || urls[index % Math.max(1, urls.length)]}
                  name={`${character.name} ${entry.eraLabel}`}
                  alt={`${character.name} — ${entry.eraLabel}`}
                  width={480}
                  className="h-full w-full"
                />
              </div>

              <p className="mt-3 text-sm leading-relaxed text-paper-300">{entry.description}</p>

              {entry.powerContext && (
                <div className="mt-3 rounded-md border border-line bg-ink-900 px-3 py-2">
                  <p className="text-xs text-paper-500">Power profile</p>
                  <p className="mt-0.5 text-xs text-paper-100">{entry.powerContext}</p>
                </div>
              )}

              {entry.notes && entry.notes.length > 0 && (
                <ul className="mt-3 space-y-1 text-xs text-paper-300">
                  {entry.notes.map((note) => (
                    <li key={note} className="flex gap-2">
                      <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-paper-500" />
                      <span className="min-w-0">{note}</span>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>

      {timeline.length > 1 && (
        <div className="card p-5">
          <h3 className="flex items-center gap-2.5 text-sm font-medium text-paper-100">
            <Stamp kanji="版" size={24} /> Growth curve
          </h3>
          <div className="mt-4 space-y-3">
            {timeline.map((entry, index) => {
              const score = entry.powerIndex ?? baseScore;
              const isPeak = score === peak;
              return (
                <div key={`bar-${index}`}>
                  <div className="flex items-baseline justify-between gap-3 text-xs">
                    <span className="truncate text-paper-300">{entry.eraLabel}</span>
                    <span className={cn("tabular shrink-0 font-mono", isPeak ? "text-ember-300" : "text-paper-100")}>{score}</span>
                  </div>
                  <div className="mt-1">
                    <Meter value={(score / Math.max(1, peak)) * 100} color={isPeak ? BAR_ACCENT : BAR_NEUTRAL} height={4} />
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-4 text-xs leading-relaxed text-paper-500">
            {authored
              ? "Indices are set per era from that form's recorded abilities."
              : "Indices are scaled across this shinobi's recorded age brackets from their databook Chakra Index."}{" "}
            Base score for {character.name} is {formatNumber(baseScore)}.
          </p>
          <div className="mt-3 flex flex-wrap gap-1.5">
            <Pill>Base {baseScore}</Pill>
            <Pill>Peak {peak}</Pill>
            {growth > 0 && <Pill color="#4cc38a">Growth +{growth}</Pill>}
          </div>
        </div>
      )}
    </div>
  );
}
