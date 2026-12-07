import type { CoverMotif } from "@/lib/types";

/**
 * Original, deterministic SVG cover art. Each motif is a small editorial
 * composition; the seed (usually the scenario id) varies the details so no
 * two covers are identical. Pure server component: no client JS.
 */

function rng(seed: string) {
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  return () => {
    h = Math.imul(h ^ (h >>> 16), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

const W = 400;
const H = 260;
const INK = "#303030";
const DIM = "rgb(48 48 48 / 0.3)";
const FAINT = "rgb(48 48 48 / 0.08)";
const ACC = "#6a728e";
const COR = "#b8735f";
const AMB = "#a8884a";
const GRN = "#5f8069";
/** Desktop washes: fog, sand, pale cyan, pale yellow, cool lilac-gray. */
const WASHES = ["#ececec", "#e2ceb8", "#d6eef2", "#f1edbb", "#d9dce6"];

export function Cover({ motif, seed, className, label }: { motif: CoverMotif; seed: string; className?: string; label?: string }) {
  const r = rng(seed + motif);
  const wash = WASHES[Math.floor(rng(seed)() * WASHES.length)];
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={W} height={H} fill={wash} />
      <Grid />
      {renderMotif(motif, r)}
    </svg>
  );
}

function Grid() {
  const lines = [];
  for (let x = 0; x <= W; x += 40) lines.push(<line key={`x${x}`} x1={x} y1={0} x2={x} y2={H} stroke={FAINT} strokeWidth={0.6} />);
  for (let y = 0; y <= H; y += 40) lines.push(<line key={`y${y}`} x1={0} y1={y} x2={W} y2={y} stroke={FAINT} strokeWidth={0.6} />);
  return <g>{lines}</g>;
}

type R = () => number;

function renderMotif(m: CoverMotif, r: R) {
  switch (m) {
    case "network":
      return <Network r={r} />;
    case "surveillance":
      return <Surveillance r={r} />;
    case "deepfake":
      return <Deepfake r={r} />;
    case "voice":
      return <Voice r={r} />;
    case "geopolitics":
      return <Globe r={r} />;
    case "compute":
      return <Chip r={r} />;
    case "health":
      return <Health r={r} />;
    case "education":
      return <Education r={r} />;
    case "agent":
      return <Agent r={r} />;
    case "scales":
      return <Scales r={r} />;
    case "hourglass":
      return <Hourglass r={r} />;
    case "shield":
      return <Shield r={r} />;
    case "feed":
      return <Feed r={r} />;
    case "atom":
      return <Atom r={r} />;
    case "hiring":
      return <Hiring r={r} />;
    case "data":
      return <DataFlow r={r} />;
    case "incident":
      return <IncidentLine r={r} />;
  }
}

function Network({ r }: { r: R }) {
  const pts = Array.from({ length: 34 }, () => [30 + r() * 340, 25 + r() * 210] as const);
  const edges: [number, number][] = [];
  pts.forEach((p, i) => {
    const near = pts
      .map((q, j) => [j, Math.hypot(p[0] - q[0], p[1] - q[1])] as const)
      .filter(([j]) => j !== i)
      .sort((a, b) => a[1] - b[1])
      .slice(0, 2);
    near.forEach(([j]) => i < j && edges.push([i, j]));
  });
  const hub = Math.floor(r() * pts.length);
  return (
    <g>
      {[60, 42, 24].map((rad) => (
        <circle key={rad} cx={pts[hub][0]} cy={pts[hub][1]} r={rad} fill="none" stroke={ACC} strokeOpacity={0.35} strokeWidth={0.8} />
      ))}
      {edges.map(([a, b], i) => (
        <line key={i} x1={pts[a][0]} y1={pts[a][1]} x2={pts[b][0]} y2={pts[b][1]} stroke={i % 7 === 0 ? COR : DIM} strokeWidth={i % 7 === 0 ? 1.2 : 0.8} />
      ))}
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={i === hub ? 5 : 2.4} fill={i === hub ? ACC : i % 9 === 0 ? COR : INK} />
      ))}
    </g>
  );
}

