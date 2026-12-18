"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { AlertTriangle, CheckCircle2, FileText, KeyRound, Upload, X, XCircle } from "lucide-react";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { CopyIconButton } from "@/components/tools/jwt/copy-icon-button";
import { bytesToPlainHex } from "@/lib/base64";
import {
  decodeKey,
  digest,
  formatDigest,
  guessAlgorithmFromHash,
  hmac,
  normalizeHashForCompare,
  HASH_ALGORITHMS,
  HMAC_ALGORITHMS,
  type DigestFormat,
  type HmacAlgorithm,
  type KeyEncoding,
} from "@/lib/hash";
import { cn, formatBytes } from "@/lib/utils";

const WEAK: ReadonlySet<string> = new Set(["MD5", "SHA-1"]);

type DigestRow = { algorithm: string; bytes: Uint8Array };

function FormatControls({
  format,
  setFormat,
  uppercase,
  setUppercase,
}: {
  format: DigestFormat;
  setFormat: (format: DigestFormat) => void;
  uppercase: boolean;
  setUppercase: (value: boolean) => void;
}) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <Select value={format} onValueChange={(next) => setFormat(next as DigestFormat)}>
        <SelectTrigger size="sm" className="w-32" aria-label="Output format">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="hex">Hex</SelectItem>
          <SelectItem value="base64">Base64</SelectItem>
        </SelectContent>
      </Select>
      <label className={cn("flex items-center gap-2 text-sm text-muted-foreground", format !== "hex" && "opacity-50")}>
        <Checkbox
          checked={uppercase}
          disabled={format !== "hex"}
          onCheckedChange={(checked) => setUppercase(checked === true)}
        />
        Uppercase
      </label>
    </div>
  );
}

function DigestTable({
  rows,
  format,
  uppercase,
  highlight,
  emptyText,
}: {
  rows: DigestRow[];
  format: DigestFormat;
  uppercase: boolean;
  highlight?: string | null;
  emptyText: string;
}) {
  if (rows.length === 0) {
    return <p className="rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground">{emptyText}</p>;
  }
  return (
    <ul className="tool-surface flex flex-col divide-y rounded-lg border">
      {rows.map((row) => {
        const value = formatDigest(row.bytes, format, uppercase);
        const isMatch = highlight === row.algorithm;
        return (
          <li
            key={row.algorithm}
            className={cn("flex items-start gap-3 px-3 py-2 text-sm", isMatch && "bg-emerald-500/10")}
          >
            <div className="flex w-24 shrink-0 flex-col gap-1 pt-0.5">
              <span className="font-medium">{row.algorithm}</span>
              {WEAK.has(row.algorithm) ? (
                <Badge variant="outline" className="w-fit text-[10px] text-muted-foreground">
                  checksums only
                </Badge>
              ) : null}
            </div>
            <span className="min-w-0 flex-1 font-mono text-xs leading-6 break-all">{value}</span>
            {isMatch ? <CheckCircle2 className="mt-1 size-4 shrink-0 text-emerald-600" aria-label="Matches" /> : null}
            <CopyIconButton value={value} label={`${row.algorithm} hash`} />
          </li>
        );
      })}
    </ul>
  );
}

function findMatch(rows: DigestRow[], expected: string): string | null {
  const normalized = normalizeHashForCompare(expected);
  if (!normalized) return null;
  for (const row of rows) {
    if (normalized === bytesToPlainHex(row.bytes) || normalized === formatDigest(row.bytes, "base64")) return row.algorithm;
  }
  return null;
}

