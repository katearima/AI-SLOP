/**
 * Original hero composition: a society of people and institutions (nodes),
 * the systems connecting them (edges), and a decision point from which
 * several futures branch. Deterministic, pure SVG, CSS-animated (respects
 * reduced motion via global CSS).
 */

function prng(seed: number) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const W = 640;
const H = 640;

export function HeroArt({ className }: { className?: string }) {
  const r = prng(20261206);
  // Clusters = communities / institutions
  const clusters = [
    { x: 150, y: 170, n: 16, spread: 70 },
    { x: 470, y: 140, n: 14, spread: 64 },
    { x: 520, y: 400, n: 15, spread: 70 },
    { x: 140, y: 440, n: 13, spread: 62 },
  ];
  const nodes = clusters.flatMap((c, ci) =>
    Array.from({ length: c.n }, () => {
      const a = r() * Math.PI * 2;
      const d = Math.sqrt(r()) * c.spread;
      return { x: c.x + Math.cos(a) * d, y: c.y + Math.sin(a) * d, c: ci };
    }),
  );
  const center = { x: 320, y: 300 };
  const edges: [number, number][] = [];
  nodes.forEach((p, i) => {
    nodes.forEach((q, j) => {
      if (j <= i) return;
      const d = Math.hypot(p.x - q.x, p.y - q.y);
      if ((p.c === q.c && d < 46) || (p.c !== q.c && d < 120 && r() > 0.93)) edges.push([i, j]);
    });
  });
  const hubs = clusters.map((c) => ({ x: c.x, y: c.y }));

  // Futures branching from the decision point
  const branches = [
    { d: `M${center.x} ${center.y} C 360 360, 420 520, 600 590`, color: "var(--accent)" },
    { d: `M${center.x} ${center.y} C 380 330, 520 330, 630 300`, color: "var(--coral)" },
    { d: `M${center.x} ${center.y} C 340 380, 330 520, 360 630`, color: "var(--cyan)" },
    { d: `M${center.x} ${center.y} C 300 370, 200 560, 40 620`, color: "var(--amber)" },
  ];

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role="img" aria-labelledby="hero-art-title">
      <title id="hero-art-title">
        An abstract map of society: clusters of people and institutions connected by AI systems, converging on one decision point from which four different futures branch out.
      </title>
      <defs>
        <radialGradient id="hero-glow" cx="50%" cy="47%" r="50%">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hero-beam" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.16" />
        </linearGradient>
      </defs>
      <circle cx={center.x} cy={center.y} r={300} fill="url(#hero-glow)" />
      {/* surveillance sweep */}
      <g className="animate-scan" style={{ transformOrigin: `${center.x}px ${center.y}px` }}>
        <path d={`M${center.x} ${center.y} L${center.x + 280} ${center.y - 40} A 282 282 0 0 1 ${center.x + 270} ${center.y + 80} Z`} fill="url(#hero-beam)" />
      </g>
      {[260, 200, 140].map((rad, i) => (
        <circle key={rad} cx={center.x} cy={center.y} r={rad} fill="none" stroke="var(--line-strong)" strokeDasharray={i === 1 ? "2 6" : undefined} strokeWidth={0.8} />
      ))}

      {/* systems connecting people */}
      <g stroke="var(--ink)" strokeOpacity={0.18} strokeWidth={0.8}>
        {edges.map(([a, b], i) => (
          <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} />
        ))}
      </g>
      {/* institutions feeding the decision */}
      <g fill="none" strokeWidth={1.2}>
        {hubs.map((h, i) => (
          <path
            key={i}
            d={`M${h.x} ${h.y} Q ${(h.x + center.x) / 2 + (i % 2 ? 40 : -40)} ${(h.y + center.y) / 2} ${center.x} ${center.y}`}
            stroke="var(--ink)"
            strokeOpacity={0.45}
            strokeDasharray="3 5"
          />
        ))}
      </g>

      {/* futures */}
      {branches.map((b, i) => (
        <g key={i}>
          <path d={b.d} fill="none" stroke={b.color} strokeWidth={2.2} strokeLinecap="round" strokeDasharray="10 10" className="animate-dash" />
          <path d={b.d} fill="none" stroke={b.color} strokeWidth={8} strokeOpacity={0.12} strokeLinecap="round" />
        </g>
      ))}

      {/* people */}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={i % 11 === 0 ? 4 : 2.6} fill={i % 11 === 0 ? "var(--coral)" : "var(--ink)"} opacity={i % 11 === 0 ? 1 : 0.8} />
      ))}
      {hubs.map((h, i) => (
        <g key={i}>
          <circle cx={h.x} cy={h.y} r={9} fill="var(--paper)" stroke="var(--ink)" strokeWidth={1.6} />
          <circle cx={h.x} cy={h.y} r={3} fill="var(--ink)" />
        </g>
      ))}

      {/* decision point */}
      <g>
        <circle cx={center.x} cy={center.y} r={34} fill="none" stroke="var(--accent)" strokeWidth={1} className="animate-pulse-soft" />
        <circle cx={center.x} cy={center.y} r={20} fill="var(--ink)" />
        <path d={`M${center.x - 7} ${center.y + 5} L${center.x} ${center.y - 7} L${center.x + 7} ${center.y + 5}`} fill="none" stroke="var(--paper)" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* annotations */}
      <g fontFamily="var(--font-mono)" fontSize={11} letterSpacing={1.2} fill="var(--ink-3)">
        <text x={84} y={84}>CITIZENS</text>
        <text x={420} y={60}>AI DEVELOPERS</text>
        <text x={470} y={492}>GOVERNMENTS</text>
        <text x={70} y={530}>SCHOOLS · WORKPLACES</text>
        <text x={center.x + 44} y={center.y - 36} fill="var(--ink)" fontWeight={600}>
          DECISION
        </text>
      </g>
      <g fontFamily="var(--font-mono)" fontSize={10} letterSpacing={1}>
        <text x={560} y={570} fill="var(--accent-ink)">FUTURE A</text>
        <text x={566} y={290} fill="var(--coral-ink)">FUTURE B</text>
        <text x={372} y={618} fill="var(--cyan-ink)">FUTURE C</text>
        <text x={40} y={604} fill="var(--amber-ink)">FUTURE D</text>
      </g>
    </svg>
  );
}
