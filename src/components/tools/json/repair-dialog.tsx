"use client";

import { Wrench } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import type { RepairResult } from "@/lib/json";
import { cn } from "@/lib/utils";

export function RepairDialog({
  open,
  onOpenChange,
  repairResult,
  onAccept,
  onPickBlock,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  repairResult: RepairResult | null;
  onAccept: () => void;
  /** Called when the input held several JSON blocks and the user picks another one. */
  onPickBlock?: (index: number) => void;
}) {
  const fromAi = repairResult?.fromAiOutput === true;
  const title = repairResult?.success
    ? fromAi
      ? "Here's the JSON we found in this AI output"
      : "Here's what we'll fix"
    : "Couldn't auto-repair this JSON";

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>
            {repairResult?.success
              ? "Review the changes below, then accept to replace the editor contents."
              : repairResult?.error ?? "This input has an error we couldn't automatically resolve."}
          </DialogDescription>
        </DialogHeader>

        {repairResult?.blocks && repairResult.blocks.length > 1 ? (
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-medium text-muted-foreground uppercase">Pick a JSON block</span>
            <div className="flex max-h-40 flex-col gap-1 overflow-y-auto" role="radiogroup" aria-label="JSON blocks found">
              {repairResult.blocks.map((preview, index) => {
                const selected = index === repairResult.blockIndex;
                return (
                  <button
                    key={index}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onPickBlock?.(index)}
                    className={cn(
                      "flex items-baseline gap-2 rounded-md border px-2.5 py-1.5 text-left text-sm transition-colors",
                      selected ? "border-primary bg-primary/5" : "hover:bg-muted"
                    )}
                  >
                    <span className="shrink-0 font-medium">Block {index + 1}</span>
                    <span className="truncate font-mono text-xs text-muted-foreground">{preview}</span>
                  </button>
                );
              })}
            </div>
          </div>
        ) : null}

        {repairResult && repairResult.changes.length > 0 ? (
          <ul className="flex max-h-64 flex-col gap-1.5 overflow-y-auto text-sm">
            {repairResult.changes.map((change, index) => (
              <li key={index} className="rounded-md bg-muted/50 px-2.5 py-1.5">
                {change.description}
              </li>
            ))}
          </ul>
        ) : null}

        <DialogFooter>
          {repairResult?.success ? (
            <Button onClick={onAccept}>
              <Wrench />
              Accept fix
            </Button>
          ) : null}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