function Surveillance({ r }: { r: R }) {
  const buildings = [];
  let x = 0;
  while (x < W) {
    const w = 22 + r() * 36;
    const h = 60 + r() * 130;
    buildings.push({ x, w, h });
    x += w + 3;
  }
  const targets = [0.25, 0.55, 0.78].map((f) => ({ x: f * W + (r() - 0.5) * 30, y: 70 + r() * 80 }));
  return (
    <g>
      {buildings.map((b, i) => (
        <g key={i}>
          <rect x={b.x} y={H - b.h} width={b.w} height={b.h} fill="rgb(255 255 255 / 0.55)" stroke={DIM} strokeWidth={0.6} />
          {Array.from({ length: Math.floor(b.h / 14) }, (_, k) => (
            <rect key={k} x={b.x + 5} y={H - b.h + 8 + k * 14} width={b.w - 10} height={3} fill={r() > 0.75 ? AMB : FAINT} opacity={0.7} />
          ))}
        </g>
      ))}
      {targets.map((t, i) => (
        <g key={i} stroke={i === 1 ? COR : ACC} strokeWidth={1.6} fill="none">
          <path d={`M${t.x - 22} ${t.y - 12} v-10 h10 M${t.x + 12} ${t.y - 22} h10 v10 M${t.x + 22} ${t.y + 12} v10 h-10 M${t.x - 12} ${t.y + 22} h-10 v-10`} />
          <circle cx={t.x} cy={t.y} r={7} strokeWidth={1} strokeOpacity={0.7} />
          <text x={t.x - 22} y={t.y - 28} fill={i === 1 ? COR : ACC} stroke="none" fontSize={8} fontFamily="ui-monospace, monospace">
            {i === 1 ? "MATCH 0.61" : `ID ${Math.floor(r() * 9000 + 1000)}`}
          </text>
        </g>
      ))}
      <line x1={0} y1={95} x2={W} y2={95} stroke={ACC} strokeOpacity={0.4} strokeDasharray="2 4" />
    </g>
  );
}

function Deepfake({ r }: { r: R }) {
  const rows = 34;
  return (
    <g>
      {[COR, ACC, INK].map((c, layer) => (
        <g key={layer} transform={`translate(${(layer - 1) * 6} 0)`} opacity={layer === 2 ? 0.95 : 0.55}>
          {Array.from({ length: rows }, (_, i) => {
            const y = 40 + i * 5.4;
            const t = (y - 130) / 92;
            const half = Math.max(0, Math.sqrt(Math.max(0, 1 - t * t)) * 62);
            const glitch = r() > 0.86 ? (r() - 0.5) * 50 : 0;
            return <line key={i} x1={200 - half + glitch} y1={y} x2={200 + half + glitch} y2={y} stroke={c} strokeWidth={2.2} />;
          })}
        </g>
      ))}
      <rect x={70} y={30} width={260} height={200} fill="none" stroke={DIM} />
      <text x={74} y={244} fill={COR} fontSize={9} fontFamily="ui-monospace, monospace">
        SYNTHETIC · PROVENANCE UNKNOWN
      </text>
    </g>
  );
}

function Voice({ r }: { r: R }) {
  const n = 64;
  const amps = Array.from({ length: n }, (_, i) => (Math.sin(i / 4) * 0.5 + 0.6) * (0.4 + r() * 0.6));
  return (
    <g>
      {amps.map((a, i) => {
        const x = 24 + i * 5.6;
        return (
          <g key={i}>
            <line x1={x} y1={100 - a * 60} x2={x} y2={100 + a * 60} stroke={INK} strokeWidth={2.4} strokeLinecap="round" />
            <line x1={x + 2} y1={190 - a * 38} x2={x + 2} y2={190 + a * 38} stroke={COR} strokeWidth={2.4} strokeLinecap="round" opacity={0.85} />
          </g>
        );
      })}
      <text x={24} y={30} fill={DIM} fontSize={9} fontFamily="ui-monospace, monospace">ORIGINAL</text>
      <text x={24} y={242} fill={COR} fontSize={9} fontFamily="ui-monospace, monospace">CLONE · 3s SAMPLE</text>
    </g>
  );
}

function Globe({ r }: { r: R }) {
  const cx = 200;
  const cy = 140;
  const R0 = 105;
  const pts = Array.from({ length: 6 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * R0 * 0.85;
    return [cx + Math.cos(a) * d, cy + Math.sin(a) * d * 0.9] as const;
  });
  return (
    <g fill="none">
      <circle cx={cx} cy={cy} r={R0} stroke={DIM} />
      {[0.3, 0.6, 0.85].map((k) => (
        <ellipse key={k} cx={cx} cy={cy} rx={R0 * k} ry={R0} stroke={FAINT} strokeWidth={1} />
      ))}
      {[-0.6, -0.3, 0, 0.3, 0.6].map((k) => (
        <ellipse key={k} cx={cx} cy={cy + k * R0} rx={R0 * Math.sqrt(1 - k * k)} ry={8 * (1 - Math.abs(k))} stroke={FAINT} />
      ))}
      {pts.slice(1).map((p, i) => {
        const a = pts[0];
        const mx = (a[0] + p[0]) / 2;
        const my = Math.min(a[1], p[1]) - 50;
        return <path key={i} d={`M${a[0]} ${a[1]} Q${mx} ${my} ${p[0]} ${p[1]}`} stroke={i % 2 ? ACC : COR} strokeWidth={1.4} strokeDasharray={i === 2 ? "3 4" : undefined} />;
      })}
      {pts.map((p, i) => (
        <circle key={i} cx={p[0]} cy={p[1]} r={i === 0 ? 5 : 3.2} fill={i === 0 ? AMB : INK} stroke="none" />
      ))}
    </g>
  );
}

