"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, Search, X, ChevronDown, LayoutDashboard, UserRound } from "lucide-react";
import { cx } from "@/components/ui";
import { useProfile } from "@/lib/store/hooks";
import { SettingsMenu } from "./SettingsMenu";
import { Logo } from "./Logo";

const primary = [
  { href: "/life", label: "AI in your life" },
  { href: "/decision-lab", label: "Decision lab" },
  { href: "/futures", label: "Futures" },
  { href: "/learn", label: "Learn" },
];

const secondary = [
  { href: "/learn/read/agents-report-failures", label: "New: Do agents report failures?", desc: "Silent-kill testbed: 1,908 agent runs, five models" },
  { href: "/scenarios", label: "Scenario library", desc: "Every scenario, searchable and filterable" },
  { href: "/investigations/open-model-dilemma", label: "The Open Model Dilemma", desc: "Our flagship investigation" },
  { href: "/incidents", label: "Real-world incidents", desc: "What actually happened, with sources" },
  { href: "/educators", label: "For educators", desc: "Lessons, worksheets, classrooms" },
  { href: "/research", label: "Research & PRISM-Bench", desc: "Methodology and research tools" },
  { href: "/about", label: "About & methodology", desc: "Evidence standards and team" },
];

const roleLink = {
  student: { href: "/dashboard", label: "My learning" },
  educator: { href: "/dashboard", label: "Classrooms" },
  researcher: { href: "/dashboard", label: "Workspace" },
  guest: { href: "/onboarding", label: "Choose a role" },
} as const;

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [more, setMore] = useState(false);
  const [profile, , hydrated] = useProfile();
  const moreRef = useRef<HTMLDivElement>(null);

  // Close menus when the route changes (adjusting state during render, not in an effect).
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
    setMore(false);
  }

  useEffect(() => {
    if (!more) return;
    const onDoc = (e: MouseEvent) => moreRef.current && !moreRef.current.contains(e.target as Node) && setMore(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMore(false);
    document.addEventListener("mousedown", onDoc);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDoc);
      document.removeEventListener("keydown", onKey);
    };
  }, [more]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    if (open) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const role = hydrated && profile.role ? roleLink[profile.role] : null;
  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/85 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center gap-4 px-5 sm:px-8">
        <Link href="/" className="shrink-0 rounded-md" aria-label="AI Reality Lab, home">
          <Logo />
        </Link>
        <span className="hidden items-center gap-1.5 font-mono text-[0.75rem] text-ink-3 xl:flex" aria-hidden>
          <span className="size-1.5 rounded-full bg-green animate-blink" />
          lab online
        </span>

        <nav aria-label="Primary" className="mx-auto hidden items-center gap-1 lg:flex">
          {primary.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive(item.href) ? "page" : undefined}
              className={cx(
                "rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium transition-colors",
                isActive(item.href) ? "bg-ink text-paper" : "text-ink-2 hover:bg-paper-2 hover:text-ink",
              )}
            >
              {item.label}
            </Link>
          ))}
          <div className="relative" ref={moreRef}>
            <button
              type="button"
              aria-expanded={more}
              aria-haspopup="true"
              onClick={() => setMore((v) => !v)}
              className="flex items-center gap-1 rounded-lg px-3.5 py-2 text-[0.9375rem] font-medium text-ink-2 hover:bg-paper-2 hover:text-ink"
            >
              Explore <ChevronDown className={cx("size-4 transition-transform", more && "rotate-180")} aria-hidden />
            </button>
            {more && (
              <div className="absolute left-1/2 top-full mt-3 w-[560px] -translate-x-1/2 rounded-2xl border border-line bg-elev p-2 shadow-card">
                <ul className="grid grid-cols-2 gap-1">
                  {secondary.map((s) => (
                    <li key={s.href}>
                      <Link href={s.href} className="block rounded-[14px] p-3 transition-colors hover:bg-paper-2">
                        <span className="block font-medium">{s.label}</span>
                        <span className="mt-0.5 block text-sm text-ink-3">{s.desc}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <Link href="/search" className="grid size-10 place-items-center rounded-full text-ink-2 hover:bg-paper-2 hover:text-ink" aria-label="Search">
            <Search className="size-[18px]" aria-hidden />
          </Link>
          <SettingsMenu />
          {role ? (
            <Link
              href={role.href}
              className="hidden h-10 items-center gap-2 rounded-xl bg-accent px-4 text-sm font-medium text-white transition-colors hover:bg-accent-ink sm:flex"
            >
              <LayoutDashboard className="size-4" aria-hidden />
              {role.label}
            </Link>
          ) : (
            <Link
              href="/onboarding"
              className="hidden h-10 items-center gap-2 rounded-xl border border-line-strong bg-elev px-4 text-sm font-medium text-ink transition-colors hover:border-ink sm:flex"
            >
              <UserRound className="size-4" aria-hidden />
              Get started
            </Link>
          )}
          <button
            type="button"
            className="grid size-10 place-items-center rounded-full hover:bg-ink/[0.06] lg:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="size-5" aria-hidden /> : <Menu className="size-5" aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper lg:hidden">
          <nav aria-label="Mobile" className="px-5 py-6">
            <ul className="divide-y divide-line border-y border-line">
              {primary.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="flex items-baseline gap-4 py-5 text-xl">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid gap-1">
              {secondary.map((s) => (
                <li key={s.href}>
                  <Link href={s.href} className="block rounded-xl px-1 py-3">
                    <span className="block text-base">{s.label}</span>
                    <span className="block text-sm text-ink-2">{s.desc}</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={role?.href ?? "/onboarding"}
              className="mt-8 flex h-12 items-center justify-center rounded-xl bg-accent font-medium text-white"
            >
              {role?.label ?? "Get started"}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
