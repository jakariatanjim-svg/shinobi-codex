/* Shinobi Codex — full-page shinobi dossier: official databook stats,
   multi-source gallery and era timeline. The artwork and the printed
   stats are the moments; the chrome stays quiet ink. */

import { useEffect, useMemo, useState, type ReactNode } from "react";
import type { CategoryDimension } from "../lib/actions";
import {
  affiliations,
  birthPart,
  classifications,
  cleanBirthdate,
  cleanTitle,
  currentAge,
  eras,
  formatNumber,
  initials,
  japaneseName,
  kekkeiOf,
  natureColor,
  ninjaRanks,
  powerOf,
  prettyTitles,
  primaryVillage,
  rankColor,
  shortName,
  sized,
  stripNote,
  themeFor,
  toList,
  uniq,
} from "../lib/derive";
import { eraCountLabel, hasAuthoredTimeline, timelineFor } from "../lib/eras";
import { useMultiSourceImages } from "../lib/imageSources";
import { OFFICIAL_MAX_TOTAL, type DatabookRow } from "../lib/officialStats";
import { useOfficialStats } from "../hooks/useOfficialStats";
import type { Character } from "../lib/types";
import { cn } from "../utils/cn";
import { Icon } from "./icons";
import { Button, InfoRow, Meter, Monogram, Pill, SmartImage, Stamp } from "./ui";

