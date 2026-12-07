import Link from "next/link";
import { Clock, GitBranch } from "lucide-react";
import type { Scenario } from "@/lib/types";
import { Cover } from "@/components/art/Cover";
import { StatusBadge, cx } from "@/components/ui";
import { decisionCount, endingCount } from "@/lib/engine";
import { BookmarkButton } from "@/components/BookmarkButton";

export function ScenarioCard({ s, size = "md", className }: { s: Scenario; size?: "md" | "lg"; className?: string }) {
  const decisions = decisionCount(s);
  const endings = endingCount(s);
  return (
    <article className={cx("brackets group relative flex flex-col rounded-[18px] border border-line bg-elev transition-[border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-line-strong", className)}>
      <div className={cx("relative overflow-hidden rounded-t-[17px]", size === "lg" ? "aspect-[16/9]" : "aspect-[2/1]")}>
        <Cover motif={s.cover} seed={s.id} className="size-full transition-transform duration-700 group-hover:scale-[1.03]" />
        <div className="absolute left-4 top-4">
          <StatusBadge status={s.status} className="shadow-soft" />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="font-mono text-xs text-ink-3">{s.category.replace(/-/g, " ")} / {s.difficulty}</p>
        <h3 className={cx("mt-1.5 font-display font-medium tracking-[-0.02em] text-balance", size === "lg" ? "text-3xl" : "text-xl")}>
          <Link href={`/scenarios/${s.id}`} className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-none">
            {s.title}
          </Link>
        </h3>
        <p className="mt-2 line-clamp-2 text-[0.95rem] leading-relaxed text-ink-2">{s.subtitle}</p>
        <div className="mt-auto flex items-center gap-4 pt-4 font-mono text-xs text-ink-3">
          <span className="flex items-center gap-1.5">
            <Clock className="size-4" aria-hidden /> {s.minutes} min
          </span>
          <span className="flex items-center gap-1.5">
            <GitBranch className="size-4" aria-hidden /> {decisions} choices · {endings} endings
          </span>
          <span className="relative z-10 ml-auto">
            <BookmarkButton itemKey={`scenario:${s.id}`} label={s.title} />
          </span>
        </div>
      </div>
    </article>
  );
}