function Chip({ r }: { r: R }) {
  const n = 7;
  const s = 18;
  const ox = 200 - (n * s) / 2;
  const oy = 130 - (n * s) / 2;
  return (
    <g>
      {Array.from({ length: 10 }, (_, i) => (
        <g key={i} stroke={DIM} strokeWidth={0.8}>
          <line x1={ox - 40} y1={oy + i * 13} x2={ox} y2={oy + i * 13} />
          <line x1={ox + n * s} y1={oy + i * 13} x2={ox + n * s + 40} y2={oy + i * 13} />
          <line x1={ox + i * 13} y1={oy - 40} x2={ox + i * 13} y2={oy} />
          <line x1={ox + i * 13} y1={oy + n * s} x2={ox + i * 13} y2={oy + n * s + 40} />
        </g>
      ))}
      <rect x={ox - 8} y={oy - 8} width={n * s + 16} height={n * s + 16} fill="rgb(255 255 255 / 0.55)" stroke={INK} strokeWidth={1.2} />
      {Array.from({ length: n * n }, (_, k) => {
        const i = k % n;
        const j = Math.floor(k / n);
        const hot = r() > 0.72;
        return <rect key={k} x={ox + i * s + 2} y={oy + j * s + 2} width={s - 4} height={s - 4} fill={hot ? (r() > 0.5 ? ACC : AMB) : FAINT} opacity={hot ? 0.9 : 1} />;
      })}
      <text x={ox - 8} y={oy + n * s + 60} fill={AMB} fontSize={9} fontFamily="ui-monospace, monospace">EXPORT CLASSIFICATION · 3A090</text>
    </g>
  );
}

function Health({ r }: { r: R }) {
  let d = "M0 150";
  for (let x = 0; x < W; x += 50) {
    const spike = r() > 0.35;
    d += spike ? ` L${x + 18} 150 L${x + 23} 120 L${x + 28} 190 L${x + 33} 82 L${x + 38} 150 L${x + 50} 150` : ` L${x + 50} 150`;
  }
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => (
        <path key={i} d={`M${40 + i * 62} ${45} h10 m-5 -5 v10`} stroke={i === 3 ? COR : DIM} strokeWidth={1.4} />
      ))}
      <path d={d} fill="none" stroke={GRN} strokeWidth={2} />
      <path d={d} fill="none" stroke={COR} strokeWidth={1} transform="translate(0 4)" strokeDasharray="4 6" opacity={0.8} />
      <rect x={250} y={190} width={120} height={36} rx={6} fill="rgb(255 255 255 / 0.55)" stroke={DIM} />
      <text x={260} y={212} fill={INK} fontSize={9} fontFamily="ui-monospace, monospace">CONFIDENCE 94%</text>
    </g>
  );
}

function Education({ r }: { r: R }) {
  return (
    <g>
      {Array.from({ length: 4 }, (_, k) => (
        <g key={k} transform={`translate(${60 + k * 18} ${40 + k * 12})`}>
          <rect width={200} height={170} fill={k === 3 ? "#ffffff" : "#f2f2f2"} stroke={DIM} />
          {k === 3 &&
            Array.from({ length: 9 }, (_, i) => {
              const w = 120 + r() * 50;
              const bad = i === 4 || i === 7;
              return (
                <g key={i}>
                  <rect x={18} y={22 + i * 15} width={w} height={4} fill={bad ? COR : DIM} />
                  <text x={w + 24} y={27 + i * 15} fill={bad ? COR : ACC} fontSize={8} fontFamily="ui-monospace, monospace">
                    [{i + 1}]
                  </text>
                  {bad && <line x1={14} y1={24 + i * 15} x2={w + 44} y2={24 + i * 15} stroke={COR} strokeWidth={1} />}
                </g>
              );
            })}
        </g>
      ))}
    </g>
  );
}

