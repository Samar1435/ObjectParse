"use client";

import { useEffect, useState } from "react";

interface TcData {
  eventStatus?: "tcloaded" | "cmpuishown" | "useractioncomplete";
  gdprApplies?: boolean;
  listenerId?: number;
}

type TcfApi = (
  command: string,
  version: number,
  callback: (data: TcData, success: boolean) => void,
  parameter?: unknown
) => void;

declare global {
  interface Window {
    __tcfapi?: TcfApi;
  }
}

/** How long to wait for Google's consent platform (Funding Choices) to register `__tcfapi`. */
const CMP_DETECT_TIMEOUT_MS = 3000;
const CMP_DETECT_INTERVAL_MS = 250;

/**
 * True once Google's certified consent message (shown to EEA/UK/CH visitors via AdSense
 * "Privacy & messaging") is out of the way — either it isn't on the page, GDPR doesn't apply,
 * or the visitor has already made their choice. Used to keep our own history-cookie banner
 * from stacking on top of Google's message: one prompt on screen at a time.
 */
export function useGoogleCmpSettled(): boolean {
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let listenerId: number | undefined;
    let pollTimer: ReturnType<typeof setInterval> | undefined;
    const startedAt = Date.now();

    const attach = (tcfapi: TcfApi) => {
      tcfapi("addEventListener", 2, (data, success) => {
        if (cancelled) return;
        if (data?.listenerId !== undefined) listenerId = data.listenerId;
        if (!success || data.gdprApplies === false) {
          setSettled(true);
          return;
        }
        // "cmpuishown" means Google's message is on screen and waiting for the visitor.
        setSettled(data.eventStatus === "tcloaded" || data.eventStatus === "useractioncomplete");
      });
    };

    const check = () => {
      if (typeof window.__tcfapi === "function") {
        if (pollTimer) clearInterval(pollTimer);
        attach(window.__tcfapi);
        return true;
      }
      if (Date.now() - startedAt >= CMP_DETECT_TIMEOUT_MS) {
        if (pollTimer) clearInterval(pollTimer);
        setSettled(true);
        return true;
      }
      return false;
    };

    if (!check()) pollTimer = setInterval(check, CMP_DETECT_INTERVAL_MS);

    return () => {
      cancelled = true;
      if (pollTimer) clearInterval(pollTimer);
      if (listenerId !== undefined && typeof window.__tcfapi === "function") {
        window.__tcfapi("removeEventListener", 2, () => {}, listenerId);
      }
    };
  }, []);

  return settled;
}
