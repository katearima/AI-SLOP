/** Illustrative branching tree for the futures section. Labels are possibilities, not predictions. */
const branches = [
  { label: "Agreement succeeds", color: "var(--green)", ink: "var(--green-ink)", y: 90, leaves: ["Shared safety evaluations", "More predictable export policy"] },
  { label: "Partial agreement", color: "var(--amber)", ink: "var(--amber-ink)", y: 250, leaves: ["Limited safety cooperation", "Chip competition continues"] },
  { label: "Negotiations fail", color: "var(--coral)", ink: "var(--coral-ink)", y: 410, leaves: ["Technological separation", "Tighter compute controls"] },
];

export function BranchTeaser({ className }: { className?: string }) {
  return (
    <figure className={className}>
      <svg viewBox="0 0 600 500" className="w-full" role="img" aria-labelledby="bt-title bt-desc">
        <title id="bt-title">Branching futures: a US–China AI agreement</title>
        <desc id="bt-desc">One question branches into three illustrative pathways — success, partial agreement or failure — each leading to different developments.</desc>
        <rect x="0.5" y="0.5" width="599" height="499" rx="24" fill="var(--elev)" stroke="var(--line)" />
        <g fontFamily="var(--font-space-grotesk)">
          <rect x="28" y="222" width="150" height="56" rx="28" fill="var(--ink)" />
          <text x="103" y="246" textAnchor="middle" fill="var(--paper)" fontSize="13" fontWeight="600">US–China</text>
          <text x="103" y="263" textAnchor="middle" fill="var(--paper)" fontSize="13" fontWeight="600">AI deal?</text>
          {branches.map((b) => (
            <g key={b.label}>
              <path d={`M178 250 C 220 250, 220 ${b.y}, 262 ${b.y}`} fill="none" stroke={b.color} strokeWidth="2.5" />
              <circle cx="266" cy={b.y} r="6" fill={b.color} />
              <text x="282" y={b.y + 5} fill={b.ink} fontSize="15" fontWeight="600">{b.label}</text>
              {b.leaves.map((l, i) => {
                const ly = b.y + 34 + i * 26;
                return (
                  <g key={l}>
                    <path d={`M266 ${b.y + 6} V ${ly - 4} Q 266 ${ly} 270 ${ly} H 284`} fill="none" stroke="var(--line-strong)" />
                    <text x="292" y={ly + 4} fill="var(--ink-2)" fontSize="13" fontFamily="var(--font-inter)">{l}</text>
                  </g>
                );
              })}
            </g>
          ))}
        </g>
      </svg>
      <figcaption className="mt-3 text-sm text-ink-3">
        Illustrative pathways, not predictions. In the simulator, each branch unfolds year by year with new decisions.
      </figcaption>
    </figure>
  );
}
