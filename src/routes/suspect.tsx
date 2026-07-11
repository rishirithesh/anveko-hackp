import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { AlertTriangle, MapPin, MessageSquare, Phone, ShieldAlert, User } from "lucide-react";

export const Route = createFileRoute("/suspect")({ component: Suspect });

function Suspect() {
  return (
    <AppShell title="Suspect Intelligence Profile" subtitle="Subject · K. Vega · A-2049-KP">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-8" title="Behavioral profile" subtitle="AI-synthesized from 482,014 artifacts">
          <div className="flex items-start gap-5">
            <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-cyan grid place-items-center text-3xl font-semibold text-primary-foreground">
              KV
              <span className="absolute inset-0 ring-1 ring-white/20 rounded-2xl" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-2xl font-semibold tracking-tight">K. Vega</h2>
                <span className="mono rounded-md bg-danger/20 px-2 py-0.5 text-[10px] font-medium text-danger">RISK 94</span>
                <span className="mono rounded-md bg-primary/15 px-2 py-0.5 text-[10px] text-primary">CONFIDENCE 0.92</span>
              </div>
              <div className="mono mt-1 text-[11px] tracking-widest text-muted-foreground">ALIASES · nyx_09 · k.vega · vegK · kv-2019</div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                Highly connected node acting as coordinator across two chat clusters. Communication patterns show
                escalation on weekends, geo-fenced activity around T-77 (warehouse) and L-2 (cafe). Uses two devices
                interchangeably; frequently deletes messages within 24h. Financial flows link to a single wallet with
                inbound transfers from three unknown parties.
              </p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
              { k: "Devices", v: "3" }, { k: "Chats", v: "14" }, { k: "Locations", v: "22" }, { k: "Contacts", v: "68" }
            ].map(s => (
              <div key={s.k} className="glass rounded-xl p-3">
                <div className="mono text-[10px] tracking-widest text-muted-foreground">{s.k.toUpperCase()}</div>
                <div className="mt-1 text-2xl font-semibold">{s.v}</div>
              </div>
            ))}
          </div>

          <div className="mt-5">
            <div className="mono mb-2 text-[10px] tracking-widest text-muted-foreground">MOVEMENT MAP · MARCH 12</div>
            <div className="relative h-56 overflow-hidden rounded-xl border border-hairline bg-[radial-gradient(circle_at_30%_50%,oklch(0.68_0.16_245_/_0.18),transparent_60%)]">
              <div className="absolute inset-0 grid-bg opacity-40" />
              <svg viewBox="0 0 800 300" className="absolute inset-0 h-full w-full">
                <path d="M40,220 C160,180 220,80 360,120 S560,260 760,60" fill="none" stroke="oklch(0.68 0.16 245)" strokeWidth="2" className="animate-flow" />
                {[
                  { x: 40, y: 220, l: "05:12 · Home", c: "oklch(0.76 0.16 165)" },
                  { x: 260, y: 130, l: "06:14 · T-77", c: "oklch(0.68 0.22 25)" },
                  { x: 480, y: 200, l: "09:38 · Idle 34m", c: "oklch(0.82 0.15 82)" },
                  { x: 660, y: 100, l: "11:02 · Cafe Elm", c: "oklch(0.82 0.14 210)" },
                ].map((p, i) => (
                  <g key={i} transform={`translate(${p.x} ${p.y})`}>
                    <circle r="10" fill={p.c} opacity="0.25" />
                    <circle r="5" fill={p.c} />
                    <text y="-10" textAnchor="middle" fill="oklch(0.9 0.01 250)" fontSize="10" fontFamily="Inter">{p.l}</text>
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </Panel>

        <div className="col-span-12 xl:col-span-4 flex flex-col gap-4">
          <Panel title="Threat indicators">
            <ul className="space-y-2 text-sm">
              {[
                { i: ShieldAlert, t: "Deepfake distribution", n: "12 confirmed", tone: "danger" },
                { i: MessageSquare, t: "Coordinated messaging", n: "cluster of 6", tone: "amber" },
                { i: MapPin, t: "Geo pattern anomaly", n: "T-77 recurring", tone: "primary" },
                { i: Phone, t: "Burner rotation", n: "3 devices / 90d", tone: "cyan" },
                { i: User, t: "Cross-case link", n: "A-2044-KP overlap", tone: "emerald" },
              ].map((r) => (
                <li key={r.t} className="glass flex items-center gap-3 rounded-lg border border-hairline p-2.5">
                  <span className={`grid h-8 w-8 place-items-center rounded-lg bg-${r.tone}/15 text-${r.tone}`}><r.i className="h-4 w-4" /></span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm">{r.t}</div>
                    <div className="mono text-[10px] text-muted-foreground">{r.n}</div>
                  </div>
                  <AlertTriangle className={`h-4 w-4 text-${r.tone}`} />
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Associates" subtitle="Ordered by connection weight">
            <ul className="space-y-2 text-sm">
              {[
                { n: "Alias 'nyx_09'", w: 92 }, { n: "R. Ito", w: 61 }, { n: "J. Marín", w: 44 }, { n: "Unknown #14", w: 33 }
              ].map(a => (
                <li key={a.n}>
                  <div className="flex items-center justify-between">
                    <span>{a.n}</span>
                    <span className="mono text-[11px] text-muted-foreground">{a.w}</span>
                  </div>
                  <div className="mt-1 h-1.5 overflow-hidden rounded-full bg-surface-2">
                    <div className="h-full bg-primary" style={{ width: `${a.w}%` }} />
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