function Agent({ r }: { r: R }) {
  const steps = ["READ", "PLAN", "ACT", "VERIFY"];
  const off = Math.floor(r() * 2) + 1;
  return (
    <g fontFamily="ui-monospace, monospace" fontSize={9}>
      {steps.map((s, i) => {
        const x = 30 + i * 92;
        return (
          <g key={s}>
            <rect x={x} y={70} width={70} height={34} rx={17} fill="none" stroke={i === off ? COR : INK} strokeWidth={1.3} />
            <text x={x + 35} y={91} textAnchor="middle" fill={i === off ? COR : INK}>{s}</text>
            {i < steps.length - 1 && <path d={`M${x + 72} 87 h18`} stroke={DIM} strokeWidth={1.2} markerEnd="url(#a)" />}
          </g>
        );
      })}
      <path d={`M${30 + off * 92 + 35} 106 C ${30 + off * 92 + 35} 160, ${200} 160, ${260} 196`} fill="none" stroke={COR} strokeWidth={1.4} strokeDasharray="4 4" />
      <rect x={250} y={186} width={120} height={34} rx={4} fill="rgb(184 115 95 / 0.12)" stroke={COR} />
      <text x={310} y={207} textAnchor="middle" fill={COR}>UNREVIEWED ACTION</text>
      <defs>
        <marker id="a" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
          <path d="M0 0 L6 3 L0 6 Z" fill={DIM} />
        </marker>
      </defs>
    </g>
  );
}

function Scales({ r }: { r: R }) {
  const tilt = (r() - 0.5) * 18;
  return (
    <g stroke={INK} fill="none" strokeWidth={1.4}>
      <line x1={200} y1={60} x2={200} y2={220} />
      <line x1={150} y1={220} x2={250} y2={220} />
      <g transform={`rotate(${tilt} 200 70)`}>
        <line x1={90} y1={70} x2={310} y2={70} />
        <path d="M90 70 L60 140 H120 Z" stroke={ACC} />
        <path d="M310 70 L280 140 H340 Z" stroke={COR} />
        {Array.from({ length: 5 }, (_, i) => (
          <circle key={i} cx={74 + i * 8} cy={133} r={3} fill={ACC} stroke="none" />
        ))}
        {Array.from({ length: 3 }, (_, i) => (
          <rect key={i} x={294 + i * 10} y={128} width={7} height={7} fill={COR} stroke="none" />
        ))}
      </g>
      <circle cx={200} cy={60} r={5} fill={AMB} stroke="none" />
    </g>
  );
}

function Hourglass({ r }: { r: R }) {
  const dots = [];
  for (let i = 0; i < 140; i++) {
    const top = i < 80;
    const y = top ? 50 + r() * 70 : 150 + r() * 70;
    const t = top ? (y - 50) / 80 : (220 - y) / 80;
    const half = 60 * (1 - t) + 4;
    if (top && y < 80) continue;
    if (!top && y < 185) continue;
    dots.push(<circle key={i} cx={200 + (r() - 0.5) * 2 * half} cy={y} r={1.8} fill={top ? INK : AMB} />);
  }
  return (
    <g>
      <path d="M130 40 H270 L206 130 L270 220 H130 L194 130 Z" fill="none" stroke={DIM} strokeWidth={1.4} />
      {dots}
      <line x1={200} y1={130} x2={200} y2={186} stroke={AMB} strokeDasharray="1 3" />
      <text x={290} y={60} fill={COR} fontSize={9} fontFamily="ui-monospace, monospace">T−120 DAYS</text>
    </g>
  );
}

function Shield({ r }: { r: R }) {
  return (
    <g fill="none">
      {[1, 0.78, 0.56].map((k, i) => (
        <path
          key={k}
          transform={`translate(200 135) scale(${k}) translate(-200 -135)`}
          d="M200 30 L300 65 V140 C300 190 250 222 200 238 C150 222 100 190 100 140 V65 Z"
          stroke={i === 0 ? INK : i === 1 ? ACC : DIM}
          strokeWidth={1.4}
        />
      ))}
      {Array.from({ length: 18 }, (_, i) => (
        <rect key={i} x={170 + (i % 6) * 10} y={115 + Math.floor(i / 6) * 10} width={6} height={6} fill={r() > 0.8 ? COR : DIM} />
      ))}
    </g>
  );
}

