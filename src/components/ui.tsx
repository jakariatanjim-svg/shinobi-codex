/* Shinobi Codex — shared UI primitives.
   Quiet chrome: ink surfaces, hairlines, one ember accent. The registry
   stamp (a kanji in a hairline square) is the product's signature mark. */

import { useEffect, useMemo, useState, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "../utils/cn";
import { imageCandidates, initials } from "../lib/derive";
import { Icon, type IconName } from "./icons";

/* ------------------------------------------------------------------ */
/* signature                                                           */
/* ------------------------------------------------------------------ */

/** The registry stamp: one kanji, one hairline square, quiet ink. */
export function Stamp({
  kanji,
  size = 28,
  active,
  className,
}: {
  kanji: string;
  size?: number;
  active?: boolean;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "inline-flex shrink-0 select-none items-center justify-center border font-sans leading-none",
        active ? "border-ember-400/40 text-ember-400" : "border-line text-paper-500",
        className,
      )}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.5), borderRadius: size <= 24 ? 4 : 6 }}
    >
      {kanji}
    </span>
  );
}

/* ------------------------------------------------------------------ */
/* imagery                                                             */
/* ------------------------------------------------------------------ */

/** Flat fallback for missing artwork — initials scale with the box. */
export function Monogram({ name, className }: { name: string; className?: string }) {
  return (
    <div className={cn("flex h-full w-full items-center justify-center bg-ink-800", className)}>
      <svg viewBox="0 0 40 40" className="h-full w-full" aria-hidden="true">
        <text
          x="20"
          y="21"
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize="13"
          className="fill-paper-500 font-mono"
        >
          {initials(name)}
        </text>
      </svg>
    </div>
  );
}

interface SmartImageProps {
  src?: string | null;
  alt: string;
  name: string;
  width?: number;
  className?: string;
  eager?: boolean;
}

/** Loads official Fandom artwork, stepping down to the raw file then a monogram.
 *  referrerPolicy="no-referrer" is required — Fandom CDN returns 403 when a
 *  cross-origin Referer header is present (hotlink protection). */
export function SmartImage({ src, alt, name, width = 400, className, eager }: SmartImageProps) {
  // Walks sized/raw URLs across every extension casing — Fandom paths are
  // case-sensitive and the API lowercases some of them (Jiraiya, Tsunade…).
  const sources = useMemo(() => (src ? imageCandidates(src, width) : []), [src, width]);

  const [stage, setStage] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setStage(0);
    setLoaded(false);
  }, [src]);

  if (!sources.length || stage >= sources.length) {
    return <Monogram name={name} className={className} />;
  }

  return (
    <div className={cn("relative overflow-hidden bg-ink-800", className)}>
      <img
        key={sources[stage]}
        src={sources[stage]}
        alt={alt}
        loading={eager ? "eager" : "lazy"}
        decoding="async"
        /* no-referrer suppresses the Referer header so Fandom CDN hotlink
           protection does not block the request. Do NOT set crossOrigin here
           because Fandom does not send CORS headers and the browser would
           refuse the response entirely. */
        referrerPolicy="no-referrer"
        onLoad={(event) => {
          // Reject proxy error graphics / 1px placeholders and try the next source
          if (event.currentTarget.naturalWidth > 0 && event.currentTarget.naturalWidth < 24) {
            setLoaded(false);
            setStage((prev) => prev + 1);
            return;
          }
          setLoaded(true);
        }}
        onError={() => {
          setLoaded(false);
          setStage((prev) => prev + 1);
        }}
        className={cn(
          "h-full w-full object-cover transition-opacity duration-300",
          loaded ? "opacity-100" : "opacity-0",
        )}
        draggable={false}
      />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* atoms                                                               */
/* ------------------------------------------------------------------ */

/** Quiet interactive tag. Active = a surface step with an ember hairline. */
export function Chip({
  children,
  active,
  onClick,
  title,
  className,
}: {
  children: ReactNode;
  active?: boolean;
  onClick?: () => void;
  title?: string;
  className?: string;
}) {
  return (
    <button
      type="button"
      title={title}
      aria-pressed={onClick ? Boolean(active) : undefined}
      onClick={onClick}
      className={cn(
        "inline-flex h-8 shrink-0 items-center gap-1.5 rounded-md border px-2.5 text-xs whitespace-nowrap",
        onClick ? "cursor-pointer" : "cursor-default",
        active
          ? "border-ember-400/40 bg-ember-400/10 text-ember-300"
          : "border-line bg-ink-800 text-paper-300 hover:border-line-strong hover:text-paper-100",
        className,
      )}
    >
      {children}
    </button>
  );
}

/** Static tag. A semantic color (village, rank, nature) becomes a small dot. */
export function Pill({ children, color, className }: { children: ReactNode; color?: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex h-6 items-center gap-1.5 rounded-md border border-line bg-ink-800 px-2 text-xs text-paper-300 whitespace-nowrap",
        className,
      )}
    >
      {color && <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full" style={{ background: color }} />}
      {children}
    </span>
  );
}

/** Data meter: neutral track, one solid fill. No gradient, no glow. */
export function Meter({ value, color = "#ff9d3d", height = 6 }: { value: number; color?: string; height?: number }) {
  return (
    <div className="meter" style={{ height }}>
      <span style={{ width: `${Math.max(2, Math.min(100, value))}%`, background: color }} />
    </div>
  );
}

