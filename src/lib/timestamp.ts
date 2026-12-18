export type EpochUnit = "seconds" | "milliseconds" | "microseconds" | "nanoseconds";
export type EpochUnitChoice = "auto" | EpochUnit;

export const EPOCH_UNIT_LABELS: Record<EpochUnit, string> = {
  seconds: "Seconds",
  milliseconds: "Milliseconds",
  microseconds: "Microseconds",
  nanoseconds: "Nanoseconds",
};

const UNIT_TO_MS: Record<EpochUnit, number> = {
  seconds: 1000,
  milliseconds: 1,
  microseconds: 1 / 1000,
  nanoseconds: 1 / 1_000_000,
};

/** JS Date's valid range: ±8.64e15 ms from the epoch. */
const MAX_DATE_MS = 8.64e15;

/**
 * Guess the unit from magnitude, the same heuristic most epoch converters use:
 * up to 11 digits is seconds (covers years 1973–5138), up to 14 is milliseconds,
 * up to 17 is microseconds, anything longer is nanoseconds.
 */
export function detectEpochUnit(value: number): EpochUnit {
  const abs = Math.abs(value);
  if (abs < 1e11) return "seconds";
  if (abs < 1e14) return "milliseconds";
  if (abs < 1e17) return "microseconds";
  return "nanoseconds";
}

export type EpochParseResult =
  | { ok: true; ms: number; unit: EpochUnit; detected: boolean }
  | { ok: false; error: string };

export function parseEpoch(input: string, unitChoice: EpochUnitChoice): EpochParseResult {
  const trimmed = input.trim().replace(/[_,\s]/g, "");
  if (!/^[-+]?\d+(\.\d+)?$/.test(trimmed)) {
    return { ok: false, error: "A Unix timestamp is a whole number of seconds (or milliseconds) — digits only." };
  }
  const value = Number(trimmed);
  const unit = unitChoice === "auto" ? detectEpochUnit(value) : unitChoice;
  const ms = value * UNIT_TO_MS[unit];
  if (!Number.isFinite(ms) || Math.abs(ms) > MAX_DATE_MS) {
    return { ok: false, error: "That timestamp is outside the range a JavaScript date can represent." };
  }
  return { ok: true, ms, unit, detected: unitChoice === "auto" };
}

export type DateZone = "local" | "utc";

export type DateParseResult = { ok: true; ms: number } | { ok: false; error: string };

const DATE_PATTERN =
  /^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2})(?:\.(\d{1,9}))?)?)?\s*(Z|[+-]\d{2}:?\d{2})?$/i;

/**
 * Parse a human date into epoch milliseconds. ISO-like strings ("2027-01-01", "2027-01-01 09:30",
 * "2027-01-01T09:30:00Z") are parsed strictly; a string without an explicit offset is read in
 * `zone`. Anything else falls back to the browser's Date parser (RFC 2822 etc.).
 */
export function parseHumanDate(input: string, zone: DateZone): DateParseResult {
  const trimmed = input.trim();
  if (!trimmed) return { ok: false, error: "Enter a date." };

  const match = DATE_PATTERN.exec(trimmed);
  if (match) {
    const [, y, mo, d, h = "0", mi = "0", s = "0", frac = "0", offset] = match;
    const parts = [Number(y), Number(mo) - 1, Number(d), Number(h), Number(mi), Number(s), Number(frac.padEnd(3, "0").slice(0, 3))] as const;
    if (parts[1] > 11 || parts[2] < 1 || parts[2] > 31 || parts[3] > 23 || parts[4] > 59 || parts[5] > 60) {
      return { ok: false, error: "That date has an out-of-range month, day, or time." };
    }
    let ms: number;
    if (offset) {
      ms = Date.UTC(...parts);
      if (offset.toUpperCase() !== "Z") {
        const sign = offset.startsWith("-") ? -1 : 1;
        const digits = offset.slice(1).replace(":", "");
        const offsetMinutes = Number(digits.slice(0, 2)) * 60 + Number(digits.slice(2, 4));
        ms -= sign * offsetMinutes * 60_000;
      }
    } else if (zone === "utc") {
      ms = Date.UTC(...parts);
    } else {
      ms = new Date(...parts).getTime();
    }
    return Number.isFinite(ms) ? { ok: true, ms } : { ok: false, error: "Couldn't read that date." };
  }

  const fallback = Date.parse(trimmed);
  if (Number.isFinite(fallback)) return { ok: true, ms: fallback };
  return { ok: false, error: "Couldn't read that date. Try ISO 8601, e.g. 2027-01-01T09:30:00Z." };
}

const RELATIVE_UNITS: { unit: Intl.RelativeTimeFormatUnit; ms: number }[] = [
  { unit: "year", ms: 365.25 * 86_400_000 },
  { unit: "month", ms: 30.44 * 86_400_000 },
  { unit: "week", ms: 7 * 86_400_000 },
  { unit: "day", ms: 86_400_000 },
  { unit: "hour", ms: 3_600_000 },
  { unit: "minute", ms: 60_000 },
  { unit: "second", ms: 1000 },
];

const RELATIVE_FORMAT = new Intl.RelativeTimeFormat("en", { numeric: "auto" });

/** "in 2 hours", "3 days ago", "now". */
export function formatRelative(targetMs: number, nowMs: number): string {
  const diff = targetMs - nowMs;
  const abs = Math.abs(diff);
  if (abs < 1000) return "now";
  const unit = RELATIVE_UNITS.find((candidate) => abs >= candidate.ms) ?? RELATIVE_UNITS[RELATIVE_UNITS.length - 1];
  return RELATIVE_FORMAT.format(Math.round(diff / unit.ms), unit.unit);
}

const UTC_FORMAT = new Intl.DateTimeFormat("en-GB", {
  weekday: "short",
  year: "numeric",
  month: "short",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

export function formatUtc(ms: number): string {
  return `${UTC_FORMAT.format(new Date(ms))} UTC`;
}

/** Local time in the visitor's own time zone and locale — call on the client only. */
export function formatLocal(ms: number): string {
  return new Intl.DateTimeFormat(undefined, {
    weekday: "short",
    year: "numeric",
    month: "short",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZoneName: "short",
  }).format(new Date(ms));
}

/** ISO 8601 with the local UTC offset, e.g. 2027-01-01T10:30:00+01:00. */
export function formatIsoLocal(ms: number): string {
  const date = new Date(ms);
  const pad = (n: number, width = 2) => String(Math.abs(n)).padStart(width, "0");
  const offsetMinutes = -date.getTimezoneOffset();
  const sign = offsetMinutes >= 0 ? "+" : "-";
  const millis = date.getMilliseconds() ? `.${pad(date.getMilliseconds(), 3)}` : "";
  return (
    `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}` +
    `T${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}${millis}` +
    `${sign}${pad(Math.floor(Math.abs(offsetMinutes) / 60))}:${pad(Math.abs(offsetMinutes) % 60)}`
  );
}
