"use client";

import { useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { HistoryPayload } from "@/lib/history";
import { buildShareUrl, encodeSharePayload, findSensitiveContent, MAX_SHARE_FRAGMENT_LENGTH } from "@/lib/share";

/**
 * Copies a link that reopens the tool with the same input. Warns first when the input looks
 * like it holds a token, key or password, because anyone with the link can read it.
 */
export function ShareButton({
  getPayload,
  sensitiveText,
  disabled,
}: {
  getPayload: () => HistoryPayload | null;
  /** Text to scan for secrets before sharing (usually the main input). */
  sensitiveText?: string;
  disabled?: boolean;
}) {
  const [warning, setWarning] = useState<string | null>(null);

  async function share() {
    setWarning(null);
    const payload = getPayload();
    if (!payload) return;
    const encoded = await encodeSharePayload(payload);
    if (encoded.length > MAX_SHARE_FRAGMENT_LENGTH) {
      toast.error("Too large to share as a link", {
        description: "Links this long get cut off by chat apps and browsers. Share a smaller sample instead.",
      });
      return;
    }
    const url = buildShareUrl(encoded, window.location);
    try {
      await navigator.clipboard.writeText(url);
      toast.success("Share link copied", {
        description: "The data is inside the link itself (after the #) and is never sent to our server.",
      });
    } catch {
      window.prompt("Copy this link:", url);
    }
  }

  function handleClick() {
    const found = sensitiveText ? findSensitiveContent(sensitiveText) : null;
    if (found) setWarning(found);
    else void share();
  }

  return (
    <>
      <Button variant="outline" size="sm" disabled={disabled} onClick={handleClick}>
        <Share2 />
        Share
      </Button>
      <Dialog open={warning !== null} onOpenChange={(open) => !open && setWarning(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <AlertTriangle className="size-5 text-amber-500" />
              This looks like it contains {warning}
            </DialogTitle>
            <DialogDescription>
              The content goes inside the link. Anyone you send it to — and any chat app, email or log it passes
              through — can read it. Remove secrets first, or share anyway if it&apos;s test data.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setWarning(null)}>
              Cancel
            </Button>
            <Button onClick={() => void share()}>Share anyway</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
