import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";

export const Route = createFileRoute("/graph")({ component: Graph });

function Graph() {
  const nodes = [
    { id: "a", x: 200, y: 220, r: 30, l: "K. Vega", c: "oklch(0.68 0.22 25)" },
    { id: "b", x: 460, y: 120, r: 26, l: "nyx_09", c: "oklch(0.68 0.22 25)" },
    { id: "c", x: 700, y: 240, r: 22, l: "R. Ito", c: "oklch(0.82 0.15 82)" },
    { id: "d", x: 330, y: 400, r: 20, l: "Device 03", c: "oklch(0.68 0.16 245)" },
    { id: "e", x: 560, y: 400, r: 22, l: "Chat #14", c: "oklch(0.82 0.14 210)" },
    { id: "f", x: 820, y: 400, r: 20, l: "Wallet", c: "oklch(0.76 0.16 165)" },
    { id: "g", x: 120, y: 380, r: 16, l: "T-77", c: "oklch(0.82 0.15 82)" },
    { id: "h", x: 900, y: 140, r: 18, l: "Cloud A", c: "oklch(0.82 0.14 210)" },
  ];
  const edges = [
    { s: "a", t: "b", w: 5, k: "alias" },
    { s: "a", t: "d", w: 3, k: "owns" },
    { s: "b", t: "e", w: 4, k: "admin" },
    { s: "a", t: "e", w: 3, k: "wrote" },
    { s: "e", t: "c", w: 2, k: "member" },
    { s: "b", t: "f", w: 4, k: "controls" },
    { s: "d", t: "g", w: 2, k: "geo" },
    { s: "b", t: "h", w: 2, k: "sync" },
    { s: "c", t: "f", w: 1, k: "tx" },
  ];
  return (
    <AppShell title="Knowledge Graph Explorer" subtitle="Semantic relationships across cases">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-9" title="Graph" subtitle="Edge weight = corroboration strength">
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-hairline grid-bg">
            <svg viewBox="0 0 1000 500" className="absolute inset-0 h-full w-full">
              <defs>
                <linearGradient id="ge" x1="0" x2="1"><stop offset="0%" stopColor="oklch(0.68 0.16 245)" stopOpacity="0.9" /><stop offset="100%" stopColor="oklch(0.76 0.16 165)" stopOpacity="0.7" /></linearGradient>
              </defs>
              {edges.map((e, i) => {
                const s = nodes.find(n => n.id === e.s)!;
                const t = nodes.find(n => n.id === e.t)!;
                const mx = (s.x + t.x) / 2, my = (s.y + t.y) / 2;
                return (
                  <g key={i}>
                    <line x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke="url(#ge)" strokeWidth={e.w} opacity="0.8" className="animate-flow" />
                    <text x={mx} y={my - 4} textAnchor="middle" fill="oklch(0.7 0.02 250)" fontSize="10" fontFamily="Inter">{e.k}</text>
                  </g>
                );
              })}
              {nodes.map((n) => (
                <g key={n.id} transform={`translate(${n.x} ${n.y})`}>
                  <circle r={n.r + 8} fill={n.c} opacity="0.18" />
                  <circle r={n.r} fill={n.c} />
                  <circle r={n.r} fill="none" stroke="white" strokeOpacity="0.3" />
                  <text y={n.r + 16} textAnchor="middle" fill="oklch(0.9 0.01 250)" fontSize="12" fontFamily="Inter" fontWeight="500">{n.l}</text>
                </g>
              ))}
            </svg>
          </div>
        </Panel>
        <Panel className="col-span-12 xl:col-span-3" title="Relationship metrics" subtitle="Selected: K. Vega ↔ nyx_09">
          <ul className="space-y-3 text-sm">
            {[
              { k: "Communication frequency", v: 92, tone: "primary" },
              { k: "Shared devices", v: 100, tone: "cyan" },
              { k: "Shared locations", v: 74, tone: "amber" },
              { k: "Evidence overlap", v: 88, tone: "danger" },
              { k: "Cross-case connections", v: 41, tone: "emerald" },
            ].map(m => (
              <li key={m.k}>
                <div className="flex items-center justify-between text-xs">
                  <span>{m.k}</span>
                  <span className="mono">{m.v}%</span>
                </div>
                <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
                  <div className={`h-full bg-${m.tone}`} style={{ width: `${m.v}%` }} />
                </div>
              </li>
            ))}
          </ul>
        </Panel>
      </div>
    </AppShell>
  );
}
