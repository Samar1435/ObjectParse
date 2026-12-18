export type UrlEncodeMode = "component" | "uri";

/**
 * `component` = encodeURIComponent: escapes everything except A–Z a–z 0–9 - _ . ! ~ * ' ( ) —
 * right for a single query value or path segment.
 * `uri` = encodeURI: also leaves reserved characters like : / ? # & = intact — right for a whole URL.
 */
export function encodeUrl(input: string, mode: UrlEncodeMode, spaceAsPlus: boolean): string {
  const encoded = mode === "component" ? encodeURIComponent(input) : encodeURI(input);
  return spaceAsPlus ? encoded.replace(/%20/g, "+") : encoded;
}

export type UrlDecodeResult = { ok: true; value: string } | { ok: false; error: string };

export function decodeUrl(input: string, plusAsSpace: boolean): UrlDecodeResult {
  const source = plusAsSpace ? input.replace(/\+/g, " ") : input;
  try {
    return { ok: true, value: decodeURIComponent(source) };
  } catch {
    const bad = /%(?![0-9a-f]{2})|%[0-9a-f]{2}/i.exec(source);
    return {
      ok: false,
      error: bad
        ? `Malformed percent-encoding near "${source.slice(bad.index, bad.index + 6)}" — every % must be followed by two hex digits forming valid UTF-8.`
        : "Malformed percent-encoding — every % must be followed by two hex digits forming valid UTF-8.",
    };
  }
}

export interface ParsedQueryParam {
  key: string;
  value: string;
  rawKey: string;
  rawValue: string;
}

export interface ParsedUrl {
  url: URL | null;
  params: ParsedQueryParam[];
}

function safeDecode(value: string): string {
  try {
    return decodeURIComponent(value.replace(/\+/g, " "));
  } catch {
    return value;
  }
}

/** Accepts a full URL, a "?a=1&b=2" query string, or a bare "a=1&b=2". */
export function parseQueryString(input: string): ParsedUrl {
  const trimmed = input.trim();
  let url: URL | null = null;
  let query = trimmed;
  try {
    if (/^[a-z][a-z\d+.-]*:\/\//i.test(trimmed)) {
      url = new URL(trimmed);
      query = url.search;
    }
  } catch {
    url = null;
  }
  if (!url) {
    const questionIndex = query.indexOf("?");
    if (questionIndex !== -1) query = query.slice(questionIndex + 1);
  }
  query = query.replace(/^\?/, "").replace(/#.*$/, "");

  const params = query
    .split("&")
    .filter(Boolean)
    .map((pair) => {
      const eq = pair.indexOf("=");
      const rawKey = eq === -1 ? pair : pair.slice(0, eq);
      const rawValue = eq === -1 ? "" : pair.slice(eq + 1);
      return { key: safeDecode(rawKey), value: safeDecode(rawValue), rawKey, rawValue };
    });

  return { url, params };
}