function CompareBox({
  expected,
  setExpected,
  match,
  hasRows,
}: {
  expected: string;
  setExpected: (value: string) => void;
  match: string | null;
  hasRows: boolean;
}) {
  const normalized = normalizeHashForCompare(expected);
  const guessed = normalized ? guessAlgorithmFromHash(normalized) : null;

  return (
    <div className="flex flex-col gap-2">
      <Input
        value={expected}
        onChange={(event) => setExpected(event.target.value)}
        placeholder="Paste an expected hash or checksum to verify it (hex or Base64)…"
        className="font-mono text-sm"
        aria-label="Expected hash"
      />
      {normalized && hasRows ? (
        match ? (
          <p className="flex items-center gap-2 text-sm text-emerald-700 dark:text-emerald-400">
            <CheckCircle2 className="size-4" /> Match: this is the {match} hash of your input.
          </p>
        ) : (
          <p className="flex items-center gap-2 text-sm text-destructive">
            <XCircle className="size-4 shrink-0" />
            No match.
            {guessed
              ? ` By its length it looks like a ${guessed} hash, so the input differs (check trailing spaces or line endings).`
              : ""}
          </p>
        )
      ) : null}
    </div>
  );
}

function HashPanel() {
  const [text, setText] = useState("");
  const [file, setFile] = useState<{ name: string; bytes: Uint8Array } | null>(null);
  const [format, setFormat] = useState<DigestFormat>("hex");
  const [uppercase, setUppercase] = useState(false);
  const [rows, setRows] = useState<DigestRow[]>([]);
  const [expected, setExpected] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const inputBytes = useMemo(() => (file ? file.bytes : text ? new TextEncoder().encode(text) : null), [file, text]);

  useEffect(() => {
    let cancelled = false;
    const bytes = inputBytes;
    const work = bytes
      ? Promise.all(HASH_ALGORITHMS.map(async (algorithm) => ({ algorithm, bytes: await digest(algorithm, bytes) })))
      : Promise.resolve([] as DigestRow[]);
    work.then((next) => {
      if (!cancelled) setRows(next);
    });
    return () => {
      cancelled = true;
    };
  }, [inputBytes]);

  async function handleFile(event: ChangeEvent<HTMLInputElement>) {
    const picked = event.target.files?.[0];
    event.target.value = "";
    if (!picked) return;
    setFile({ name: picked.name, bytes: new Uint8Array(await picked.arrayBuffer()) });
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="tool-surface flex flex-col gap-2 rounded-lg border p-3">
        {file ? (
          <div className="flex items-center justify-between gap-2 rounded-md bg-muted/40 px-3 py-6">
            <div className="flex min-w-0 items-center gap-2 text-sm">
              <FileText className="size-4 shrink-0" />
              <span className="truncate font-medium">{file.name}</span>
              <span className="text-muted-foreground">{formatBytes(file.bytes.length)}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => setFile(null)}>
              <X />
              Remove file
            </Button>
          </div>
        ) : (
          <Textarea
            value={text}
            onChange={(event) => setText(event.target.value)}
            placeholder="Type or paste text to hash… (hashed as UTF-8, exactly as typed — including spaces and line breaks)"
            className="min-h-32 font-mono text-sm"
            aria-label="Text to hash"
          />
        )}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <FormatControls format={format} setFormat={setFormat} uppercase={uppercase} setUppercase={setUppercase} />
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">{inputBytes ? formatBytes(inputBytes.length) : ""}</span>
            <input ref={fileInputRef} type="file" className="hidden" onChange={handleFile} />
            <Button variant="outline" size="sm" onClick={() => fileInputRef.current?.click()}>
              <Upload />
              Hash a file
            </Button>
          </div>
        </div>
      </div>

      <DigestTable
        rows={rows}
        format={format}
        uppercase={uppercase}
        highlight={findMatch(rows, expected)}
        emptyText="MD5, SHA-1, SHA-256, SHA-384 and SHA-512 hashes will appear here as you type."
      />
      <CompareBox expected={expected} setExpected={setExpected} match={findMatch(rows, expected)} hasRows={rows.length > 0} />
    </div>
  );
}

function randomKeyHex(bytes = 32): string {
  return bytesToPlainHex(crypto.getRandomValues(new Uint8Array(bytes)));
}

