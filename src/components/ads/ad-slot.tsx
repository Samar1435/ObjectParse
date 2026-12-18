"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { ADSENSE_CLIENT_ID } from "@/lib/ads-config";

type AdVariant = "leaderboard" | "rectangle" | "sidebar" | "in-content";

const VARIANT_CLASSES: Record<AdVariant, string> = {
  leaderboard: "w-full min-h-24",
  rectangle: "h-[250px] w-[300px]",
  sidebar: "h-[600px] w-[300px]",
  "in-content": "min-h-[250px] w-full",
};

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/**
 * Renders a real AdSense unit once NEXT_PUBLIC_ADSENSE_CLIENT_ID and a slot id
 * are configured. Until then it renders nothing — no empty placeholder boxes,
 * which look unfinished to visitors and to AdSense reviewers.
 */
export function AdSlot({ variant, slot, className }: { variant: AdVariant; slot: string; className?: string }) {
  const pushedRef = useRef(false);
  const canRenderAd = Boolean(ADSENSE_CLIENT_ID && slot);

  useEffect(() => {
    if (!canRenderAd || pushedRef.current) return;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
      pushedRef.current = true;
    } catch {
      // AdSense script blocked or not yet loaded — the reserved space just stays empty.
    }
  }, [canRenderAd]);

  if (!canRenderAd) return null;

  return (
    <ins
      className={cn("adsbygoogle block", VARIANT_CLASSES[variant], className)}
      data-ad-client={ADSENSE_CLIENT_ID}
      data-ad-slot={slot}
      data-full-width-responsive="true"
    />
  );
}
