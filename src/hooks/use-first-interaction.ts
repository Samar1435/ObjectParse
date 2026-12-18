"use client";

import { useEffect, useState } from "react";

const INTERACTION_EVENTS = ["pointerdown", "keydown", "scroll", "touchstart"] as const;

/**
 * True once the visitor has clicked, tapped, typed or scrolled. Used to hold back the
 * history-cookie banner: shown before any interaction, it was the page's Largest Contentful
 * Paint on mobile (painting seconds after the real content), which hurt Core Web Vitals.
 * Browsers stop recording LCP at the first input, so anything shown after it doesn't count.
 */
export function useFirstInteraction(): boolean {
  const [interacted, setInteracted] = useState(false);

  useEffect(() => {
    const onInteract = () => {
      setInteracted(true);
      for (const event of INTERACTION_EVENTS) window.removeEventListener(event, onInteract);
    };
    for (const event of INTERACTION_EVENTS) window.addEventListener(event, onInteract, { passive: true });
    return () => {
      for (const event of INTERACTION_EVENTS) window.removeEventListener(event, onInteract);
    };
  }, []);

  return interacted;
}
