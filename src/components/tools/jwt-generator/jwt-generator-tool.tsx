"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { AlertTriangle, Check, Copy, ExternalLink, KeyRound, RefreshCw, ShieldAlert } from "lucide-react";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { AlgorithmSelect } from "@/components/tools/jwt/algorithm-select";
import { CopyIconButton } from "@/components/tools/jwt/copy-icon-button";
import { useClipboard } from "@/hooks/use-clipboard";
import { isHmacAlgorithm, signToken, splitJwt, type JwtAlgorithm } from "@/lib/jwt";
import {
  buildPayload,
  checkHmacSecret,
  generatePemKeyPair,
  generateSecret,
  type ClaimsForm,
  type SecretFormat,
} from "@/lib/jwt-generator";
import { useHistoryStore } from "@/store/history-store";
import { cn } from "@/lib/utils";

const EXPIRY_OPTIONS: { value: string; label: string; seconds: number | null }[] = [
  { value: "900", label: "15 minutes", seconds: 900 },
  { value: "3600", label: "1 hour", seconds: 3600 },
  { value: "86400", label: "1 day", seconds: 86400 },
  { value: "604800", label: "7 days", seconds: 604800 },
  { value: "2592000", label: "30 days", seconds: 2592000 },
  { value: "-3600", label: "Already expired (1 hour ago) — for testing", seconds: -3600 },
  { value: "none", label: "Never (no exp claim)", seconds: null },
];

const NBF_OPTIONS: { value: string; label: string; seconds: number | null }[] = [
  { value: "none", label: "No nbf claim", seconds: null },
  { value: "0", label: "Valid from now", seconds: 0 },
  { value: "300", label: "Valid in 5 minutes — for testing", seconds: 300 },
];

const HMAC_BITS: Record<string, number> = { HS256: 256, HS384: 384, HS512: 512 };

function Field({ label, htmlFor, hint, children }: { label: string; htmlFor?: string; hint?: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-1">
      <label htmlFor={htmlFor} className="text-xs font-medium text-muted-foreground">
        {label}
      </label>
      {children}
      {hint ? <span className="text-[11px] text-muted-foreground">{hint}</span> : null}
    </div>
  );
}

function ColoredToken({ token }: { token: string }) {
  const parts = splitJwt(token);
  return (
    <div className="max-h-40 overflow-y-auto rounded-lg border bg-muted/30 p-3 font-mono text-xs break-all" data-testid="generated-token">
      <span className="text-red-500">{parts.headerSegment}</span>
      <span className="text-muted-foreground">.</span>
      <span className="text-violet-500">{parts.payloadSegment}</span>
      <span className="text-muted-foreground">.</span>
      <span className="text-sky-500">{parts.signatureSegment}</span>
    </div>
  );
}

