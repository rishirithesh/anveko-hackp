import { createFileRoute, Link } from "@tanstack/react-router";
import { AppShell, Panel, Stat, StatusPill } from "@/components/app-shell";
import {
  AlertTriangle, ArrowUpRight, ChevronRight, Cpu, FileImage, MessageSquare,
  Play, Sparkles, TrendingUp, Users, Video, MapPin
} from "lucide-react";

export const Route = createFileRoute("/command")({ component: Command });

function Command() {
  return (
    <AppShell title="Command Center" subtitle="Real-time investigation surface" right={
      <button className="hidden md:inline-flex items-center gap-2 rounded-md bg-gradient-to-r from-primary to-cyan px-3 py-1.5 text-xs font-medium text-primary-foreground shadow-glow">
        <Play className="h-3.5 w-3.5" /> Resume investigation
      </button>
    }>
      {/* Stats */}
      <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
        <Stat label="ACTIVE CASES" value="24" delta="+3 this week" tone="primary" />
        <Stat label="HIGH-RISK ALERTS" value="7" delta="+2 last 24h" tone="danger" />
        <Stat label="EVIDENCE PROCESSED" value="482k" delta="+18% vs last" tone="cyan" />
        <Stat label="TWIN CONFIDENCE" value="94.6%" delta="Stable" tone="emerald" />
      </div>

      <div className="mt-4 grid grid-cols-12 gap-4">
        {/* Twin preview */}
        <Panel className="col-span-12 xl:col-span-8" title="Investigation Twin · Preview" subtitle="Case A-2049-KP · 1,204 entities · 8,301 relationships"
          actions={<Link to="/twin" className="mono inline-flex items-center gap-1 text-[11px] text-primary hover:underline">OPEN TWIN <ChevronRight className="h-3 w-3" /></Link>}>
          <TwinPreview />
        </Panel>

        {/* AI recommendations */}
        <Panel className="col-span-12 xl:col-span-4" title="AI Recommendations" subtitle="Explainable, evidence-cited"
          actions={<span className="mono text-[10px] tracking-widest text-emerald">HITL ENABLED</span>}>
          <ul className="space-y-3">
            {[
              { t: "Correlate device IMEI 353… with alias 'nyx_09' across 3 chats", c: 92, tone: "primary" },
              { t: "Re-scan 42 images from Cloud-Backup-14 for hidden EXIF", c: 87, tone: "cyan" },
              { t: "Elevate risk on Node #P-014 — 4 new corroborations", c: 78, tone: "danger" },
              { t: "Suggested subpoena: carrier metadata window 03/12–03/19", c: 71, tone: "amber" },
            ].map((r, i) => (
              <li key={i} className="glass rounded-xl border border-hairline p-3">
                <div className="flex items-start gap-2.5">
                  <Sparkles className="mt-0.5 h-4 w-4 text-primary shrink-0" />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm leading-snug">{r.t}</div>
                    <div className="mt-2 flex items-center gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                        <div className={`h-full bg-${r.tone}`} style={{ width: `${r.c}%` }} />
                      </div>
                      <span className="mono text-[10px] text-muted-foreground">{r.c}% conf.</span>
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Panel>

        {/* Risk heatmap */}
        <Panel className="col-span-12 lg:col-span-6" title="Risk Heatmap" subtitle="Last 30 days · by entity cluster">
          <Heatmap />
          <div className="mt-3 flex items-center justify-between text-[11px] text-muted-foreground">
            <div className="flex items-center gap-2 mono">
              <span className="h-2 w-4 rounded-sm bg-surface-2" /> low
              <span className="h-2 w-4 rounded-sm bg-primary/50" /> med
              <span className="h-2 w-4 rounded-sm bg-amber/70" /> high
              <span className="h-2 w-4 rounded-sm bg-danger" /> critical
            </div>
            <span className="mono">7 clusters · 24 spikes</span>
          </div>
        </Panel>

        {/* Case progress */}
        <Panel className="col-span-12 lg:col-span-6" title="Investigation Progress" subtitle="Active workload across cases">
          <div className="space-y-3">
            {[
              { c: "A-2049-KP", p: 78, tone: "primary", label: "Twin · Timeline complete" },
              { c: "A-2051-KP", p: 46, tone: "cyan", label: "OCR · Face detection queued" },
              { c: "A-2044-KP", p: 92, tone: "emerald", label: "Report draft ready" },
              { c: "A-2039-KP", p: 31, tone: "amber", label: "Ingesting device backup" },
              { c: "A-2028-KP", p: 12, tone: "danger", label: "Awaiting warrant" },
            ].map((r) => (
              <div key={r.c} className="grid grid-cols-[100px_1fr_120px] items-center gap-3">
                <span className="mono text-[11px] text-muted-foreground">{r.c}</span>
                <div className="h-2 overflow-hidden rounded-full bg-surface-2">
                  <div className={`h-full bg-${r.tone}`} style={{ width: `${r.p}%` }} />
                </div>
                <span className="truncate text-[11px] text-muted-foreground">{r.label}</span>
              </div>
            ))}
          </div>
        </Panel>

        {/* Recent evidence */}
        <Panel className="col-span-12 lg:col-span-7" title="Recent Evidence" subtitle="Cross-source, deduplicated">
          <div className="grid grid-cols-2 gap-3 md:grid-cols-3">
            {evidence.map((e) => (
              <div key={e.id} className="group glass relative overflow-hidden rounded-xl border border-hairline">
                <div className={`aspect-[4/3] w-full ${e.bg} grid place-items-center`}>
                  <e.Icon className="h-8 w-8 text-foreground/70" />
                  <span className={`absolute right-2 top-2 mono rounded-md border border-hairline bg-background/70 px-1.5 py-0.5 text-[9px] tracking-widest`}>
                    {e.type}
                  </span>
                </div>
                <div className="p-3">
                  <div className="truncate text-xs font-medium">{e.name}</div>
                  <div className="mono mt-0.5 flex items-center justify-between text-[10px] text-muted-foreground">
                    <span>{e.time}</span>
                    <span className={`rounded px-1 py-0.5 ${e.riskColor}`}>{e.risk}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Panel>

        {/* Timeline summary + Activity */}
        <div className="col-span-12 lg:col-span-5 flex flex-col gap-4">
          <Panel title="Timeline Summary" subtitle="Key events · past 72 h"
            actions={<Link to="/timeline" className="mono text-[11px] text-primary">OPEN</Link>}>
            <ol className="relative space-y-3 pl-4">
              <span className="absolute left-1.5 top-1 bottom-1 w-px bg-hairline" />
              {[
                { t: "02:14", d: "IMEI 353… pinged tower T-77", tone: "primary" },
                { t: "05:41", d: "Deepfake match on IMG_2049.jpg (0.91)", tone: "danger" },
                { t: "11:08", d: "New alias linked: 'nyx_09' → 'k.vega'", tone: "cyan" },
                { t: "17:22", d: "Evidence #E-1180 hashed to case DNA", tone: "emerald" },
              ].map((e, i) => (
                <li key={i} className="relative">
                  <span className={`absolute -left-2.5 top-1.5 h-2 w-2 rounded-full bg-${e.tone} ring-4 ring-background`} />
                  <div className="mono text-[10px] text-muted-foreground">{e.t}</div>
                  <div className="text-sm">{e.d}</div>
                </li>
              ))}
            </ol>
          </Panel>
          <Panel title="Activity" subtitle="Team & agents">
            <ul className="space-y-2.5 text-sm">
              {[
                { who: "Agent Kestrel", act: "completed OCR on 812 pages", tone: "primary", icon: Cpu },
                { who: "Det. Aksoy", act: "annotated 12 frames on video E-441", tone: "cyan", icon: Video },
                { who: "AI Copilot", act: "generated hypothesis H-08 (0.83)", tone: "emerald", icon: Sparkles },
                { who: "Analyst Roe", act: "flagged 3 messages for review", tone: "amber", icon: MessageSquare },
              ].map((a, i) => (
                <li key={i} className="flex items-center gap-3">
                  <span className={`grid h-8 w-8 place-items-center rounded-lg bg-${a.tone}/15 text-${a.tone}`}>
                    <a.icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm"><span className="font-medium">{a.who}</span> <span className="text-muted-foreground">{a.act}</span></div>
                    <div className="mono text-[10px] text-muted-foreground">just now</div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}

const evidence = [
  { id: 1, name: "IMG_2049.jpg", type: "IMAGE", time: "12:04", risk: "HIGH", riskColor: "bg-danger/20 text-danger", bg: "bg-gradient-to-br from-primary/25 to-cyan/10", Icon: FileImage },
  { id: 2, name: "VID_ballpark.mp4", type: "VIDEO", time: "09:22", risk: "MED", riskColor: "bg-amber/20 text-amber", bg: "bg-gradient-to-br from-cyan/25 to-emerald/10", Icon: Video },
  { id: 3, name: "chat_wa_export.zip", type: "CHAT", time: "08:11", risk: "HIGH", riskColor: "bg-danger/20 text-danger", bg: "bg-gradient-to-br from-danger/25 to-amber/10", Icon: MessageSquare },
  { id: 4, name: "gps_trace_0312.csv", type: "GEO", time: "07:44", risk: "LOW", riskColor: "bg-emerald/20 text-emerald", bg: "bg-gradient-to-br from-emerald/25 to-primary/10", Icon: MapPin },
  { id: 5, name: "device_backup_ph01", type: "DEV", time: "06:12", risk: "MED", riskColor: "bg-amber/20 text-amber", bg: "bg-gradient-to-br from-cyan/25 to-primary/10", Icon: Cpu },
  { id: 6, name: "cluster_faces.json", type: "AI", time: "05:58", risk: "HIGH", riskColor: "bg-danger/20 text-danger", bg: "bg-gradient-to-br from-primary/25 to-danger/10", Icon: Users },
];

function TwinPreview() {
  return (
    <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-hairline bg-[radial-gradient(circle_at_30%_20%,oklch(0.68_0.16_245_/_0.18),transparent_50%),radial-gradient(circle_at_70%_80%,oklch(0.76_0.16_165_/_0.14),transparent_50%)]">
      <div className="absolute inset-0 dot-bg opacity-60" />
      <svg viewBox="0 0 800 450" className="absolute inset-0 h-full w-full">
        <defs>
          <linearGradient id="edge" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.68 0.16 245)" stopOpacity="0.9" />
            <stop offset="100%" stopColor="oklch(0.82 0.14 210)" stopOpacity="0.5" />
          </linearGradient>
          <linearGradient id="edge2" x1="0" x2="1">
            <stop offset="0%" stopColor="oklch(0.76 0.16 165)" stopOpacity="0.8" />
            <stop offset="100%" stopColor="oklch(0.68 0.16 245)" stopOpacity="0.4" />
          </linearGradient>
        </defs>
        {edges.map((e, i) => (
          <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke={i % 2 ? "url(#edge2)" : "url(#edge)"} strokeWidth={e.w ?? 1.2} className="animate-flow" opacity="0.85" />
        ))}
        {nodes.map((n, i) => (
          <g key={i} transform={`translate(${n.x} ${n.y})`}>
            <circle r={n.r + 6} fill={n.color} opacity="0.15" />
            <circle r={n.r} fill={n.color} />
            <circle r={n.r} fill="none" stroke="white" strokeOpacity="0.25" />
            <text y={n.r + 14} textAnchor="middle" fill="oklch(0.86 0.01 250)" fontSize="10" fontFamily="Inter">{n.label}</text>
          </g>
        ))}
      </svg>
      <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
        <StatusPill dot="emerald" label="Twin synced 2s ago" />
        <StatusPill dot="cyan" label="1,204 entities" />
        <StatusPill dot="amber" label="7 anomalies" />
      </div>
      <div className="absolute bottom-3 right-3 flex items-center gap-2">
        <button className="glass rounded-md px-2.5 py-1.5 text-xs">Filter</button>
        <button className="glass rounded-md px-2.5 py-1.5 text-xs">Trace path</button>
        <button className="rounded-md bg-primary/90 px-2.5 py-1.5 text-xs font-medium text-primary-foreground inline-flex items-center gap-1">Expand <ArrowUpRight className="h-3 w-3" /></button>
      </div>
    </div>
  );
}

const nodes = [
  { x: 120, y: 110, r: 22, color: "oklch(0.68 0.16 245)", label: "K. Vega" },
  { x: 320, y: 90,  r: 14, color: "oklch(0.82 0.14 210)", label: "Device 03" },
  { x: 500, y: 140, r: 20, color: "oklch(0.68 0.22 25)",  label: "nyx_09" },
  { x: 660, y: 90,  r: 12, color: "oklch(0.76 0.16 165)", label: "Cloud A" },
  { x: 240, y: 260, r: 16, color: "oklch(0.82 0.15 82)",  label: "Loc T-77" },
  { x: 430, y: 300, r: 18, color: "oklch(0.68 0.16 245)", label: "Chat #14" },
  { x: 620, y: 260, r: 14, color: "oklch(0.82 0.14 210)", label: "Vehicle B" },
  { x: 150, y: 370, r: 12, color: "oklch(0.76 0.16 165)", label: "Wallet" },
  { x: 380, y: 380, r: 14, color: "oklch(0.68 0.22 25)",  label: "Alias" },
  { x: 720, y: 380, r: 12, color: "oklch(0.82 0.15 82)",  label: "Session" },
];
const edges = [
  { x1: 120, y1: 110, x2: 320, y2: 90, w: 1.6 },
  { x1: 320, y1: 90, x2: 500, y2: 140 },
  { x1: 500, y1: 140, x2: 660, y2: 90 },
  { x1: 120, y1: 110, x2: 240, y2: 260 },
  { x1: 240, y1: 260, x2: 430, y2: 300, w: 1.8 },
  { x1: 430, y1: 300, x2: 500, y2: 140 },
  { x1: 430, y1: 300, x2: 620, y2: 260 },
  { x1: 620, y1: 260, x2: 660, y2: 90 },
  { x1: 240, y1: 260, x2: 150, y2: 370 },
  { x1: 430, y1: 300, x2: 380, y2: 380, w: 1.4 },
  { x1: 620, y1: 260, x2: 720, y2: 380 },
  { x1: 380, y1: 380, x2: 720, y2: 380 },
];

function Heatmap() {
  const rows = 7, cols = 24;
  const data = Array.from({ length: rows * cols }, (_, i) => {
    const r = (Math.sin(i * 0.6) + Math.cos(i * 0.3) + 2) / 4;
    return r + (i % 17 === 0 ? 0.4 : 0);
  });
  const color = (v: number) => {
    if (v > 0.85) return "bg-danger";
    if (v > 0.65) return "bg-amber/80";
    if (v > 0.4) return "bg-primary/60";
    if (v > 0.2) return "bg-primary/30";
    return "bg-surface-2";
  };
  return (
    <div className="grid gap-1" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
      {data.map((v, i) => (
        <div key={i} className={`h-5 rounded-sm ${color(v)}`} title={v.toFixed(2)} />
      ))}
    </div>
  );
}
