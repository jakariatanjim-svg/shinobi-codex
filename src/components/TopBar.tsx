/* Shinobi Codex — top navigation, global search, random picker & sync state */

import { useEffect, useMemo, useRef, useState } from "react";
import { VIEWS, type ViewId } from "../lib/nav";
import { cn } from "../utils/cn";
import { formatNumber, powerOf, shortName } from "../lib/derive";
import type { Character } from "../lib/types";
import { Icon } from "./icons";
import { IconButton, Kbd, SmartImage, Stamp } from "./ui";

export interface SearchTarget {
  kind: "character" | "clan" | "village";
  label: string;
  id: number;
  sub: string;
  image?: string | null;
}

interface TopBarProps {
  view: ViewId;
  onView: (view: ViewId) => void;
  characters: Character[];
  clanNames: string[];
  villageNames: string[];
  onPick: (target: SearchTarget) => void;
  onRandom?: () => void;
  onRefresh: () => void;
  count: number;
  syncing: boolean;
}

export function TopBar({
  view,
  onView,
  characters,
  clanNames,
  villageNames,
  onPick,
  onRandom,
  onRefresh,
  count,
  syncing,
}: TopBarProps) {
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const [cursor, setCursor] = useState(0);
  const boxRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  /* Press "/" anywhere to focus search (skip when typing in a field). */
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const inField =
        target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.tagName === "SELECT" || target.isContentEditable);
      if (event.key === "/" && !inField) {
        event.preventDefault();
        inputRef.current?.focus();
        setOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const results = useMemo<SearchTarget[]>(() => {
    const q = query.trim().toLowerCase();
    if (q.length < 2) return [];
    const chars: SearchTarget[] = [];
    for (const character of characters) {
      const name = character.name.toLowerCase();
      if (name.startsWith(q) || name.includes(q)) {
        chars.push({
          kind: "character",
          label: character.name,
          id: character.id,
          sub: `${character.personal?.clan ?? "Unknown clan"} · ${powerOf(character).tier}`,
          image: character.images?.[0] ?? null,
        });
        if (chars.length >= 7) break;
      }
    }
    const clans: SearchTarget[] = clanNames
      .filter((name) => name.toLowerCase().includes(q))
      .slice(0, 3)
      .map((name, index) => ({ kind: "clan" as const, label: name, id: index, sub: "Clan", image: null }));
    const villages: SearchTarget[] = villageNames
      .filter((name) => name.toLowerCase().includes(q))
      .slice(0, 3)
      .map((name, index) => ({
        kind: "village" as const,
        label: name,
        id: index,
        sub: `Hidden village · ${shortName(name)}`,
        image: null,
      }));
    return [...chars, ...clans, ...villages].slice(0, 10);
  }, [query, characters, clanNames, villageNames]);

  useEffect(() => {
    setCursor(0);
  }, [query]);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (boxRef.current && !boxRef.current.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const choose = (target: SearchTarget) => {
    onPick(target);
    setQuery("");
    setOpen(false);
  };

  const listOpen = open && results.length > 0;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink-950">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center gap-3 sm:flex-nowrap">
          <button
            type="button"
            onClick={() => onView("dashboard")}
            className="group flex shrink-0 cursor-pointer items-center gap-3 text-left"
            aria-label="Shinobi Codex — overview"
          >
            {/* Flat registry mark: one ember shuriken, no spin, no glow. */}
            <svg viewBox="0 0 48 48" className="h-8 w-8 text-ember-400" aria-hidden="true">
              <path
                d="M24 5l5 15.5L44 24l-15 3.5L24 43l-5-15.5L4 24l15-3.5z"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinejoin="round"
              />
            </svg>
            <span className="leading-tight">
              <span className="block text-base font-semibold text-paper-100 transition-colors group-hover:text-ember-300">
                Shinobi Codex
              </span>
              <span className="block text-xs text-paper-500">Naruto & Boruto databook</span>
            </span>
          </button>

          <div ref={boxRef} className="relative order-3 w-full sm:order-none sm:ml-4 sm:max-w-md sm:flex-1">
            <div className="flex h-10 items-center gap-2 rounded-lg border border-line bg-ink-850 px-3 transition-colors focus-within:border-ember-400/50">
              <Icon name="search" className="shrink-0 text-paper-500" />
              <input
                ref={inputRef}
                value={query}
                role="combobox"
                aria-expanded={listOpen}
                aria-controls="global-search-listbox"
                aria-activedescendant={listOpen ? `search-option-${cursor}` : undefined}
                aria-label="Search the databook"
                onChange={(event) => {
                  setQuery(event.target.value);
                  setOpen(true);
                }}
                onFocus={() => setOpen(true)}
                onKeyDown={(event) => {
                  if (event.key === "Escape") {
                    setOpen(false);
                    return;
                  }
                  if (!results.length) return;
                  if (event.key === "ArrowDown") {
                    event.preventDefault();
                    setCursor((prev) => (prev + 1) % results.length);
                  } else if (event.key === "ArrowUp") {
                    event.preventDefault();
                    setCursor((prev) => (prev - 1 + results.length) % results.length);
                  } else if (event.key === "Enter") {
                    event.preventDefault();
                    choose(results[cursor]);
                  }
                }}
                placeholder="Search the databook"
                className="w-full bg-transparent text-sm text-paper-100 placeholder:text-paper-500 focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => {
                    setQuery("");
                    setOpen(false);
                  }}
                  className="grid h-6 w-6 shrink-0 cursor-pointer place-items-center rounded text-paper-500 hover:bg-ink-700 hover:text-paper-100"
                >
                  <Icon name="x" size={14} />
                </button>
              ) : (
                <Kbd>/</Kbd>
              )}
            </div>

            {listOpen && (
              <div
                id="global-search-listbox"
                role="listbox"
                aria-label="Search results"
                className="absolute inset-x-0 top-full z-50 mt-2 max-h-96 overflow-y-auto rounded-xl border border-line bg-ink-850 p-1.5 shadow-[0_8px_24px_rgba(0,0,0,0.5)]"
              >
                {results.map((target, index) => (
                  <button
                    key={`${target.kind}-${target.label}-${index}`}
                    id={`search-option-${index}`}
                    type="button"
                    role="option"
                    aria-selected={index === cursor}
                    onMouseEnter={() => setCursor(index)}
                    onClick={() => choose(target)}
                    className={cn(
                      "flex w-full cursor-pointer items-center gap-3 rounded-lg px-2.5 py-2 text-left",
                      index === cursor ? "bg-ink-800" : "hover:bg-ink-800/60",
                    )}
                  >
                    <span className="h-9 w-9 shrink-0 overflow-hidden rounded-md border border-line">
                      <SmartImage src={target.image} name={target.label} alt={target.label} width={120} className="h-full w-full" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium text-paper-100">{target.label}</span>
                      <span className="block truncate text-xs text-paper-500">{target.sub}</span>
                    </span>
                    <span className="shrink-0 font-mono text-[11px] text-paper-500">{target.kind}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="ml-auto flex shrink-0 items-center gap-2">
            <span className="hidden items-center gap-2 font-mono text-xs text-paper-500 md:flex">
              <span className={cn("h-1.5 w-1.5 rounded-full", syncing ? "bg-ember-400" : "bg-positive")} />
              {syncing ? "Syncing" : `${formatNumber(count)} records`}
            </span>
            {onRandom && (
              <IconButton title="Open a random shinobi" onClick={onRandom}>
                <Icon name="dice" />
              </IconButton>
            )}
            <IconButton title="Sync with the Dattebayo archive" onClick={onRefresh} busy={syncing}>
              <Icon name="refresh" />
            </IconButton>
          </div>
        </div>

        <nav aria-label="Databook sections" className="scroll-rail -mx-1 flex items-center gap-1 overflow-x-auto px-1">
          {VIEWS.map((item) => {
            const active = item.id === view;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onView(item.id)}
                title={item.blurb}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex h-9 shrink-0 cursor-pointer items-center gap-2 rounded-lg px-2.5",
                  active ? "bg-ink-800 text-paper-100" : "text-paper-300 hover:bg-ink-850 hover:text-paper-100",
                )}
              >
                <Stamp kanji={item.kanji} size={20} active={active} />
                <span className="text-[13px] font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
