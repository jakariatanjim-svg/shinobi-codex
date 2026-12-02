/* Shinobi Codex — boot screen: a quiet desk while the archive opens */

import { formatNumber } from "../lib/derive";
import type { LoadState } from "../lib/types";
import { Button } from "./ui";

const TIPS = [
  "Every databook entry is streamed live from the Dattebayo archive.",
  "Artwork is the official anime/manga art served by the Naruto fandom archive.",
  "The Chakra Index is derived from jutsu count, rank, kekkei genkai and classifications.",
  "Family links are clickable — hop between relatives without losing your place.",
  "Snapshots are cached in your browser, so the next visit is instant.",
];

export function LoadingScreen({ state, onRetry }: { state: LoadState; onRetry: () => void }) {
  const failed = state.phase === "error";
  const pct = Math.round(state.progress * 100);

  return (
    <div className="codex-shell flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <svg viewBox="0 0 48 48" className="h-14 w-14 text-ember-400" aria-hidden="true">
        <path
          d="M24 5l5 15.5L44 24l-15 3.5L24 43l-5-15.5L4 24l15-3.5z"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinejoin="round"
        />
      </svg>

      <p className="mt-6 text-xs text-paper-500">Shinobi Codex</p>
      <h1 className="mt-1 text-2xl font-medium text-paper-100 sm:text-3xl">
        {failed ? "Couldn't open the databook" : "Opening the databook"}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-paper-300" role="status">
        {failed
          ? state.error ?? "The Dattebayo archive could not be reached."
          : state.counts.characters > 0
            ? `${state.message} ${formatNumber(state.counts.characters)} shinobi recorded so far.`
            : state.message}
      </p>

      {!failed && (
        <div className="mt-8 w-full max-w-md">
          <div className="meter h-1.5">
            <span style={{ width: `${Math.max(4, pct)}%`, background: "#ff9d3d" }} />
          </div>
          <div className="mt-2 flex justify-between font-mono text-xs text-paper-500">
            <span>Loading records</span>
            <span className="tabular text-paper-300">{pct}%</span>
          </div>
        </div>
      )}

      {failed && (
        <Button variant="primary" size="lg" icon="refresh" className="mt-8" onClick={onRetry}>
          Try again
        </Button>
      )}

      <p className="mt-10 max-w-sm text-xs leading-relaxed text-paper-500">
        {TIPS[Math.floor(state.progress * TIPS.length) % TIPS.length]}
      </p>
    </div>
  );
}
