import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel, StatusPill } from "@/components/app-shell";
import { useMemo, useState } from "react";
import { Filter, GitCompareArrows, Layers, Maximize2, Minus, Plus, Route as RouteIcon, Search, Zap } from "lucide-react";

export const Route = createFileRoute("/twin")({ component: Twin });

type Node = { id: string; x: number; y: number; r: number; type: string; label: string; risk: number; color: string };
type Edge = { s: string; t: string; k: string; w?: number };

const seed: { nodes: Node[]; edges: Edge[] } = {
  nodes: [
    { id: "P1", x: 300, y: 180, r: 26, type: "Person", label: "K. Vega", risk: 0.94, color: "oklch(0.68 0.22 25)" },
    { id: "P2", x: 620, y: 140, r: 20, type: "Person", label: "Alias 'nyx_09'", risk: 0.82, color: "oklch(0.68 0.22 25)" },
    { id: "P3", x: 160, y: 400, r: 18, type: "Person", label: "R. Ito", risk: 0.42, color: "oklch(0.82 0.15 82)" },
    { id: "P4", x: 780, y: 380, r: 16, type: "Person", label: "J. Marín", risk: 0.36, color: "oklch(0.82 0.15 82)" },
    { id: "D1", x: 460, y: 240, r: 14, type: "Device", label: "iPhone 13", risk: 0.7, color: "oklch(0.68 0.16 245)" },
    { id: "D2", x: 700, y: 260, r: 12, type: "Device", label: "Burner 04", risk: 0.6, color: "oklch(0.68 0.16 245)" },
    { id: "C1", x: 450, y: 90, r: 14, type: "Chat", label: "TG #klub-14", risk: 0.88, color: "oklch(0.82 0.14 210)" },
    { id: "C2", x: 560, y: 340, r: 14, type: "Chat", label: "WA · Vega ↔ nyx", risk: 0.9, color: "oklch(0.82 0.14 210)" },
    { id: "L1", x: 260, y: 340, r: 14, type: "Location", label: "Warehouse T-77", risk: 0.85, color: "oklch(0.82 0.15 82)" },
    { id: "L2", x: 720, y: 90, r: 12, type: "Location", label: "Cafe Elm", risk: 0.4, color: "oklch(0.82 0.15 82)" },
    { id: "V1", x: 380, y: 460, r: 14, type: "Vehicle", label: "Van · 8H-421", risk: 0.72, color: "oklch(0.76 0.16 165)" },
    { id: "A1", x: 860, y: 200, r: 12, type: "Account", label: "Wallet 0x9c…", risk: 0.66, color: "oklch(0.76 0.16 165)" },
    { id: "E1", x: 120, y: 220, r: 16, type: "Evidence", label: "IMG_2049", risk: 0.91, color: "oklch(0.68 0.16 245)" },
    { id: "E2", x: 900, y: 320, r: 14, type: "Evidence", label: "VID_ball", risk: 0.63, color: "oklch(0.68 0.16 245)" },
    { id: "Cl1", x: 60, y: 100, r: 12, type: "Cloud", label: "iCloud A", risk: 0.5, color: "oklch(0.82 0.14 210)" },
  ],
  edges: [
    { s: "P1", t: "D1", k: "owns", w: 2 },
    { s: "P1", t: "C2", k: "wrote" },
    { s: "P2", t: "C1", k: "admin" },
    { s: "P1", t: "P2", k: "aka", w: 2.2 },
    { s: "D1", t: "C1", k: "linked" },
    { s: "D1", t: "L1", k: "geo" },
    { s: "D2", t: "P2", k: "owns" },
    { s: "C2", t: "V1", k: "coord" },
    { s: "L1", t: "V1", k: "seen" },
    { s: "P3", t: "L1", k: "visited" },
    { s: "P4", t: "C1", k: "member" },
    { s: "D2", t: "L2", k: "geo" },
    { s: "A1", t: "P2", k: "controls" },
    { s: "E1", t: "P1", k: "depicts", w: 2 },
    { s: "E2", t: "V1", k: "depicts" },
    { s: "Cl1", t: "E1", k: "source" },
    { s: "D1", t: "C2", k: "linked" },
    { s: "P1", t: "L1", k: "present" },
  ],
};