function Feed({ r }: { r: R }) {
  return (
    <g>
      {Array.from({ length: 6 }, (_, i) => {
        const y = 18 + i * 42;
        const hot = r() > 0.55;
        return (
          <g key={i} opacity={1 - i * 0.08}>
            <rect x={120} y={y} width={160} height={34} rx={6} fill="rgb(255 255 255 / 0.55)" stroke={DIM} />
            <rect x={130} y={y + 9} width={16} height={16} rx={8} fill={hot ? COR : DIM} />
            <rect x={154} y={y + 10} width={90 + r() * 30} height={4} fill={DIM} />
            <rect x={154} y={y + 20} width={60 + r() * 40} height={4} fill={FAINT} />
            {hot && <text x={292} y={y + 22} fill={COR} fontSize={9} fontFamily="ui-monospace, monospace">+{Math.floor(r() * 90 + 10)}s</text>}
          </g>
        );
      })}
      <path d="M90 20 V240" stroke={ACC} strokeDasharray="2 5" />
      <text x={20} y={248} fill={ACC} fontSize={9} fontFamily="ui-monospace, monospace">OPTIMISE: WATCH TIME</text>
    </g>
  );
}

function Atom({ r }: { r: R }) {
  const rot = r() * 30;
  return (
    <g fill="none">
      {[0, 60, 120].map((a, i) => (
        <ellipse key={a} cx={200} cy={130} rx={130} ry={40} transform={`rotate(${a + rot} 200 130)`} stroke={i === 0 ? COR : i === 1 ? ACC : DIM} strokeWidth={1.3} />
      ))}
      {Array.from({ length: 5 }, (_, i) =>
        Array.from({ length: 5 }, (_, j) => <circle key={`${i}${j}`} cx={176 + i * 12} cy={106 + j * 12} r={2.2} fill={INK} stroke="none" />),
      )}
      {Array.from({ length: 5 }, (_, i) => (
        <line key={i} x1={176} y1={106 + i * 12} x2={224} y2={106 + ((i + 2) % 5) * 12} stroke={DIM} strokeWidth={0.7} />
      ))}
    </g>
  );
}

function Hiring({ r }: { r: R }) {
  return (
    <g>
      {Array.from({ length: 24 }, (_, i) => {
        const col = i % 8;
        const row = Math.floor(i / 8);
        const pass = r() > 0.6;
        return (
          <g key={i} transform={`translate(${36 + col * 44} ${30 + row * 30})`}>
            <circle cx={8} cy={8} r={6} fill={pass ? GRN : DIM} />
            <rect x={18} y={5} width={18} height={6} rx={3} fill={FAINT} />
          </g>
        );
      })}
      <path d="M60 130 H340 L240 190 V230 H160 V190 Z" fill="rgb(255 255 255 / 0.55)" stroke={INK} strokeWidth={1.2} />
      <text x={200} y={214} textAnchor="middle" fill={COR} fontSize={9} fontFamily="ui-monospace, monospace">SCORE ≥ 0.72</text>
    </g>
  );
}

function DataFlow({ r }: { r: R }) {
  return (
    <g>
      {Array.from({ length: 70 }, (_, i) => {
        const x = 20 + r() * 180;
        const y = 30 + r() * 200;
        return <rect key={i} x={x} y={y} width={5} height={5} fill={r() > 0.85 ? COR : DIM} />;
      })}
      {Array.from({ length: 8 }, (_, i) => (
        <path key={i} d={`M200 ${50 + i * 22} C 250 ${50 + i * 22}, 260 130, 300 130`} stroke={i % 3 ? DIM : ACC} fill="none" strokeWidth={0.9} />
      ))}
      <ellipse cx={330} cy={95} rx={34} ry={10} fill="none" stroke={INK} />
      <path d="M296 95 V165 A34 10 0 0 0 364 165 V95" fill="none" stroke={INK} />
      <text x={296} y={192} fill={ACC} fontSize={9} fontFamily="ui-monospace, monospace">TRAINING SET</text>
    </g>
  );
}

function IncidentLine({ r }: { r: R }) {
  let d = "M0 200";
  const spikeAt = 220 + r() * 80;
  for (let x = 0; x <= W; x += 10) {
    const base = 200 - r() * 12;
    const y = Math.abs(x - spikeAt) < 30 ? base - (30 - Math.abs(x - spikeAt)) * 4.5 : base;
    d += ` L${x} ${y}`;
  }
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={1.4} />
      <line x1={spikeAt} y1={40} x2={spikeAt} y2={230} stroke={COR} strokeDasharray="3 4" />
      <circle cx={spikeAt} cy={68} r={5} fill={COR} />
      <text x={spikeAt + 10} y={64} fill={COR} fontSize={9} fontFamily="ui-monospace, monospace">DETECTED</text>
      {Array.from({ length: 5 }, (_, i) => (
        <line key={i} x1={40 + i * 50} y1={230} x2={40 + i * 50} y2={236} stroke={DIM} />
      ))}
    </g>
  );
}
