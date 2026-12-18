"use client";

import { useEffect, useMemo, useState } from "react";
import { AlertTriangle, Clock } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CopyIconButton } from "@/components/tools/jwt/copy-icon-button";
import {
  EPOCH_UNIT_LABELS,
  formatIsoLocal,
  formatLocal,
  formatRelative,
  formatUtc,
  parseEpoch,
  parseHumanDate,
  type DateZone,
  type EpochUnitChoice,
} from "@/lib/timestamp";

/** Ticks every second once mounted; null during SSR so server and client markup match. */
function useNow(): number | null {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setNow(Date.now());
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  return now;
}

interface ResultRow {
  label: string;
  value: string;
}

function ResultTable({ rows }: { rows: ResultRow[] }) {
  return (
    <ul className="flex flex-col divide-y rounded-lg border tool-surface">
      {rows.map((row) => (
        <li key={row.label} className="group flex items-center justify-between gap-3 px-3 py-2 text-sm">
          <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-3">
            <span className="w-36 shrink-0 text-xs font-medium text-muted-foreground uppercase">{row.label}</span>
            <span className="font-mono break-all">{row.value}</span>
          </div>
          <CopyIconButton value={row.value} label={row.label} />
        </li>
      ))}
    </ul>
  );
}

/** `epochFirst` puts the Unix values on top — what the Date → Timestamp direction is after. */
function buildRows(ms: number, now: number, epochFirst = false): ResultRow[] {
  const epochRows = [
    { label: "Unix seconds", value: String(Math.floor(ms / 1000)) },
    { label: "Unix milliseconds", value: String(Math.round(ms)) },
  ];
  const dateRows = [
    { label: "UTC", value: formatUtc(ms) },
    { label: "Your local time", value: formatLocal(ms) },
    { label: "ISO 8601 (UTC)", value: new Date(ms).toISOString() },
    { label: "ISO 8601 (local)", value: formatIsoLocal(ms) },
    { label: "Relative", value: formatRelative(ms, now) },
  ];
  return epochFirst ? [...epochRows, ...dateRows] : [...dateRows, ...epochRows];
}

function CurrentTime({ now }: { now: number | null }) {
  const seconds = now === null ? "—" : String(Math.floor(now / 1000));
  const millis = now === null ? "—" : String(now);

  return (
    <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        <Clock className="size-4" />
        Current Unix time
      </div>
      <div className="flex flex-wrap items-center gap-4">
        <span className="flex items-center gap-1 font-mono text-sm">
          <span className="text-xs text-muted-foreground">s</span> {seconds}
          {now !== null ? <CopyIconButton value={seconds} label="current Unix seconds" /> : null}
        </span>
        <span className="flex items-center gap-1 font-mono text-sm">
          <span className="text-xs text-muted-foreground">ms</span> {millis}
          {now !== null ? <CopyIconButton value={millis} label="current Unix milliseconds" /> : null}
        </span>
      </div>
    </div>
  );
}

function EpochToDatePanel({ now, initial }: { now: number | null; initial: string }) {
  const [input, setInput] = useState(initial);
  const [unit, setUnit] = useState<EpochUnitChoice>("auto");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (initial) setInput(initial);
  }, [initial]);

  const parsed = useMemo(() => (input.trim() ? parseEpoch(input, unit) : null), [input, unit]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Paste a Unix timestamp, e.g. 1767225600"
            inputMode="numeric"
            className="font-mono"
            aria-label="Unix timestamp"
          />
          <div className="flex gap-2">
            <Select value={unit} onValueChange={(next) => setUnit(next as EpochUnitChoice)}>
              <SelectTrigger className="w-40" aria-label="Timestamp unit">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="auto">Auto-detect unit</SelectItem>
                <SelectItem value="seconds">Seconds</SelectItem>
                <SelectItem value="milliseconds">Milliseconds</SelectItem>
                <SelectItem value="microseconds">Microseconds</SelectItem>
                <SelectItem value="nanoseconds">Nanoseconds</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setInput(String(Math.floor(Date.now() / 1000)))}>
              Now
            </Button>
          </div>
        </div>
        {parsed?.ok ? (
          <div>
            <Badge variant="outline">
              {parsed.detected ? "Detected: " : ""}
              {EPOCH_UNIT_LABELS[parsed.unit]}
            </Badge>
          </div>
        ) : null}
      </div>

      {parsed && !parsed.ok ? (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Not a valid timestamp</AlertTitle>
          <AlertDescription>{parsed.error}</AlertDescription>
        </Alert>
      ) : null}

      {parsed?.ok && now !== null ? <ResultTable rows={buildRows(parsed.ms, now)} /> : null}
    </div>
  );
}

function DateToEpochPanel({ now }: { now: number | null }) {
  const [input, setInput] = useState("");
  const [zone, setZone] = useState<DateZone>("local");

  const parsed = useMemo(() => (input.trim() ? parseHumanDate(input, zone) : null), [input, zone]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface">
        <div className="flex flex-col gap-2 sm:flex-row">
          <Input
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="e.g. 2027-01-01 09:30:00 or 2027-01-01T09:30:00Z"
            className="font-mono"
            aria-label="Date and time"
          />
          <div className="flex gap-2">
            <Select value={zone} onValueChange={(next) => setZone(next as DateZone)}>
              <SelectTrigger className="w-40" aria-label="Time zone">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="local">Local time</SelectItem>
                <SelectItem value="utc">UTC</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" onClick={() => setInput(formatIsoLocal(Date.now()).slice(0, 19).replace("T", " "))}>
              Now
            </Button>
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Dates without a <code>Z</code> or <code>+hh:mm</code> offset are read in the time zone selected above.
        </p>
      </div>

      {parsed && !parsed.ok ? (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Couldn&apos;t read that date</AlertTitle>
          <AlertDescription>{parsed.error}</AlertDescription>
        </Alert>
      ) : null}

      {parsed?.ok && now !== null ? <ResultTable rows={buildRows(parsed.ms, now, true)} /> : null}
    </div>
  );
}

export function TimestampTool() {
  const now = useNow();
  const [initialEpoch, setInitialEpoch] = useState("");

  // Deep link from the JWT decoder: /timestamp?t=1767225600
  useEffect(() => {
    const value = new URLSearchParams(window.location.search).get("t");
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (value && /^[-+]?\d+(\.\d+)?$/.test(value)) setInitialEpoch(value);
  }, []);

  return (
    <div className="flex flex-col gap-4">
      <CurrentTime now={now} />
      <Tabs defaultValue="epoch">
        <TabsList>
          <TabsTrigger value="epoch">Timestamp → Date</TabsTrigger>
          <TabsTrigger value="date">Date → Timestamp</TabsTrigger>
        </TabsList>
        <TabsContent value="epoch">
          <EpochToDatePanel now={now} initial={initialEpoch} />
        </TabsContent>
        <TabsContent value="date">
          <DateToEpochPanel now={now} />
        </TabsContent>
      </Tabs>
    </div>
  );
}