const TABS = [
  { id: "timeline", label: "Era timeline", kanji: "版" },
  { id: "gallery", label: "Gallery", kanji: "画" },
  { id: "dossier", label: "Dossier", kanji: "帳" },
  { id: "service", label: "Service", kanji: "務" },
  { id: "power", label: "Power", kanji: "力" },
  { id: "official", label: "Databook", kanji: "公" },
  { id: "jutsu", label: "Jutsu", kanji: "術" },
  { id: "arsenal", label: "Arsenal", kanji: "具" },
  { id: "family", label: "Family", kanji: "家" },
  { id: "debut", label: "Debut", kanji: "初" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const BAR_ACCENT = "#ff9d3d";

interface CharacterDetailProps {
  character: Character;
  siblings: Character[];
  findCharacter: (name: string) => Character | undefined;
  onClose: () => void;
  onOpen: (character: Character) => void;
  onCategory: (dimension: CategoryDimension, value: string) => void;
  onTimeline?: (character: Character) => void;
}

export function CharacterDetail({
  character,
  siblings,
  findCharacter,
  onClose,
  onOpen,
  onCategory,
  onTimeline,
}: CharacterDetailProps) {
  const { gallery, urls, loadingExtra } = useMultiSourceImages(character);
  const [imageIndex, setImageIndex] = useState(0);
  const [jutsuFilter, setJutsuFilter] = useState("");
  const [activeTab, setActiveTab] = useState<TabId>("timeline");
  const { stats: official, loading: officialLoading } = useOfficialStats(character.name);

  const theme = themeFor(primaryVillage(character));
  const power = powerOf(character);
  /* Printed official databook stats override the derived estimate when present. */
  const displayScore = official ? official.chakraIndex : power.score;
  const safeIndex = Math.min(imageIndex, Math.max(0, gallery.length - 1));
  const currentGalleryItem = gallery[safeIndex] ?? null;
  const currentImg = currentGalleryItem?.url ?? null;

  const position = siblings.findIndex((entry) => entry.id === character.id);
  const jutsuList = character.jutsu ?? [];

  const timeline = useMemo(() => timelineFor(character, urls), [character, urls]);
  const authored = hasAuthoredTimeline(character);
  const peakPower = Math.max(power.score, ...timeline.map((t) => t.powerIndex ?? 0));

  const filteredJutsu = useMemo(() => {
    const q = jutsuFilter.trim().toLowerCase();
    return q ? jutsuList.filter((item) => item.toLowerCase().includes(q)) : jutsuList;
  }, [jutsuList, jutsuFilter]);

  const family = useMemo(
    () =>
      Object.entries(character.family ?? {}).map(([relation, value]) => ({
        relation,
        names: toList(value),
      })),
    [character],
  );

  const physical = birthPart(character);
  const birthdate = cleanBirthdate(character.personal?.birthdate);
  const age = currentAge(character);
  const village = primaryVillage(character);
  const ranks = ninjaRanks(character);
  const natures = uniq((character.natureType ?? []).map((entry) => entry.trim()));
  const kekkei = kekkeiOf(character);
  const titles = prettyTitles(character, 6);
  const jpName = japaneseName(character);
  const isTbv =
    toList(character.personal?.classification).some((c) => c.toLowerCase().includes("two blue vortex")) ||
    Boolean(character.personal?.age?.["Two Blue Vortex"]) ||
    Boolean(character.rank?.ninjaRank?.["Two Blue Vortex"]);

  useEffect(() => {
    setImageIndex(0);
    setJutsuFilter("");
    setActiveTab("timeline");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [character.id]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.target instanceof HTMLInputElement || event.target instanceof HTMLSelectElement) return;
      if (event.key === "Escape") onClose();
      if ((event.key === "ArrowRight" || event.key === "ArrowLeft") && position >= 0 && siblings.length > 1) {
        const delta = event.key === "ArrowRight" ? 1 : -1;
        const next = siblings[(position + delta + siblings.length) % siblings.length];
        if (next) onOpen(next);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onOpen, position, siblings]);

  const selectImageUrl = (url: string | undefined) => {
    if (!url) return;
    const foundIdx = gallery.findIndex((g) => g.url.split("/revision/")[0] === url.split("/revision/")[0]);
    if (foundIdx !== -1) {
      setImageIndex(foundIdx);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="animate-fade space-y-6 pb-10">
      {/* ------------------------------------------------ dossier navigation */}
      <div className="card z-30 flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 sm:sticky sm:top-[120px]">
        <div className="flex min-w-0 flex-wrap items-center gap-2.5">
          <Button variant="ghost" icon="arrow-left" onClick={onClose}>
            Back
          </Button>
          <span className="hidden text-xs text-paper-500 sm:inline">/</span>
          <span className="hidden truncate text-xs text-paper-500 sm:inline">
            {village ? shortName(village) : "Shinobi"}
          </span>
          <span className="hidden text-xs text-paper-500 sm:inline">/</span>
          <span className="truncate text-sm font-medium text-paper-100">{character.name}</span>
          {isTbv && <Pill>Two Blue Vortex</Pill>}
        </div>

        <div className="flex items-center gap-2">
          <Button
            icon="chevron-left"
            disabled={position <= 0}
            onClick={() => siblings[position - 1] && onOpen(siblings[position - 1])}
            aria-label="Previous shinobi"
          >
            Prev
          </Button>
          <span className="tabular hidden font-mono text-xs text-paper-500 md:inline">
            {position >= 0 ? `${position + 1} / ${siblings.length}` : "—"}
          </span>
          <Button
            iconRight="chevron-right"
            disabled={position < 0 || position >= siblings.length - 1}
            onClick={() => siblings[position + 1] && onOpen(siblings[position + 1])}
            aria-label="Next shinobi"
          >
            Next
          </Button>
        </div>
      </div>

      {/* ------------------------------------------------ identity + showcase */}
      <div className="card animate-rise overflow-hidden">
        <div className="grid gap-6 p-5 sm:p-6 lg:grid-cols-[360px_minmax(0,1fr)]">
          {/* Artwork column — the bright moment of the page. */}
          <div>
            <div className="relative aspect-3/4 w-full overflow-hidden rounded-lg border border-line bg-ink-900">
              {currentImg ? (
                <SmartImage
                  src={sized(currentImg, 800)}
                  name={character.name}
                  alt={`${character.name} — ${currentGalleryItem?.caption ?? ""}`}
                  width={800}
                  eager
                  className="absolute inset-0 h-full w-full"
                />
              ) : (
                <Monogram name={character.name} className="absolute inset-0" />
              )}

              <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 bg-linear-to-b from-ink-950/80 to-transparent p-2.5">
                <span className="inline-flex h-5 items-center rounded border border-line bg-ink-950/85 px-1.5 text-[11px] text-paper-300">
                  {currentGalleryItem?.source ?? "Artwork"}
                </span>
                <span className="tabular inline-flex h-5 items-center rounded border border-line bg-ink-950/85 px-1.5 font-mono text-[11px] text-paper-300">
                  {gallery.length > 0 ? `${safeIndex + 1} / ${gallery.length}` : "1 / 1"}
                </span>
              </div>

              {gallery.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => setImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length)}
                    className="absolute top-1/2 left-2.5 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md border border-line bg-ink-950/85 text-paper-100 hover:bg-ink-800"
                    title="Previous artwork"
                    aria-label="Previous artwork"
                  >
                    <Icon name="chevron-left" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setImageIndex((prev) => (prev + 1) % gallery.length)}
                    className="absolute top-1/2 right-2.5 grid h-8 w-8 -translate-y-1/2 cursor-pointer place-items-center rounded-md border border-line bg-ink-950/85 text-paper-100 hover:bg-ink-800"
                    title="Next artwork"
                    aria-label="Next artwork"
                  >
                    <Icon name="chevron-right" />
                  </button>
                </>
              )}

              <div className="portrait-scrim absolute inset-x-0 bottom-0 p-3">
                <p className="truncate text-xs font-medium text-paper-100">{currentGalleryItem?.caption ?? character.name}</p>
                <p className="text-[11px] text-paper-300">
                  {loadingExtra ? "Syncing the Fandom & AniList gallery" : `${gallery.length} visuals available`}
                </p>
              </div>
            </div>

            {gallery.length > 1 && (
              <div className="scroll-rail mt-3 flex gap-2 overflow-x-auto pb-1">
                {gallery.map((item, idx) => (
                  <button
                    key={`${item.url}-${idx}`}
                    type="button"
                    onClick={() => setImageIndex(idx)}
                    title={`${item.caption} (${item.source})`}
                    aria-label={`Show artwork ${idx + 1}: ${item.caption}`}
                    aria-current={idx === safeIndex}
                    className={cn(
                      "relative h-16 w-14 shrink-0 cursor-pointer overflow-hidden rounded-md border",
                      idx === safeIndex ? "border-ember-400/60" : "border-line opacity-60 hover:opacity-100",
                    )}
                  >
                    <SmartImage src={item.url} name={character.name} alt={`${character.name} ${idx + 1}`} width={140} className="h-full w-full" />
                  </button>
                ))}
              </div>
            )}

            {/* Chakra index */}
            <div className="mt-4 rounded-lg border border-line bg-ink-900 p-4">
              <div className="flex items-end justify-between gap-3">
                <div>
                  <p className="flex items-center gap-2 text-xs text-paper-500">
                    Chakra index
                    {official && <Pill color="#4cc38a">Official</Pill>}
                  </p>
                  <p className="tabular mt-1 font-mono text-3xl font-medium leading-none text-ember-300">{displayScore}</p>
                </div>
                <Pill>{power.tier}</Pill>
              </div>
              <div className="mt-3">
                <Meter value={displayScore} color={BAR_ACCENT} />
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-paper-500">
                {official
                  ? `Printed official stats — ${official.sourceBook}. Total ${official.latest.total}/${OFFICIAL_MAX_TOTAL} (official record max).`
                  : officialLoading
                    ? "Consulting the official databook"
                    : `Estimated from ${jutsuList.length} recorded techniques, ${natures.length} nature transformations, ${kekkei.length} kekkei genkai and their highest ninja rank (no official databook coverage).`}
              </p>
            </div>
          </div>

          {/* Identity column */}
          <div className="flex min-w-0 flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-1.5">
                {village && (
                  <button type="button" className="cursor-pointer" onClick={() => onCategory("village", village)}>
                    <Pill color={theme.accent}>{village}</Pill>
                  </button>
                )}
                {ranks.map((entry) => (
                  <Pill key={`${entry.era}-${entry.rank}`} color={rankColor(entry.rank)}>
                    {entry.rank} · {entry.era}
                  </Pill>
                ))}
                {character.personal?.status && (
                  <Pill
                    color={
                      character.personal.status.toLowerCase().includes("deceas")
                        ? "#e5484d"
                        : character.personal.status.toLowerCase().includes("incapacitat")
                          ? "#ff9d3d"
                          : "#4cc38a"
                    }
                  >
                    {character.personal.status}
                  </Pill>
                )}
              </div>

              <h1 className="mt-3 text-3xl font-medium leading-tight text-paper-100 sm:text-4xl">{character.name}</h1>

              <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-paper-300">
                {jpName && <span className="text-base text-paper-500">{jpName}</span>}
                {character.personal?.clan && (
                  <button
                    type="button"
                    onClick={() =>
                      onCategory(
                        "clan",
                        Array.isArray(character.personal?.clan)
                          ? character.personal.clan[0]
                          : String(character.personal?.clan),
                      )
                    }
                    className="cursor-pointer font-medium transition-colors hover:text-ember-300"
                  >
                    {Array.isArray(character.personal.clan)
                      ? character.personal.clan.join(" · ")
                      : character.personal.clan}{" "}
                    clan
                  </button>
                )}
                {age !== null && <span>Age {age}</span>}
                {character.personal?.bloodType && <span>Blood {character.personal.bloodType}</span>}
                {character.rank?.ninjaRegistration && <span className="tabular font-mono text-xs">Reg. {character.rank.ninjaRegistration}</span>}
              </div>

              {titles.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {titles.map((title) => (
                    <Pill key={title}>“{title}”</Pill>
                  ))}
                </div>
              )}

              <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <QuickMetric label="Jutsu" value={formatNumber(jutsuList.length)} />
                <QuickMetric label="Nature types" value={String(natures.length)} />
                <QuickMetric label="Kekkei genkai" value={String(kekkei.length)} />
                <QuickMetric label="Eras charted" value={String(timeline.length)} />
              </div>

              <nav aria-label="Dossier sections" className="scroll-rail mt-6 flex gap-1 overflow-x-auto pb-1">
                {TABS.map((tab) => {
                  const count =
                    tab.id === "timeline"
                      ? timeline.length
                      : tab.id === "gallery"
                        ? gallery.length
                        : tab.id === "jutsu"
                          ? jutsuList.length
                          : tab.id === "family"
                            ? family.length
                            : tab.id === "arsenal"
                              ? character.tools?.length ?? 0
                              : null;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setActiveTab(tab.id);
                        document.getElementById(`detail-${tab.id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={cn(
                        "flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-3",
                        activeTab === tab.id ? "bg-ink-800 text-paper-100" : "text-paper-300 hover:bg-ink-850 hover:text-paper-100",
                      )}
                    >
                      <Stamp kanji={tab.kanji} size={20} active={activeTab === tab.id} />
                      <span className="text-xs font-medium">{tab.label}</span>
                      {count !== null && count > 0 && <span className="tabular font-mono text-[11px] text-paper-500">{count}</span>}
                    </button>
                  );
                })}
              </nav>
            </div>

            {onTimeline && (
              <div className="mt-6">
                <Button iconRight="arrow-right" onClick={() => onTimeline(character)}>
                  Open dedicated timeline ({eraCountLabel(timeline.length)})
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ------------------------------------------------ era timeline */}
      <section id="detail-timeline" className="card scroll-mt-[180px] p-5 sm:p-6">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-4">
          <div className="flex items-start gap-3">
            <Stamp kanji="版" size={32} className="mt-0.5" />
            <div>
              <p className="text-xs text-paper-500">Chronological evolution{authored && " · full canon lore"}</p>
              <h2 className="mt-0.5 text-xl font-medium text-paper-100 sm:text-2xl">{character.name} — era timeline</h2>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-paper-300">
                Every recorded form and era, with era-matched artwork and Chakra Index progression. Select an era portrait to
                inspect it in the main viewer.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Pill>{eraCountLabel(timeline.length)}</Pill>
            <Pill>Peak index {peakPower}</Pill>
          </div>
        </div>

        <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {timeline.map((entry, idx) => {
            const score = entry.powerIndex ?? power.score;
            const prev = idx > 0 ? timeline[idx - 1].powerIndex ?? power.score : null;
            const delta = prev === null ? null : score - prev;
            const eraImage = entry.imageUrl || urls[idx % Math.max(1, urls.length)];

            return (
              <article key={`${entry.eraLabel}-${idx}`} className="flex flex-col overflow-hidden rounded-lg border border-line bg-ink-900">
                <button
                  type="button"
                  onClick={() => selectImageUrl(eraImage)}
                  className="group/img relative aspect-16/10 w-full cursor-pointer overflow-hidden text-left"
                  title="Preview this era's artwork in the main showcase"
                >
                  <SmartImage
                    src={eraImage}
                    name={`${character.name} ${entry.eraLabel}`}
                    alt={`${character.name} — ${entry.eraLabel}`}
                    width={560}
                    className="h-full w-full"
                  />
                  <div className="portrait-scrim absolute inset-0" />
                  <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                    <span className="tabular inline-flex h-5 items-center rounded border border-line bg-ink-950/85 px-1.5 font-mono text-[11px] text-paper-300">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="inline-flex h-5 items-center rounded border border-line bg-ink-950/85 px-1.5 text-[11px] text-paper-300">
                      Age {entry.ageValue}
                    </span>
                  </div>
                  <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 rounded border border-line bg-ink-950/85 px-1.5 py-0.5">
                    <span className="tabular font-mono text-xs text-paper-100">{score}</span>
                    {delta !== null && delta !== 0 && (
                      <span className={cn("tabular font-mono text-[11px]", delta > 0 ? "text-positive" : "text-negative")}>
                        {delta > 0 ? `+${delta}` : delta}
                      </span>
                    )}
                  </div>
                  <div className="absolute inset-x-3 bottom-2.5">
                    <h3 className="text-sm font-medium text-paper-100 transition-colors group-hover/img:text-ember-300">
                      {entry.eraLabel}
                    </h3>
                  </div>
                </button>

                <div className="flex flex-1 flex-col p-4">
                  <Meter value={(score / Math.max(1, peakPower)) * 100} color={BAR_ACCENT} height={4} />
                  <p className="mt-3 text-sm leading-relaxed text-paper-300">{entry.description}</p>

                  {entry.powerContext && (
                    <div className="mt-3 rounded-md border border-line bg-ink-850 px-3 py-2">
                      <p className="text-xs text-paper-500">Era power profile</p>
                      <p className="mt-0.5 text-xs text-paper-100">{entry.powerContext}</p>
                    </div>
                  )}

                  {entry.notes && entry.notes.length > 0 && (
                    <ul className="mt-3 space-y-1 text-xs text-paper-300">
                      {entry.notes.map((note) => (
                        <li key={note} className="flex gap-2">
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-paper-500" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* ------------------------------------------------ gallery */}
      {gallery.length > 1 && (
        <section id="detail-gallery" className="card scroll-mt-[180px] p-5 sm:p-6">
          <div className="flex items-center gap-3 border-b border-line pb-4">
            <Stamp kanji="画" size={32} />
            <h2 className="text-xl font-medium text-paper-100">Gallery ({gallery.length})</h2>
          </div>
          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {gallery.map((item, idx) => (
              <button
                key={`${item.url}-grid-${idx}`}
                type="button"
                onClick={() => {
                  setImageIndex(idx);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
                className={cn(
                  "group relative aspect-4/5 cursor-pointer overflow-hidden rounded-lg border text-left",
                  idx === safeIndex ? "border-ember-400/60" : "border-line hover:border-line-strong",
                )}
              >
                <SmartImage src={item.url} name={character.name} alt={item.caption} width={360} className="h-full w-full" />
                <div className="portrait-scrim absolute inset-0" />
                <span className="absolute top-2 left-2 inline-flex h-5 items-center rounded border border-line bg-ink-950/85 px-1.5 text-[11px] text-paper-300">
                  {item.source}
                </span>
                <div className="absolute inset-x-2.5 bottom-2">
                  <p className="truncate text-xs font-medium text-paper-100">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* ------------------------------------------------ dossier columns */}
      <div className="grid gap-4 lg:grid-cols-2">
        <div className="space-y-4">
          <DetailCard id="dossier" title="Personal dossier" kanji="帳">
            <dl>
              <InfoRow label="Birthday">{birthdate ?? "Unknown"}</InfoRow>
              {eras(character).map((era) => (
                <InfoRow key={era.label} label={`Age · ${era.label}`}>
                  {era.value}
                </InfoRow>
              ))}
              <InfoRow label="Sex">{character.personal?.sex ?? "Unknown"}</InfoRow>
              <InfoRow label="Blood type">{character.personal?.bloodType ?? "Unknown"}</InfoRow>
              <InfoRow label={physical.era ? `Height · ${physical.era}` : "Height"}>{physical.height ?? "Unknown"}</InfoRow>
              <InfoRow label={physical.era ? `Weight · ${physical.era}` : "Weight"}>{physical.weight ?? "Unknown"}</InfoRow>
              <InfoRow label="Species">{character.personal?.species ?? "Human"}</InfoRow>
              <InfoRow label="Registration">
                <span className="tabular font-mono text-xs">{character.rank?.ninjaRegistration ?? "—"}</span>
              </InfoRow>
            </dl>
          </DetailCard>

          <DetailCard id="service" title="Service record" kanji="務">
            <dl>
              <InfoRow label="Affiliation">
                <span className="flex flex-wrap justify-end gap-1">
                  {affiliations(character).map((entry) => (
                    <button key={entry} type="button" className="cursor-pointer" onClick={() => onCategory("village", entry)}>
                      <Pill color={themeFor(entry).accent}>{shortName(entry)}</Pill>
                    </button>
                  ))}
                  {affiliations(character).length === 0 && "Unknown"}
                </span>
              </InfoRow>
              <InfoRow label="Ninja rank">
                <span className="flex flex-wrap justify-end gap-1">
                  {ranks.map((entry) => (
                    <Pill key={entry.era} color={rankColor(entry.rank)}>
                      {entry.rank} ({entry.era})
                    </Pill>
                  ))}
                  {ranks.length === 0 && "Unranked"}
                </span>
              </InfoRow>
              <InfoRow label="Occupation">{toList(character.personal?.occupation).join(", ") || "—"}</InfoRow>
              <InfoRow label="Teams">
                <span className="flex flex-wrap justify-end gap-1">
                  {toList(character.personal?.team).map((team) => (
                    <button key={team} type="button" className="cursor-pointer" onClick={() => onCategory("team", team)}>
                      <Pill>{team}</Pill>
                    </button>
                  ))}
                  {toList(character.personal?.team).length === 0 && "—"}
                </span>
              </InfoRow>
              <InfoRow label="Classification">
                <span className="flex flex-wrap justify-end gap-1">
                  {classifications(character).map((entry) => (
                    <Pill key={entry}>{entry}</Pill>
                  ))}
                  {classifications(character).length === 0 && "—"}
                </span>
              </InfoRow>
              {character.personal?.partner && <InfoRow label="Partner">{toList(character.personal.partner).join(", ")}</InfoRow>}
            </dl>
          </DetailCard>

          <DetailCard id="power" title="Combat chakra breakdown" kanji="力">
            <div className="space-y-3">
              {power.parts.map((part) => (
                <div key={part.label}>
                  <div className="flex items-baseline justify-between text-xs">
                    <span className="text-paper-300">{part.label}</span>
                    <span className="tabular font-mono text-paper-100">+{part.value}</span>
                  </div>
                  <div className="mt-1">
                    <Meter value={(part.value / 30) * 100} color={BAR_ACCENT} height={4} />
                  </div>
                  <p className="mt-1 text-xs text-paper-500">{part.note}</p>
                </div>
              ))}
            </div>

            {natures.length > 0 && (
              <div className="mt-5">
                <p className="text-xs text-paper-500">Nature transformations</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {natures.map((nature) => (
                    <Pill key={nature} color={natureColor(nature)}>
                      {nature}
                    </Pill>
                  ))}
                </div>
              </div>
            )}

            {kekkei.length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-paper-500">Kekkei genkai</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {kekkei.map((entry) => (
                    <Pill key={entry}>{entry}</Pill>
                  ))}
                </div>
              </div>
            )}

            {character.personal?.tailedBeast && (
              <div className="mt-4 rounded-lg border border-line bg-ink-900 p-3">
                <p className="text-xs text-paper-500">Tailed beast</p>
                <p className="mt-1 text-sm text-paper-100">{stripNote(character.personal.tailedBeast)}</p>
              </div>
            )}

            {(character.uniqueTraits?.length ?? 0) > 0 && (
              <div className="mt-4">
                <p className="text-xs text-paper-500">Unique traits</p>
                <ul className="mt-2 space-y-1 text-sm text-paper-300">
                  {character.uniqueTraits?.map((trait) => (
                    <li key={trait} className="flex gap-2">
                      <span aria-hidden="true" className="mt-2 h-1 w-1 shrink-0 rounded-full bg-paper-500" />
                      {trait}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </DetailCard>

          <DetailCard id="official" title="Official databook stats" kanji="公">
            {officialLoading && !official ? (
              <p className="text-sm text-paper-500">Loading printed databook stats</p>
            ) : !official ? (
              <p className="text-sm leading-relaxed text-paper-300">
                No printed databook coverage for this shinobi — official stats exist only for characters featured in Rin no
                Sho, Tō no Sho or Sha no Sho. The Chakra Index falls back to the estimate above.
              </p>
            ) : (
              <>
                <div className="scroll-rail overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr className="text-xs text-paper-500">
                        <th className="pb-2 pr-3 font-medium">Attribute</th>
                        {official.rows.map((row) => (
                          <th key={row.book} className="pb-2 pr-2 font-medium">
                            <span className="block">{row.book}</span>
                            <span className="block text-[11px] font-normal text-paper-500">{row.bookTitle}</span>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(
                        [
                          ["Ninjutsu", "nin"],
                          ["Taijutsu", "tai"],
                          ["Genjutsu", "gen"],
                          ["Intelligence", "int"],
                          ["Strength", "str"],
                          ["Speed", "speed"],
                          ["Stamina", "stamina"],
                          ["Hand seals", "seals"],
                        ] as [string, keyof DatabookRow][]
                      ).map(([label, key]) => (
                        <tr key={key} className="border-t border-line">
                          <td className="py-1.5 pr-3 text-xs text-paper-300">{label}</td>
                          {official.rows.map((row) => (
                            <td key={row.book} className="py-1.5 pr-2">
                              <span className="tabular font-mono text-sm text-paper-100">{row[key]}</span>
                              <span className="ml-2 inline-block h-1 w-14 rounded-full bg-ink-700 align-middle">
                                <span
                                  className="block h-full rounded-full bg-ember-400"
                                  style={{ width: `${(Number(row[key]) / 5) * 100}%` }}
                                />
                              </span>
                            </td>
                          ))}
                        </tr>
                      ))}
                      <tr className="border-t border-line-strong">
                        <td className="py-2 pr-3 text-xs font-medium text-ember-300">Total</td>
                        {official.rows.map((row) => (
                          <td key={row.book} className="py-2 pr-2">
                            <span className="tabular font-mono text-base font-medium text-paper-100">{row.total}</span>
                            <span className="text-xs text-paper-500"> /{OFFICIAL_MAX_TOTAL} max</span>
                          </td>
                        ))}
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs leading-relaxed text-paper-500">
                  Printed values from the official Shueisha databooks ({official.rows.map((row) => row.bookTitle).join(", ")}),
                  fetched live from the official series wiki — the Chakra Index is the latest total normalised against the
                  published record of {OFFICIAL_MAX_TOTAL}.
                </p>
              </>
            )}
          </DetailCard>
        </div>

        <div className="space-y-4">
          <DetailCard id="jutsu" title={`Jutsu arsenal · ${formatNumber(jutsuList.length)}`} kanji="術">
            {jutsuList.length === 0 ? (
              <p className="text-sm text-paper-500">No techniques logged for this shinobi.</p>
            ) : (
              <>
                <input
                  value={jutsuFilter}
                  onChange={(event) => setJutsuFilter(event.target.value)}
                  placeholder="Filter techniques"
                  aria-label="Filter techniques"
                  className="mb-3 h-9 w-full rounded-lg border border-line bg-ink-900 px-3 text-sm text-paper-100 placeholder:text-paper-500 focus:border-ember-400/50 focus:outline-none"
                />
                <div className="max-h-96 overflow-y-auto pr-1">
                  <ul className="grid gap-1.5 sm:grid-cols-2">
                    {filteredJutsu.map((jutsu) => (
                      <li key={jutsu} className="flex items-start gap-2 rounded-md border border-line bg-ink-900 px-2.5 py-2 text-xs text-paper-300">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-paper-500" />
                        <span>{jutsu}</span>
                      </li>
                    ))}
                    {filteredJutsu.length === 0 && <li className="text-sm text-paper-500">No match.</li>}
                  </ul>
                </div>
              </>
            )}
          </DetailCard>

          <DetailCard id="arsenal" title="Tools & equipment" kanji="具">
            {(character.tools?.length ?? 0) === 0 ? (
              <p className="text-sm text-paper-500">No tools recorded.</p>
            ) : (
              <div className="flex flex-wrap gap-1.5">
                {character.tools?.map((tool) => (
                  <Pill key={tool}>{tool}</Pill>
                ))}
              </div>
            )}
          </DetailCard>

          <DetailCard id="family" title="Family & lineage" kanji="家">
            {family.length === 0 ? (
              <p className="text-sm text-paper-500">No relatives listed in the databook.</p>
            ) : (
              <div className="space-y-2">
                {family.map((entry) => (
                  <div key={entry.relation} className="rounded-lg border border-line bg-ink-900 p-2.5">
                    <p className="text-xs text-paper-500">{entry.relation.replace(/([A-Z])/g, " $1").trim()}</p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {entry.names.map((name) => {
                        const found = findCharacter(name);
                        return found ? (
                          <button
                            key={name}
                            type="button"
                            onClick={() => onOpen(found)}
                            title={`Open ${found.name}`}
                            className="inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-md border border-line bg-ink-800 px-2 text-xs text-paper-300 hover:border-line-strong hover:text-paper-100"
                          >
                            {found.images?.[0] ? (
                              <SmartImage src={found.images[0]} name={found.name} alt={found.name} width={60} className="h-4 w-4 rounded-full" />
                            ) : (
                              <span className="font-mono text-[11px] text-paper-500">{initials(found.name)}</span>
                            )}
                            {found.name}
                          </button>
                        ) : (
                          <Pill key={name}>{name}</Pill>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </DetailCard>

          <DetailCard id="debut" title="Debut & media" kanji="初">
            <dl>
              {(
                [
                  ["Manga", character.debut?.manga],
                  ["Anime", character.debut?.anime],
                  ["Novel", character.debut?.novel],
                  ["Movie", character.debut?.movie],
                  ["Game", character.debut?.game],
                  ["OVA", character.debut?.ova],
                  ["Appears in", character.debut?.appearsIn],
                ] as [string, string | undefined][]
              ).map(([label, value]) => (value ? <InfoRow key={label} label={label}>{value}</InfoRow> : null))}
            </dl>

            {(character.voiceActors?.japanese || character.voiceActors?.english) && (
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-paper-500">Japanese voice</p>
                  <ul className="mt-1 space-y-0.5 text-sm text-paper-300">
                    {toList(character.voiceActors?.japanese).map((actor) => (
                      <li key={actor}>{actor}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs text-paper-500">English voice</p>
                  <ul className="mt-1 space-y-0.5 text-sm text-paper-300">
                    {toList(character.voiceActors?.english).map((actor) => (
                      <li key={actor}>{actor}</li>
                    ))}
                  </ul>
                </div>
              </div>
            )}

            {character.personal?.titles && character.personal.titles.length > 0 && (
              <div className="mt-4">
                <p className="text-xs text-paper-500">Databook epithets</p>
                <div className="mt-1.5 flex flex-wrap gap-1.5">
                  {character.personal.titles
                    .map((raw) => cleanTitle(raw))
                    .filter((title): title is string => Boolean(title))
                    .slice(0, 8)
                    .map((title) => (
                      <Pill key={title}>{title}</Pill>
                    ))}
                </div>
              </div>
            )}
          </DetailCard>
        </div>
      </div>
    </div>
  );
}

function DetailCard({ id, title, kanji, children }: { id: string; title: string; kanji: string; children: ReactNode }) {
  return (
    <section id={`detail-${id}`} className="card scroll-mt-[180px] p-4 sm:p-5">
      <div className="mb-3 flex items-center gap-2.5 border-b border-line pb-2.5">
        <Stamp kanji={kanji} size={24} />
        <h3 className="text-sm font-medium text-paper-100">{title}</h3>
      </div>
      {children}
    </section>
  );
}

function QuickMetric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-lg border border-line bg-ink-900 px-3 py-2.5">
      <p className="text-xs text-paper-500">{label}</p>
      <p className="tabular mt-0.5 font-mono text-xl font-medium text-paper-100">{value}</p>
    </div>
  );
}