function Twin() {
  const [selected, setSelected] = useState<string>("P1");
  const [zoom, setZoom] = useState(1);
  const selectedNode = useMemo(() => seed.nodes.find(n => n.id === selected)!, [selected]);
  const connectedIds = useMemo(() => new Set(seed.edges.filter(e => e.s === selected || e.t === selected).flatMap(e => [e.s, e.t])), [selected]);

  return (
    <AppShell title="Investigation Twin" subtitle="Living model · A-2049-KP"
      right={<button className="hidden md:inline-flex items-center gap-2 rounded-md bg-primary/90 px-3 py-1.5 text-xs font-medium text-primary-foreground"><Zap className="h-3.5 w-3.5" />Simulate path</button>}>
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-9" title="Entity graph" subtitle="1,204 entities · 8,301 relationships · updated 2s ago"
          actions={
            <div className="flex items-center gap-2">
              <StatusPill dot="emerald" label="Synced" />
              <button className="rounded-md border border-hairline bg-surface/60 p-1.5"><Search className="h-3.5 w-3.5" /></button>
              <button className="rounded-md border border-hairline bg-surface/60 p-1.5"><Filter className="h-3.5 w-3.5" /></button>
              <button className="rounded-md border border-hairline bg-surface/60 p-1.5"><Layers className="h-3.5 w-3.5" /></button>
              <button className="rounded-md border border-hairline bg-surface/60 p-1.5"><Maximize2 className="h-3.5 w-3.5" /></button>
            </div>
          }>
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-hairline">
            <div className="absolute inset-0 dot-bg opacity-60" />
            <div className="absolute inset-0" style={{ background: "radial-gradient(circle at 30% 30%, oklch(0.68 0.16 245 / 0.15), transparent 60%), radial-gradient(circle at 80% 80%, oklch(0.76 0.16 165 / 0.10), transparent 60%)" }} />

            <svg viewBox="0 0 1000 560" className="absolute inset-0 h-full w-full" style={{ transform: `scale(${zoom})`, transformOrigin: "center" }}>
              <defs>
                <linearGradient id="e1" x1="0" x2="1"><stop offset="0%" stopColor="oklch(0.68 0.16 245)" stopOpacity="0.9" /><stop offset="100%" stopColor="oklch(0.82 0.14 210)" stopOpacity="0.5" /></linearGradient>
                <linearGradient id="e2" x1="0" x2="1"><stop offset="0%" stopColor="oklch(0.68 0.22 25)" stopOpacity="0.9" /><stop offset="100%" stopColor="oklch(0.82 0.15 82)" stopOpacity="0.5" /></linearGradient>
                <radialGradient id="halo"><stop offset="0%" stopColor="oklch(0.68 0.16 245)" stopOpacity="0.6" /><stop offset="100%" stopColor="oklch(0.68 0.16 245)" stopOpacity="0" /></radialGradient>
              </defs>

              {seed.edges.map((e, i) => {
                const s = seed.nodes.find(n => n.id === e.s)!;
                const t = seed.nodes.find(n => n.id === e.t)!;
                const active = e.s === selected || e.t === selected;
                return (
                  <g key={i}>
                    <line x1={s.x} y1={s.y} x2={t.x} y2={t.y}
                      stroke={active ? "url(#e2)" : "url(#e1)"}
                      strokeWidth={(e.w ?? 1) * (active ? 2 : 1)}
                      opacity={active ? 0.95 : 0.35}
                      className={active ? "animate-flow" : ""}
                    />
                  </g>
                );
              })}

              {seed.nodes.map((n) => {
                const active = n.id === selected;
                const dim = !active && !connectedIds.has(n.id);
                return (
                  <g key={n.id} transform={`translate(${n.x} ${n.y})`}
                     onClick={() => setSelected(n.id)}
                     className="cursor-pointer transition"
                     opacity={dim ? 0.35 : 1}>
                    {active && <circle r={n.r + 22} fill="url(#halo)" />}
                    <circle r={n.r + 6} fill={n.color} opacity="0.18" />
                    <circle r={n.r} fill={n.color} />
                    <circle r={n.r} fill="none" stroke="white" strokeOpacity="0.28" />
                    <text y={n.r + 14} textAnchor="middle" fill="oklch(0.86 0.01 250)" fontSize="10" fontFamily="Inter">{n.label}</text>
                  </g>
                );
              })}
            </svg>

            {/* Legend */}
            <div className="absolute left-3 top-3 glass rounded-lg px-3 py-2">
              <div className="mono mb-1 text-[10px] tracking-widest text-muted-foreground">LEGEND</div>
              <div className="grid grid-cols-2 gap-x-3 gap-y-1 text-[11px]">
                {[
                  { c: "bg-danger", l: "Person" },
                  { c: "bg-primary", l: "Device / Evidence" },
                  { c: "bg-cyan", l: "Chat / Cloud" },
                  { c: "bg-amber", l: "Location" },
                  { c: "bg-emerald", l: "Vehicle / Account" },
                ].map((k) => (
                  <div key={k.l} className="flex items-center gap-1.5"><span className={`h-2 w-2 rounded-full ${k.c}`} />{k.l}</div>
                ))}
              </div>
            </div>

            {/* Zoom */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1 glass rounded-lg p-1">
              <button onClick={() => setZoom(z => Math.max(0.6, z - 0.1))} className="rounded p-1.5 hover:bg-surface/60"><Minus className="h-3.5 w-3.5" /></button>
              <span className="mono w-10 text-center text-[11px]">{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(2, z + 0.1))} className="rounded p-1.5 hover:bg-surface/60"><Plus className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        </Panel>

        {/* Inspector */}
        <div className="col-span-12 xl:col-span-3 flex flex-col gap-4">
          <Panel title="Entity Inspector" subtitle={selectedNode.type}>
            <div className="flex items-center gap-3">
              <div className="h-12 w-12 rounded-xl" style={{ background: selectedNode.color, boxShadow: `0 0 32px -8px ${selectedNode.color}` }} />
              <div className="min-w-0">
                <div className="truncate text-base font-semibold">{selectedNode.label}</div>
                <div className="mono text-[11px] text-muted-foreground">ID · {selectedNode.id}</div>
              </div>
            </div>
            <div className="mt-4 space-y-3 text-sm">
              <div>
                <div className="mono text-[10px] tracking-widest text-muted-foreground">RISK</div>
                <div className="mt-1 flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full bg-danger" style={{ width: `${Math.round(selectedNode.risk * 100)}%` }} />
                  </div>
                  <span className="mono text-[11px] text-danger">{Math.round(selectedNode.risk * 100)}</span>
                </div>
              </div>
              <div>
                <div className="mono text-[10px] tracking-widest text-muted-foreground">CONFIDENCE</div>
                <div className="mt-1 mono text-sm">0.92 · 41 corroborations</div>
              </div>
              <div>
                <div className="mono text-[10px] tracking-widest text-muted-foreground">EVIDENCE</div>
                <div className="mt-1 text-xs text-muted-foreground">142 artifacts across 6 sources</div>
              </div>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <button className="glass rounded-md py-2 text-xs inline-flex items-center justify-center gap-1"><RouteIcon className="h-3.5 w-3.5" />Trace</button>
              <button className="glass rounded-md py-2 text-xs inline-flex items-center justify-center gap-1"><GitCompareArrows className="h-3.5 w-3.5" />Compare</button>
            </div>
          </Panel>

          <Panel title="Neighbors" subtitle="Direct relationships">
            <ul className="space-y-2 text-sm">
              {Array.from(connectedIds).filter(id => id !== selected).map(id => {
                const n = seed.nodes.find(x => x.id === id)!;
                return (
                  <li key={id} className="flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 p-2 cursor-pointer hover:bg-surface-2/60" onClick={() => setSelected(id)}>
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: n.color }} />
                    <span className="min-w-0 flex-1 truncate">{n.label}</span>
                    <span className="mono text-[10px] text-muted-foreground">{n.type}</span>
                  </li>
                );
              })}
            </ul>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
