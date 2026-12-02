/* Shinobi Codex — character card. The artwork carries the color; the
   chrome around it stays quiet ink. */

import {
  classifications,
  currentAge,
  highestRank,
  kekkeiOf,
  natureColor,
  powerOf,
  primaryVillage,
  rankColor,
  shortName,
  themeFor,
  uniq,
} from "../lib/derive";
import type { Character } from "../lib/types";
import { cn } from "../utils/cn";
import { Pill, SmartImage } from "./ui";

interface CharacterCardProps {
  character: Character;
  index: number;
  onOpen: (character: Character) => void;
  compact?: boolean;
}

export function CharacterCard({ character, index, onOpen, compact }: CharacterCardProps) {
  const theme = themeFor(primaryVillage(character));
  const power = powerOf(character);
  const rank = highestRank(character);
  const village = primaryVillage(character);
  const kg = kekkeiOf(character);
  const natures = uniq((character.natureType ?? []).map((entry) => entry.replace(/\s*\(.*\)/, "").trim()));
  const age = currentAge(character);
  const jutsu = character.jutsu?.length ?? 0;
  const status = character.personal?.status;
  const deceased = status?.toLowerCase().includes("deceas");
  const incapacitated = status?.toLowerCase().includes("incapacitat");

  return (
    <button
      type="button"
      onClick={() => onOpen(character)}
      style={{ animationDelay: `${Math.min(index, 6) * 40}ms` }}
      className="card card-hover animate-rise group flex w-full cursor-pointer flex-col overflow-hidden text-left"
    >
      <div className={cn("relative w-full overflow-hidden", compact ? "aspect-4/5" : "aspect-3/4")}>
        <SmartImage
          src={character.images?.[0]}
          name={character.name}
          alt={character.name}
          width={420}
          className="absolute inset-0 h-full w-full"
        />
        <div className="portrait-scrim absolute inset-0" />

        <div className="absolute top-2.5 left-2.5 flex flex-col items-start gap-1">
          {rank && (
            <span className="inline-flex h-5 items-center gap-1.5 rounded border border-line bg-ink-950/85 px-1.5 text-[11px] text-paper-100">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: rankColor(rank) }} />
              {rank}
            </span>
          )}
          {deceased && (
            <span className="inline-flex h-5 items-center gap-1.5 rounded border border-line bg-ink-950/85 px-1.5 text-[11px] text-paper-300">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-negative" />
              Deceased
            </span>
          )}
          {incapacitated && (
            <span className="inline-flex h-5 items-center gap-1.5 rounded border border-line bg-ink-950/85 px-1.5 text-[11px] text-paper-300">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-ember-400" />
              Incapacitated
            </span>
          )}
        </div>

        <span
          className="tabular absolute top-2.5 right-2.5 inline-flex h-6 items-center rounded-md border border-line bg-ink-950/85 px-2 font-mono text-xs text-paper-100"
          title={`Chakra Index ${power.score} — ${power.tier}`}
        >
          {power.score}
        </span>

        <div className="absolute inset-x-0 bottom-0 p-3">
          <p className="flex items-center gap-1.5 text-[11px] text-paper-300">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full" style={{ background: theme.accent }} />
            {village ? shortName(village) : "Unaffiliated"}
          </p>
          <h3 className="mt-0.5 truncate text-[15px] font-medium text-paper-100 transition-colors group-hover:text-ember-300">
            {character.name}
          </h3>
          <div className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[11px] text-paper-300">
            {character.personal?.clan && (
              <span>{Array.isArray(character.personal.clan) ? character.personal.clan[0] : character.personal.clan}</span>
            )}
            {age !== null && <span>· Age {age}</span>}
            {jutsu > 0 && <span>· {jutsu} jutsu</span>}
          </div>
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-3">
        {kg.length > 0 && (
          <div className="flex flex-wrap items-center gap-1">
            {kg.slice(0, 2).map((entry) => (
              <Pill key={entry}>{entry}</Pill>
            ))}
            {kg.length > 2 && <span className="font-mono text-[11px] text-paper-500">+{kg.length - 2}</span>}
          </div>
        )}

        {classifications(character).slice(0, 1).map((entry) => (
          <p key={entry} className="truncate text-xs text-paper-500">
            {entry}
          </p>
        ))}

        <div className="mt-auto flex items-center gap-1.5 pt-1">
          {natures.slice(0, 5).map((nature) => (
            <span
              key={nature}
              title={nature}
              className="h-2 w-2 rounded-full"
              style={{ background: natureColor(nature) }}
            />
          ))}
          <span className="ml-auto font-mono text-[11px] text-paper-500">{power.tier}</span>
        </div>
      </div>
    </button>
  );
}
