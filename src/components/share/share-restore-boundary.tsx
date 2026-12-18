"use client";

import { Fragment, useEffect, useState, type ReactNode } from "react";
import { toast } from "sonner";
import type { ToolSlug } from "@/lib/history";
import { decodeSharePayload, readShareFragment } from "@/lib/share";
import { useHistoryStore } from "@/store/history-store";

/**
 * Opens a shared link: decodes `#s=…`, hands the state to the tool through the same restore
 * path as a history click, then remounts the tool so its mount-time restore picks it up.
 * The fragment is removed afterwards so later edits don't sit under a stale link.
 */
export function ShareRestoreBoundary({ tool, children }: { tool: ToolSlug; children: ReactNode }) {
  const [generation, setGeneration] = useState(0);

  useEffect(() => {
    let cancelled = false;

    function openFromHash() {
      const encoded = readShareFragment(window.location.hash);
      if (!encoded) return;
      decodeSharePayload(encoded).then((payload) => {
        if (cancelled) return;
        window.history.replaceState(null, "", window.location.pathname + window.location.search);
        if (!payload || payload.tool !== tool) {
          toast.error("This shared link is damaged or belongs to another tool.");
          return;
        }
        useHistoryStore.getState().restore(payload, "link");
        setGeneration((value) => value + 1);
      });
    }

    openFromHash();
    // A link pasted while already on this page only changes the fragment, which doesn't remount anything.
    window.addEventListener("hashchange", openFromHash);
    return () => {
      cancelled = true;
      window.removeEventListener("hashchange", openFromHash);
    };
  }, [tool]);

  return <Fragment key={generation}>{children}</Fragment>;
}