function GeneratorPanel() {
  const router = useRouter();
  const [alg, setAlg] = useState<JwtAlgorithm>("HS256");
  const [form, setForm] = useState<ClaimsForm>({
    iss: "https://auth.example.com",
    sub: "user_123",
    aud: "api.example.com",
    expiresInSeconds: 3600,
    includeIat: true,
    notBeforeSeconds: null,
    includeJti: true,
    customJson: '{\n  "role": "admin"\n}',
  });
  const [kid, setKid] = useState("");
  const [secret, setSecret] = useState("");
  const [privateKey, setPrivateKey] = useState("");
  const [publicKey, setPublicKey] = useState("");
  const [generatingKeys, setGeneratingKeys] = useState(false);
  const [jti, setJti] = useState<string | undefined>(undefined);
  const [result, setResult] = useState<{ token?: string; error?: string; payload?: Record<string, unknown> }>({});
  const { copied, copy } = useClipboard();

  const isHmac = isHmacAlgorithm(alg);
  const keyMaterial = isHmac ? secret : privateKey;
  const secretWarning = isHmac ? checkHmacSecret(secret, alg) : null;

  // A random secret and jti are created after mount, so server and client HTML match.
  useEffect(() => {
    queueMicrotask(() => {
      setSecret(generateSecret(256, "base64url"));
      setJti(crypto.randomUUID());
    });
  }, []);

  useEffect(() => {
    let cancelled = false;
    let payload: Record<string, unknown>;
    try {
      payload = buildPayload(form, undefined, jti);
    } catch (error) {
      const message = error instanceof Error ? error.message : "Custom claims aren't valid JSON.";
      queueMicrotask(() => !cancelled && setResult({ error: message }));
      return () => {
        cancelled = true;
      };
    }
    if (!keyMaterial) {
      queueMicrotask(() => !cancelled && setResult({ payload }));
      return () => {
        cancelled = true;
      };
    }
    const header: Record<string, unknown> = { alg, typ: "JWT" };
    if (kid.trim()) header.kid = kid.trim();
    signToken(JSON.stringify(header), JSON.stringify(payload), alg, keyMaterial).then((signed) => {
      if (!cancelled) setResult({ ...signed, payload });
    });
    return () => {
      cancelled = true;
    };
  }, [form, alg, kid, keyMaterial, jti]);

  async function handleAlgChange(next: JwtAlgorithm) {
    setAlg(next);
    if (isHmacAlgorithm(next)) return;
    // Keys are algorithm-specific (RSA vs EC curve), so a fresh pair is made for the new algorithm.
    setPrivateKey("");
    setPublicKey("");
    await handleGenerateKeys(next);
  }

  async function handleGenerateKeys(forAlg: JwtAlgorithm = alg) {
    setGeneratingKeys(true);
    try {
      const pair = await generatePemKeyPair(forAlg);
      setPrivateKey(pair.privateKey);
      setPublicKey(pair.publicKey);
    } finally {
      setGeneratingKeys(false);
    }
  }

  function update<K extends keyof ClaimsForm>(key: K, value: ClaimsForm[K]) {
    setForm((previous) => ({ ...previous, [key]: value }));
  }

  function openInDecoder() {
    if (!result.token) return;
    useHistoryStore.getState().restore({ tool: "jwt", mode: "decode", token: result.token }, "handoff");
    router.push("/jwt");
  }

  const expiryValue = form.expiresInSeconds === null ? "none" : String(form.expiresInSeconds);
  const nbfValue = form.notBeforeSeconds === null ? "none" : String(form.notBeforeSeconds);
  const expiresAt = useMemo(() => {
    const exp = result.payload?.exp;
    return typeof exp === "number" ? new Date(exp * 1000) : null;
  }, [result.payload]);

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="tool-surface flex flex-col gap-4 rounded-lg border p-4">
        <div className="flex flex-wrap items-end gap-3">
          <Field label="Algorithm">
            <AlgorithmSelect value={alg} onChange={(next) => void handleAlgChange(next)} />
          </Field>
          <Field label="Key ID (kid, optional)" htmlFor="gen-kid">
            <Input id="gen-kid" value={kid} onChange={(event) => setKid(event.target.value)} className="h-8 w-44 font-mono text-sm" placeholder="key-2027-01" />
          </Field>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Field label="Issuer (iss)" htmlFor="gen-iss">
            <Input id="gen-iss" value={form.iss} onChange={(event) => update("iss", event.target.value)} className="font-mono text-sm" />
          </Field>
          <Field label="Subject (sub)" htmlFor="gen-sub">
            <Input id="gen-sub" value={form.sub} onChange={(event) => update("sub", event.target.value)} className="font-mono text-sm" />
          </Field>
          <Field label="Audience (aud)" htmlFor="gen-aud" hint="Comma-separate several audiences.">
            <Input id="gen-aud" value={form.aud} onChange={(event) => update("aud", event.target.value)} className="font-mono text-sm" />
          </Field>
          <Field label="Expires (exp)">
            <Select
              value={expiryValue}
              onValueChange={(next) => update("expiresInSeconds", EXPIRY_OPTIONS.find((option) => option.value === next)?.seconds ?? null)}
            >
              <SelectTrigger size="sm" className="w-full" aria-label="Expiry">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {EXPIRY_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <Field label="Not before (nbf)">
            <Select
              value={nbfValue}
              onValueChange={(next) => update("notBeforeSeconds", NBF_OPTIONS.find((option) => option.value === next)?.seconds ?? null)}
            >
              <SelectTrigger size="sm" className="w-full" aria-label="Not before">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {NBF_OPTIONS.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </Field>
          <div className="flex flex-col justify-end gap-2 pb-1">
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Checkbox checked={form.includeIat} onCheckedChange={(checked) => update("includeIat", checked === true)} />
              Issued at (iat) = now
            </label>
            <label className="flex items-center gap-2 text-sm text-muted-foreground">
              <Checkbox checked={form.includeJti} onCheckedChange={(checked) => update("includeJti", checked === true)} />
              Unique ID (jti)
              <button
                type="button"
                aria-label="New jti"
                className="text-muted-foreground hover:text-foreground"
                onClick={() => setJti(crypto.randomUUID())}
              >
                <RefreshCw className="size-3.5" />
              </button>
            </label>
          </div>
        </div>

        <Field label="Custom claims (JSON object)" htmlFor="gen-custom">
          <Textarea
            id="gen-custom"
            value={form.customJson}
            onChange={(event) => update("customJson", event.target.value)}
            className="min-h-24 font-mono text-sm"
            spellCheck={false}
          />
        </Field>

        {isHmac ? (
          <Field label={`Secret (${alg})`} htmlFor="gen-secret">
            <div className="flex gap-2">
              <Input
                id="gen-secret"
                value={secret}
                onChange={(event) => setSecret(event.target.value)}
                className="min-w-0 flex-1 font-mono text-sm"
                autoComplete="off"
                spellCheck={false}
              />
              <Button variant="outline" size="sm" className="h-9" onClick={() => setSecret(generateSecret(HMAC_BITS[alg] ?? 256, "base64url"))}>
                <KeyRound />
                New secret
              </Button>
            </div>
          </Field>
        ) : (
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-muted-foreground">Private key (PKCS#8 PEM) — signs the token</span>
              <Button variant="outline" size="sm" disabled={generatingKeys} onClick={() => void handleGenerateKeys()}>
                <KeyRound />
                {generatingKeys ? "Generating…" : "New key pair"}
              </Button>
            </div>
            <Textarea
              value={privateKey}
              onChange={(event) => {
                setPrivateKey(event.target.value);
                setPublicKey("");
              }}
              placeholder="-----BEGIN PRIVATE KEY-----"
              className="min-h-24 font-mono text-xs"
              aria-label="Private key"
            />
            {publicKey ? (
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-muted-foreground">Public key (SPKI PEM) — share this to verify</span>
                  <CopyIconButton value={publicKey} label="public key" />
                </div>
                <Textarea readOnly value={publicKey} className="min-h-20 font-mono text-xs" aria-label="Public key" />
              </div>
            ) : null}
          </div>
        )}

        {secretWarning ? (
          <Alert variant={secretWarning.level === "danger" ? "destructive" : "default"}>
            <ShieldAlert />
            <AlertTitle>{secretWarning.level === "danger" ? "Unsafe secret" : "Secret too short"}</AlertTitle>
            <AlertDescription>{secretWarning.message}</AlertDescription>
          </Alert>
        ) : null}
      </div>

      <div className="flex flex-col gap-3">
        <div className="tool-surface flex flex-col gap-3 rounded-lg border p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="text-sm font-medium">Your token</span>
            {expiresAt ? (
              <span className={cn("text-xs", expiresAt.getTime() < Date.now() ? "text-destructive" : "text-muted-foreground")}>
                {expiresAt.getTime() < Date.now() ? "Expired " : "Expires "}
                {expiresAt.toLocaleString()}
              </span>
            ) : null}
          </div>
          {result.error ? (
            <Alert variant="destructive">
              <AlertTriangle />
              <AlertTitle>Can&apos;t create the token</AlertTitle>
              <AlertDescription>{result.error}</AlertDescription>
            </Alert>
          ) : result.token ? (
            <ColoredToken token={result.token} />
          ) : (
            <p className="rounded-lg border border-dashed p-4 text-center text-xs text-muted-foreground">
              {isHmac ? "Enter a secret to sign the token." : "Generate or paste a private key to sign the token."}
            </p>
          )}
          <div className="flex flex-wrap gap-2">
            <Button size="sm" disabled={!result.token} onClick={() => result.token && copy(result.token)}>
              {copied ? <Check /> : <Copy />}
              {copied ? "Copied" : "Copy token"}
            </Button>
            <Button variant="outline" size="sm" disabled={!result.token} onClick={openInDecoder}>
              <ExternalLink />
              Open in JWT decoder
            </Button>
          </div>
        </div>
        {result.payload ? (
          <div className="tool-surface flex flex-col gap-2 rounded-lg border p-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-violet-500 uppercase">Payload</span>
              <CopyIconButton value={JSON.stringify(result.payload, null, 2)} label="payload JSON" />
            </div>
            <pre className="overflow-x-auto font-mono text-xs">{JSON.stringify(result.payload, null, 2)}</pre>
          </div>
        ) : null}
        <p className="text-xs text-muted-foreground">
          Tokens are signed in your browser. Secrets and private keys are never uploaded, saved to history or put in
          share links.
        </p>
      </div>
    </div>
  );
}

function SecretPanel() {
  const [bits, setBits] = useState("256");
  const [format, setFormat] = useState<SecretFormat>("base64url");
  const [secret, setSecret] = useState("");
  const envLine = secret ? `JWT_SECRET=${secret}` : "";

  useEffect(() => {
    queueMicrotask(() => setSecret(generateSecret(256, "base64url")));
  }, []);

  function regenerate(nextBits = bits, nextFormat = format) {
    setSecret(generateSecret(Number(nextBits), nextFormat));
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="tool-surface flex flex-wrap items-end gap-3 rounded-lg border p-3">
        <Field label="Length">
          <Select
            value={bits}
            onValueChange={(next) => {
              setBits(next);
              regenerate(next);
            }}
          >
            <SelectTrigger size="sm" className="w-56" aria-label="Secret length">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="256">256 bits (32 bytes) — HS256</SelectItem>
              <SelectItem value="384">384 bits (48 bytes) — HS384</SelectItem>
              <SelectItem value="512">512 bits (64 bytes) — HS512</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Field label="Format">
          <Select
            value={format}
            onValueChange={(next) => {
              setFormat(next as SecretFormat);
              regenerate(bits, next as SecretFormat);
            }}
          >
            <SelectTrigger size="sm" className="w-36" aria-label="Secret format">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="base64url">Base64url</SelectItem>
              <SelectItem value="base64">Base64</SelectItem>
              <SelectItem value="hex">Hex</SelectItem>
            </SelectContent>
          </Select>
        </Field>
        <Button size="sm" onClick={() => regenerate()}>
          <RefreshCw />
          Generate
        </Button>
      </div>
      <div className="tool-surface flex flex-col gap-3 rounded-lg border p-3">
        <div className="flex items-center gap-2 rounded-md bg-muted/40 px-3 py-4">
          <span className="min-w-0 flex-1 font-mono text-sm break-all" data-testid="generated-secret">
            {secret}
          </span>
          <CopyIconButton value={secret} label="secret" />
        </div>
        <div className="flex items-center gap-2 rounded-md border px-3 py-2">
          <span className="min-w-0 flex-1 font-mono text-xs break-all text-muted-foreground">{envLine}</span>
          <CopyIconButton value={envLine} label=".env line" />
        </div>
        <p className="text-xs text-muted-foreground">
          Made with your browser&apos;s cryptographically secure random generator (crypto.getRandomValues). Keep it in an
          environment variable or a secrets manager — never in source code, a prompt to an AI assistant, or a
          front-end bundle.
        </p>
      </div>
    </div>
  );
}

export function JwtGeneratorTool() {
  return (
    <Tabs defaultValue="token">
      <TabsList>
        <TabsTrigger value="token">JWT generator</TabsTrigger>
        <TabsTrigger value="secret">Secret generator</TabsTrigger>
      </TabsList>
      <TabsContent value="token">
        <GeneratorPanel />
      </TabsContent>
      <TabsContent value="secret">
        <SecretPanel />
      </TabsContent>
    </Tabs>
  );
}
