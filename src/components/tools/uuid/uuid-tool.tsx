"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { Check, CheckCircle2, Copy, Download, RefreshCw, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { CopyIconButton } from "@/components/tools/jwt/copy-icon-button";
import { useClipboard } from "@/hooks/use-clipboard";
import { formatUuid, generateUuids, inspectUuid, type UuidVersion } from "@/lib/uuid";

function GeneratePanel() {
  const [version, setVersion] = useState<UuidVersion>("v4");
  const [countText, setCountText] = useState("1");
  const [uppercase, setUppercase] = useState(false);
  const [hyphens, setHyphens] = useState(true);
  const [braces, setBraces] = useState(false);
  const [raw, setRaw] = useState<string[]>([]);
  const { copied, copy } = useClipboard();

  const count = Math.min(Math.max(parseInt(countText, 10) || 1, 1), 1000);
  const regenerate = (nextVersion = version, nextCount = count) => setRaw(generateUuids(nextVersion, nextCount));

  // Generated after mount (not during render) so server and client HTML match.
  useEffect(() => {
    queueMicrotask(() => setRaw(generateUuids("v4", 1)));
  }, []);

  const formatted = useMemo(
    () => raw.map((uuid) => formatUuid(uuid, { uppercase, hyphens, braces })),
    [raw, uppercase, hyphens, braces]
  );
  const allText = formatted.join("\n");

  function download() {
    const url = URL.createObjectURL(new Blob([allText + "\n"], { type: "text/plain" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = `uuids-${version}-${formatted.length}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="tool-surface flex flex-wrap items-end gap-3 rounded-lg border p-3">
        <div className="flex flex-col gap-1">
          <span className="text-xs font-medium text-muted-foreground uppercase">Version</span>
          <Select
            value={version}
            onValueChange={(next) => {
              setVersion(next as UuidVersion);
              regenerate(next as UuidVersion);
            }}
          >
            <SelectTrigger size="sm" className="w-56" aria-label="UUID version">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="v4">v4 — random</SelectItem>
              <SelectItem value="v7">v7 — time-ordered (sortable)</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="flex flex-col gap-1">
          <label className="text-xs font-medium text-muted-foreground uppercase" htmlFor="uuid-count">
            How many (1–1000)
          </label>
          <Input
            id="uuid-count"
            type="number"
            min={1}
            max={1000}
            value={countText}
            onChange={(event) => setCountText(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") regenerate();
            }}
            className="h-8 w-28"
          />
        </div>
        <Button size="sm" onClick={() => regenerate()}>
          <RefreshCw />
          Generate
        </Button>
        <div className="flex flex-wrap items-center gap-3 pb-1.5">
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox checked={uppercase} onCheckedChange={(checked) => setUppercase(checked === true)} />
            Uppercase
          </label>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox checked={hyphens} onCheckedChange={(checked) => setHyphens(checked === true)} />
            Hyphens
          </label>
          <label className="flex items-center gap-2 text-sm text-muted-foreground">
            <Checkbox checked={braces} onCheckedChange={(checked) => setBraces(checked === true)} />
            {"{Braces}"}
          </label>
        </div>
      </div>

      <div className="tool-surface flex flex-col gap-2 rounded-lg border p-3">
        {formatted.length === 1 ? (
          <div className="flex items-center gap-2 rounded-md bg-muted/40 px-3 py-4">
            <span className="min-w-0 flex-1 font-mono text-lg break-all" data-testid="uuid-single">
              {formatted[0]}
            </span>
            <CopyIconButton value={formatted[0]} label="UUID" />
          </div>
        ) : (
          <Textarea
            value={allText}
            readOnly
            className="min-h-64 font-mono text-sm"
            aria-label="Generated UUIDs"
            placeholder="Generating…"
          />
        )}
        <div className="flex items-center justify-between gap-2">
          <span className="text-xs text-muted-foreground">
            {formatted.length} UUID{formatted.length === 1 ? "" : "s"} · generated in your browser with crypto.getRandomValues
          </span>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" disabled={!allText} onClick={() => copy(allText)}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : formatted.length > 1 ? "Copy all" : "Copy"}
            </Button>
            <Button variant="outline" size="sm" disabled={!allText} onClick={download}>
              <Download />
              .txt
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

function ValidatePanel() {
  const [input, setInput] = useState("");
  const results = useMemo(
    () =>
      input
        .split(/\r?\n/)
        .map((line) => line.trim())
        .filter(Boolean)
        .slice(0, 200)
        .map(inspectUuid),
    [input]
  );

  return (
    <div className="flex flex-col gap-4">
      <div className="tool-surface flex flex-col gap-2 rounded-lg border p-3">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Paste one or more UUIDs (one per line) to check them and read their version, variant and creation time…"
          className="min-h-28 font-mono text-sm"
          aria-label="UUIDs to validate"
        />
      </div>
      {results.length > 0 ? (
        <ul className="tool-surface flex flex-col divide-y rounded-lg border">
          {results.map((info, index) => (
            <li key={`${index}-${info.input}`} className="flex flex-col gap-1 px-3 py-2 text-sm">
              <div className="flex items-center gap-2">
                {info.valid ? (
                  <CheckCircle2 className="size-4 shrink-0 text-emerald-600" aria-label="Valid" />
                ) : (
                  <XCircle className="size-4 shrink-0 text-destructive" aria-label="Invalid" />
                )}
                <span className="min-w-0 font-mono break-all">{info.normalized ?? info.input}</span>
              </div>
              {info.valid ? (
                <div className="flex flex-wrap gap-x-4 gap-y-1 pl-6 text-xs text-muted-foreground">
                  {info.version !== undefined ? <span>Version {info.version}</span> : null}
                  {info.variant ? <span>Variant: {info.variant}</span> : null}
                  {info.note ? <span>{info.note}</span> : null}
                  {info.timestampMs !== undefined ? (
                    <Link href={`/timestamp?t=${info.timestampMs}`} className="underline underline-offset-2">
                      Created {new Date(info.timestampMs).toISOString()}
                    </Link>
                  ) : null}
                </div>
              ) : (
                <span className="pl-6 text-xs text-destructive">{info.error}</span>
              )}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function UuidTool() {
  return (
    <Tabs defaultValue="generate">
      <TabsList>
        <TabsTrigger value="generate">Generate</TabsTrigger>
        <TabsTrigger value="validate">Validate &amp; decode</TabsTrigger>
      </TabsList>
      <TabsContent value="generate">
        <GeneratePanel />
      </TabsContent>
      <TabsContent value="validate">
        <ValidatePanel />
      </TabsContent>
    </Tabs>
  );
}
