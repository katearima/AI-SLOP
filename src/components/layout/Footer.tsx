import Link from "next/link";
import { Logo } from "./Logo";

const cols = [
  {
    title: "explore",
    links: [
      ["/life", "AI in your life"],
      ["/decision-lab", "Decision lab"],
      ["/futures", "Futures & forecasting"],
      ["/scenarios", "Scenario library"],
      ["/incidents", "Real-world incidents"],
    ],
  },
  {
    title: "learning",
    links: [
      ["/learn", "Pathways & quizzes"],
      ["/educators", "For educators"],
      ["/investigations/open-model-dilemma", "The open model dilemma"],
    ],
  },
  {
    title: "your workspace",
    links: [
      ["/dashboard", "Dashboard"],
      ["/research", "Research tools"],
      ["/about#methodology", "Evidence standards"],
      ["/search", "Search"],
    ],
  },
];

export function Footer() {
  return (
    <footer className="mx-auto mt-6 w-full max-w-[1440px] border-t border-line px-5 pb-10 pt-12 sm:px-8">
      <div className="grid gap-6 lg:grid-cols-[1.3fr_repeat(3,1fr)]">
        <div>
          <Logo />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-2">
            Understand AI, question it, and rehearse its futures before they arrive. Everything you do here stays in this browser.
          </p>
        </div>
        {cols.map((c) => (
          <nav key={c.title} aria-label={c.title} className="">
            <p className="font-mono text-[0.8125rem] text-ink-3">{"// " + c.title}</p>
            <ul className="mt-4 space-y-2 text-sm">
              {c.links.map(([href, label]) => (
                <li key={href}>
                  <Link href={href} className="text-ink-2 underline-offset-4 hover:text-ink hover:underline">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2 text-[0.8125rem]">
        <span className="pill"><span className="size-1.5 rounded-full bg-green" aria-hidden /> no account required</span>
        <span className="pill">content reviewed december 2026</span>
        <span className="pill">hypotheticals are illustrative, not predictions</span>
        <Link href="/about#methodology" className="pill">how we label evidence</Link>
      </div>
    </footer>
  );
}
