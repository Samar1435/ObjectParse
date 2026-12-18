"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, ArrowLeftRight, Check, Copy } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { CopyIconButton } from "@/components/tools/jwt/copy-icon-button";
import { useClipboard } from "@/hooks/use-clipboard";
import { decodeUrl, encodeUrl, parseQueryString, type UrlEncodeMode } from "@/lib/url-encode";
import { formatBytes } from "@/lib/utils";

function OutputBox({ value, placeholder }: { value: string; placeholder: string }) {
  const { copied, copy } = useClipboard();
  return (
    <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface">
      <Textarea value={value} readOnly placeholder={placeholder} className="min-h-32 font-mono text-sm" />
      <div className="flex items-center justify-between">
        <span className="text-xs text-muted-foreground">{value ? formatBytes(new TextEncoder().encode(value).length) : ""}</span>
        <Button variant="outline" size="sm" disabled={!value} onClick={() => copy(value)}>
          {copied ? <Check /> : <Copy />}
          {copied ? "Copied" : "Copy"}
        </Button>
      </div>
    </div>
  );
}

function EncodePanel({ onSwap }: { onSwap: (value: string) => void }) {
  const [input, setInput] = useState("");
  const [mode, setMode] = useState<UrlEncodeMode>("component");
  const [spaceAsPlus, setSpaceAsPlus] = useState(false);

  const output = useMemo(() => (input ? encodeUrl(input, mode, spaceAsPlus) : ""), [input, mode, spaceAsPlus]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Type or paste text to URL-encode… e.g. name=Jürgen & Co / 50% off"
          className="min-h-32 font-mono text-sm"
          aria-label="Text to encode"
        />
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-3">
            <Select value={mode} onValueChange={(next) => setMode(next as UrlEncodeMode)}>
              <SelectTrigger size="sm" className="w-64" aria-label="Encoding mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="component">Component (encodeURIComponent)</SelectItem>
                <SelectItem value="uri">Full URL (encodeURI)</SelectItem>
              </SelectContent>
            </Select>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Checkbox checked={spaceAsPlus} onCheckedChange={(checked) => setSpaceAsPlus(checked === true)} />
              Spaces as +
            </label>
          </div>
          <Button variant="ghost" size="sm" disabled={!output} onClick={() => onSwap(output)}>
            <ArrowLeftRight />
            Decode result
          </Button>
        </div>
      </div>
      <OutputBox value={output} placeholder="Encoded output will appear here…" />
    </div>
  );
}

function DecodePanel({ input, setInput }: { input: string; setInput: (value: string) => void }) {
  const [plusAsSpace, setPlusAsSpace] = useState(true);
  const result = useMemo(() => (input ? decodeUrl(input, plusAsSpace) : null), [input, plusAsSpace]);

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Paste percent-encoded text to decode… e.g. caf%C3%A9%20au%20lait"
          className="min-h-32 font-mono text-sm"
          aria-label="Text to decode"
        />
        <label className="flex items-center gap-2 text-sm text-muted-foreground">
          <Checkbox checked={plusAsSpace} onCheckedChange={(checked) => setPlusAsSpace(checked === true)} />
          Treat + as a space (form / query-string encoding)
        </label>
      </div>
      {result && !result.ok ? (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertTitle>Can&apos;t decode this input</AlertTitle>
          <AlertDescription>{result.error}</AlertDescription>
        </Alert>
      ) : null}
      <OutputBox value={result?.ok ? result.value : ""} placeholder="Decoded output will appear here…" />
    </div>
  );
}

function safeDecodeUri(value: string): string {
  try {
    return decodeURI(value);
  } catch {
    return value;
  }
}

function QueryStringPanel() {
  const [input, setInput] = useState("");
  const parsed = useMemo(() => (input.trim() ? parseQueryString(input) : null), [input]);

  const urlParts = parsed?.url
    ? [
        { label: "Protocol", value: parsed.url.protocol },
        { label: "Host", value: parsed.url.host },
        { label: "Path", value: safeDecodeUri(parsed.url.pathname) },
        { label: "Fragment", value: parsed.url.hash },
      ].filter((part) => part.value)
    : [];

  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2 rounded-lg border p-3 tool-surface">
        <Textarea
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Paste a full URL or a query string… e.g. https://example.com/search?q=json%20formatter&page=2"
          className="min-h-24 font-mono text-sm"
          aria-label="URL or query string"
        />
      </div>

      {urlParts.length > 0 ? (
        <ul className="flex flex-col divide-y rounded-lg border tool-surface">
          {urlParts.map((part) => (
            <li key={part.label} className="flex items-center justify-between gap-3 px-3 py-2 text-sm">
              <div className="flex min-w-0 items-baseline gap-3">
                <span className="w-20 shrink-0 text-xs font-medium text-muted-foreground uppercase">{part.label}</span>
                <span className="font-mono break-all">{part.value}</span>
              </div>
              <CopyIconButton value={part.value} label={part.label} />
            </li>
          ))}
        </ul>
      ) : null}

      {parsed ? (
        parsed.params.length === 0 ? (
          <p className="rounded-lg border border-dashed p-3 text-center text-xs text-muted-foreground">
            No query parameters found.
          </p>
        ) : (
          <div className="overflow-x-auto rounded-lg border tool-surface">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b text-left text-xs text-muted-foreground uppercase">
                  <th className="px-3 py-2 font-medium">#</th>
                  <th className="px-3 py-2 font-medium">Key</th>
                  <th className="px-3 py-2 font-medium">Decoded value</th>
                  <th className="px-3 py-2 font-medium">Raw value</th>
                  <th className="px-3 py-2" />
                </tr>
              </thead>
              <tbody className="divide-y">
                {parsed.params.map((param, index) => (
                  <tr key={`${index}-${param.rawKey}`} className="align-top">
                    <td className="px-3 py-2 text-xs text-muted-foreground">{index + 1}</td>
                    <td className="px-3 py-2 font-mono break-all">{param.key}</td>
                    <td className="px-3 py-2 font-mono break-all">{param.value}</td>
                    <td className="px-3 py-2 font-mono break-all text-muted-foreground">{param.rawValue}</td>
                    <td className="px-1 py-1">
                      <CopyIconButton value={param.value} label={`${param.key} value`} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      ) : null}
    </div>
  );
}

export function UrlEncodeTool() {
  const [tab, setTab] = useState("encode");
  const [decodeInput, setDecodeInput] = useState("");

  return (
    <Tabs value={tab} onValueChange={setTab}>
      <TabsList>
        <TabsTrigger value="encode">Encode</TabsTrigger>
        <TabsTrigger value="decode">Decode</TabsTrigger>
        <TabsTrigger value="query">Query string parser</TabsTrigger>
      </TabsList>
      <TabsContent value="encode">
        <EncodePanel
          onSwap={(value) => {
            setDecodeInput(value);
            setTab("decode");
          }}
        />
      </TabsContent>
      <TabsContent value="decode">
        <DecodePanel input={decodeInput} setInput={setDecodeInput} />
      </TabsContent>
      <TabsContent value="query">
        <QueryStringPanel />
      </TabsContent>
    </Tabs>
  );
}
