"use client";

import { Bookmark, BookmarkCheck } from "lucide-react";
import { useSaved } from "@/lib/store/hooks";
import { cx } from "@/components/ui";

export function BookmarkButton({ itemKey, label, withText, className }: { itemKey: string; label: string; withText?: boolean; className?: string }) {
  const { isSaved, toggle, hydrated } = useSaved();
  const saved = hydrated && isSaved(itemKey);
  const Icon = saved ? BookmarkCheck : Bookmark;
  return (
    <button
      type="button"
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        toggle(itemKey);
      }}
      aria-pressed={saved}
      aria-label={saved ? `Remove “${label}” from saved` : `Save “${label}”`}
      className={cx(
        "inline-flex items-center gap-1.5 rounded-full transition-colors",
        withText ? "h-10 border border-line-strong px-4 text-sm font-semibold hover:border-ink" : "size-9 justify-center hover:bg-ink/[0.07]",
        saved && "text-accent-ink",
        className,
      )}
    >
      <Icon className="size-[18px]" aria-hidden fill={saved ? "currentColor" : "none"} />
      {withText && (saved ? "Saved" : "Save")}
    </button>
  );
}