function HmacPanel() {
  const [key, setKey] = useState("");
  const [keyEncoding, setKeyEncoding] = useState<KeyEncoding>("text");
  const [message, setMessage] = useState("");
  const [format, setFormat] = useState<DigestFormat>("hex");
  const [uppercase, setUppercase] = useState(false);
  const [rows, setRows] = useState<DigestRow[]>([]);
  const [keyError, setKeyError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    let keyBytes: Uint8Array | null = null;
    let error: string | null = null;
    if (message) {
      try {
        keyBytes = decodeKey(key, keyEncoding);
      } catch (cause) {
        error = cause instanceof Error ? cause.message : "Invalid key";
      }
    }
    const messageBytes = new TextEncoder().encode(message);
    const work =
      keyBytes && message
        ? Promise.all(
            HMAC_ALGORITHMS.map(async (algorithm: HmacAlgorithm) => ({
              algorithm,
              bytes: await hmac(algorithm, keyBytes!, messageBytes),
            }))
          )
        : Promise.resolve([] as DigestRow[]);
    work.then((next) => {
      if (cancelled) return;
      setRows(next);
      setKeyError(error);
    });
    return () => {
      cancelled = true;
    };
  }, [key, keyEncoding, message]);

  return (
    <div className="flex flex-col gap-4">
      <div className="tool-surface flex flex-col gap-3 rounded-lg border p-3">
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-muted-foreground uppercase" htmlFor="hmac-key">
            Secret key
          </label>
          <div className="flex flex-wrap items-center gap-2">
            <Input
              id="hmac-key"
              value={key}
              onChange={(event) => setKey(event.target.value)}
              placeholder="Your HMAC secret"
              className="min-w-0 flex-1 font-mono text-sm"
              autoComplete="off"
              spellCheck={false}
            />
            <Select value={keyEncoding} onValueChange={(next) => setKeyEncoding(next as KeyEncoding)}>
              <SelectTrigger size="sm" className="w-32" aria-label="Key encoding">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="text">Text (UTF-8)</SelectItem>
                <SelectItem value="hex">Hex</SelectItem>
                <SelectItem value="base64">Base64</SelectItem>
              </SelectContent>
            </Select>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setKey(randomKeyHex());
                setKeyEncoding("hex");
              }}
            >
              <KeyRound />
              Random key
            </Button>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <label className="text-xs font-medium text-muted-foreground uppercase" htmlFor="hmac-message">
            Message
          </label>
          <Textarea
            id="hmac-message"
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            placeholder="The message or request body to sign, e.g. a webhook payload"
            className="min-h-28 font-mono text-sm"
          />
        </div>
        <FormatControls format={format} setFormat={setFormat} uppercase={uppercase} setUppercase={setUppercase} />
      </div>

      {keyError ? (
        <Alert variant="destructive">
          <AlertTriangle />
          <AlertDescription>Can&apos;t read the key as {keyEncoding}: {keyError}</AlertDescription>
        </Alert>
      ) : null}

      <DigestTable
        rows={rows}
        format={format}
        uppercase={uppercase}
        emptyText="Enter a key and a message to see HMAC-SHA256, SHA-384, SHA-512 and SHA-1 signatures."
      />
      <p className="text-xs text-muted-foreground">
        A JWT signed with HS256 is an HMAC-SHA256 of <code>header.payload</code>, encoded as Base64url. Check one in
        the <Link href="/jwt" className="underline underline-offset-2">JWT decoder</Link>, or create a strong key with
        the <Link href="/jwt-generator" className="underline underline-offset-2">secret generator</Link>.
      </p>
    </div>
  );
}

export function HashTool() {
  return (
    <Tabs defaultValue="hash">
      <TabsList>
        <TabsTrigger value="hash">Hash</TabsTrigger>
        <TabsTrigger value="hmac">HMAC</TabsTrigger>
      </TabsList>
      <TabsContent value="hash">
        <HashPanel />
      </TabsContent>
      <TabsContent value="hmac">
        <HmacPanel />
      </TabsContent>
    </Tabs>
  );
}