export function SectionTitle({
  kicker,
  title,
  subtitle,
  kanji,
  right,
}: {
  kicker?: string;
  title: string;
  subtitle?: string;
  kanji?: string;
  right?: ReactNode;
}) {
  return (
    <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
      <div className="flex items-start gap-3">
        {kanji && <Stamp kanji={kanji} size={32} className="mt-0.5" />}
        <div>
          {kicker && <p className="text-xs text-paper-500">{kicker}</p>}
          <h2 className="text-xl font-medium text-paper-100 sm:text-2xl">{title}</h2>
          {subtitle && <p className="mt-1 max-w-2xl text-sm leading-relaxed text-paper-300">{subtitle}</p>}
        </div>
      </div>
      {right}
    </div>
  );
}

/** A stat is a number: label, figure, optional context. Nothing decorative. */
export function StatTile({ label, value, hint }: { label: string; value: string | number; hint?: string }) {
  return (
    <div className="card p-4">
      <p className="text-xs text-paper-500">{label}</p>
      <p className="tabular mt-1 font-mono text-2xl font-medium leading-none text-paper-100">{value}</p>
      {hint && <p className="mt-1.5 truncate text-xs text-paper-500">{hint}</p>}
    </div>
  );
}

export function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line py-2 last:border-0">
      <dt className="shrink-0 text-xs text-paper-500">{label}</dt>
      <dd className="text-right text-sm text-paper-100">{children}</dd>
    </div>
  );
}

export function EmptyState({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="card flex flex-col items-center gap-2 px-6 py-12 text-center">
      <Stamp kanji="封" size={36} />
      <p className="mt-1 text-base font-medium text-paper-100">{title}</p>
      {hint && <p className="max-w-md text-sm text-paper-300">{hint}</p>}
    </div>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cn("rounded-lg bg-ink-800", className)} />;
}

/* ------------------------------------------------------------------ */
/* controls                                                            */
/* ------------------------------------------------------------------ */

/** Keycap — a real key hint, hidden on touch devices. */
export function Kbd({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <kbd
      className={cn(
        "pointer-events-none hidden select-none rounded border border-line bg-ink-800 px-1.5 py-0.5",
        "font-mono text-[11px] leading-none text-paper-500 shadow-[inset_0_-1px_0_rgba(0,0,0,0.4)] sm:inline-block",
        className,
      )}
    >
      {children}
    </kbd>
  );
}

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "md" | "lg";
  icon?: IconName;
  iconRight?: IconName;
}

/** One button system: primary is off-white ink-on-paper, secondary a hairline step. */
export function Button({
  variant = "secondary",
  size = "md",
  icon,
  iconRight,
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type="button"
      className={cn(
        "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-lg font-medium whitespace-nowrap",
        size === "lg" ? "h-11 px-5 text-sm" : "h-9 px-4 text-sm",
        variant === "primary" && "bg-paper-100 text-ink-950 hover:bg-white",
        variant === "secondary" && "border border-line bg-ink-800 text-paper-100 hover:border-line-strong hover:bg-ink-700",
        variant === "ghost" && "text-paper-300 hover:bg-ink-800 hover:text-paper-100",
        className,
      )}
      {...rest}
    >
      {icon && <Icon name={icon} />}
      {children}
      {iconRight && <Icon name={iconRight} />}
    </button>
  );
}

export interface IconButtonProps {
  title: string;
  onClick?: () => void;
  active?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
  busy?: boolean;
}

/** IconButton — 40px hit area, focus-visible ring, quiet surface step. */
export function IconButton({ title, onClick, active, disabled, className, children, busy }: IconButtonProps) {
  return (
    <button
      type="button"
      title={title}
      aria-label={title}
      aria-pressed={active}
      disabled={disabled || busy}
      onClick={onClick}
      className={cn(
        "grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-lg border",
        "disabled:pointer-events-none",
        busy && "cursor-wait",
        active
          ? "border-ember-400/40 bg-ember-400/10 text-ember-300"
          : "border-line bg-ink-800 text-paper-300 hover:border-line-strong hover:text-paper-100",
        className,
      )}
    >
      {busy ? <Icon name="refresh" className="animate-spin" /> : children}
    </button>
  );
}

export function SortSelect<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { value: T; label: string }[];
  onChange: (value: T) => void;
}) {
  return (
    <label className="flex items-center gap-2 text-xs text-paper-500">
      {label}
      <select
        value={value}
        onChange={(event) => onChange(event.target.value as T)}
        className="h-8 cursor-pointer rounded-lg border border-line bg-ink-800 px-2.5 text-xs text-paper-100 outline-none hover:border-line-strong focus:border-ember-400/50"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value} className="bg-ink-900 text-paper-100">
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}

export function Toggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="flex h-10 w-full cursor-pointer items-center justify-between gap-3 rounded-lg border border-line bg-ink-800 px-3 text-left text-sm text-paper-300 hover:border-line-strong"
    >
      <span>{label}</span>
      <span
        aria-hidden="true"
        className={cn(
          "relative h-5 w-9 shrink-0 rounded-full transition-colors",
          checked ? "bg-ember-400" : "bg-ink-600",
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 h-4 w-4 rounded-full bg-paper-100 transition-transform",
            checked && "translate-x-4",
          )}
        />
      </span>
    </button>
  );
}
