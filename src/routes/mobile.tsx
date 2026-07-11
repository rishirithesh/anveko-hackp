import { createFileRoute } from "@tanstack/react-router";
import { AppShell, BrandMark, Panel } from "@/components/app-shell";
import type { ReactNode } from "react";
import {
  AlertTriangle, ArrowRight, Battery, Camera, ChevronRight, Cloud, CloudUpload, Fingerprint,
  Folder, Grid3x3, MapPin, Mic, Play, ScanFace, Search, Settings, Signal, Sparkles, Upload, User, Video, Wifi
} from "lucide-react";

export const Route = createFileRoute("/mobile")({ component: Mobile });

function Mobile() {
  return (
    <AppShell title="Field Companion" subtitle="iOS · Android · offline-capable">
      <Panel title="Companion mobile application" subtitle="Alerts, capture, and secure sync for field investigators">
        <div className="scrollbar-thin overflow-x-auto">
          <div className="flex gap-6 py-2" style={{ width: "max-content" }}>
            <Phone title="1 · Splash">
              <div className="flex h-full flex-col items-center justify-center gap-4">
                <BrandMark size={64} />
                <div className="text-lg font-semibold tracking-tight">ANVEKO</div>
                <div className="mono text-[10px] tracking-[0.2em] text-muted-foreground">FIELD · v4.2.1</div>
                <div className="mt-6 h-1 w-24 overflow-hidden rounded-full bg-surface-2">
                  <div className="h-full w-2/3 bg-gradient-to-r from-primary to-cyan animate-shimmer" />
                </div>
              </div>
            </Phone>

            <Phone title="2 · Secure Login">
              <SectionTop title="Sign in" />
              <div className="mt-4 space-y-3">
                <MobileField label="AGENCY" value="Unit 12 · CP" />
                <MobileField label="BADGE" value="A-2049-KP" />
                <MobileField label="PIN" value="••••••" />
                <div className="grid grid-cols-2 gap-2">
                  <MobileBtn icon={Fingerprint} label="Touch" tone="primary" />
                  <MobileBtn icon={ScanFace} label="Face" tone="cyan" />
                </div>
                <button className="w-full rounded-xl bg-gradient-to-r from-primary to-cyan py-2.5 text-sm font-medium text-primary-foreground">Enter</button>
              </div>
            </Phone>

            <Phone title="3 · Dashboard">
              <SectionTop title="Field Ops" subtitle="Det. M. Aksoy" />
              <div className="mt-3 grid grid-cols-2 gap-2">
                <MobileStat k="ALERTS" v="3" tone="danger" />
                <MobileStat k="CASES" v="6" tone="primary" />
                <MobileStat k="TASKS" v="12" tone="cyan" />
                <MobileStat k="EVIDENCE" v="41" tone="emerald" />
              </div>
              <div className="mt-3 rounded-xl border border-hairline bg-surface/60 p-3">
                <div className="mono text-[9px] tracking-widest text-emerald">TWIN · SYNCED</div>
                <div className="mt-1 text-sm">Case A-2049-KP updated</div>
                <div className="mono text-[10px] text-muted-foreground">14 new relationships</div>
              </div>
            </Phone>

            <Phone title="4 · Active Cases">
              <SectionTop title="Cases" />
              <div className="mt-3 space-y-2">
                {[
                  { c: "A-2049-KP", r: 94, t: "danger" }, { c: "A-2051-KP", r: 62, t: "amber" },
                  { c: "A-2044-KP", r: 41, t: "primary" }, { c: "A-2039-KP", r: 22, t: "emerald" },
                ].map(x => (
                  <div key={x.c} className="flex items-center gap-2 rounded-xl border border-hairline bg-surface/60 p-2.5">
                    <span className={`grid h-9 w-9 place-items-center rounded-lg bg-${x.t}/15 text-${x.t}`}><Folder className="h-4 w-4" /></span>
                    <div className="min-w-0 flex-1">
                      <div className="mono text-[10px] text-muted-foreground">{x.c}</div>
                      <div className="text-sm font-medium truncate">Child protection · trafficking</div>
                    </div>
                    <span className={`mono rounded bg-${x.t}/20 px-1.5 py-0.5 text-[10px] text-${x.t}`}>{x.r}</span>
                  </div>
                ))}
              </div>
            </Phone>

            <Phone title="5 · Case Summary">
              <SectionTop title="A-2049-KP" subtitle="Priority · P1" />
              <div className="mt-3 rounded-xl border border-hairline bg-surface/60 p-3">
                <div className="mono text-[10px] text-muted-foreground">SUBJECT</div>
                <div className="text-base font-semibold">K. Vega</div>
                <div className="mono mt-1 text-[10px] text-danger">RISK 94 · CONF 0.92</div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[{ k: "EVID", v: "482k" }, { k: "TWIN", v: "1.2k" }, { k: "AGENTS", v: "14" }].map(s => (
                  <div key={s.k} className="glass rounded-lg p-2"><div className="mono text-[9px] text-muted-foreground">{s.k}</div><div className="text-sm font-semibold">{s.v}</div></div>
                ))}
              </div>
              <div className="mt-3 rounded-xl border border-danger/40 bg-danger/10 p-3">
                <div className="mono text-[9px] tracking-widest text-danger">ACTION REQUIRED</div>
                <div className="text-sm">2 contradictions flagged for review</div>
              </div>
            </Phone>

            <Phone title="6 · Capture Photo">
              <div className="relative -mx-4 -mt-4 h-64 overflow-hidden rounded-b-3xl bg-gradient-to-br from-primary/40 to-cyan/20">
                <div className="absolute inset-0 grid-bg opacity-30" />
                <div className="absolute left-1/2 top-1/2 h-40 w-32 -translate-x-1/2 -translate-y-1/2 rounded-2xl border-2 border-white/70" />
                <div className="mono absolute left-3 top-3 rounded bg-black/40 px-1.5 py-0.5 text-[10px] text-white">EVIDENCE MODE · SEALED</div>
                <div className="mono absolute right-3 top-3 rounded bg-black/40 px-1.5 py-0.5 text-[10px] text-emerald">GPS · FIX</div>
              </div>
              <div className="mt-6 flex items-center justify-around">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><ScanFace className="h-5 w-5" /></div>
                <div className="grid h-16 w-16 place-items-center rounded-full bg-gradient-to-br from-primary to-cyan shadow-glow"><Camera className="h-7 w-7 text-primary-foreground" /></div>
                <div className="grid h-10 w-10 place-items-center rounded-full bg-surface-2"><Grid3x3 className="h-5 w-5" /></div>
              </div>
              <div className="mono mt-3 text-center text-[10px] text-muted-foreground">Auto-hashed · Sealed to A-2049-KP</div>
            </Phone>

            <Phone title="7 · Capture Video">
              <div className="relative -mx-4 -mt-4 h-64 overflow-hidden rounded-b-3xl bg-gradient-to-br from-danger/40 to-amber/20">
                <div className="absolute inset-0 dot-bg opacity-40" />
                <div className="mono absolute left-3 top-3 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-danger inline-flex items-center gap-1"><span className="h-1.5 w-1.5 rounded-full bg-danger animate-pulse-ring" /> REC · 00:42</div>
                <div className="mono absolute right-3 top-3 rounded bg-black/50 px-1.5 py-0.5 text-[10px] text-white">4K · 60fps</div>
              </div>
              <div className="mt-6 flex items-center justify-around">
                <div className="mono text-[11px]">1x</div>
                <div className="grid h-16 w-16 place-items-center rounded-full bg-danger shadow-[0_0_40px_-6px_oklch(0.68_0.22_25_/_0.7)]"><span className="h-6 w-6 rounded-sm bg-white" /></div>
                <div className="mono text-[11px]">Mute</div>
              </div>
            </Phone>

            <Phone title="8 · Audio Recording">
              <SectionTop title="Interview" subtitle="witness · R. Ito" />
              <div className="mt-4 flex items-center justify-center">
                <div className="relative grid h-32 w-32 place-items-center rounded-full bg-gradient-to-br from-primary/25 to-cyan/10">
                  <span className="absolute inset-0 rounded-full animate-pulse-ring" />
                  <Mic className="h-10 w-10 text-primary" />
                </div>
              </div>
              <div className="mono mt-3 text-center text-2xl">04:12</div>
              <div className="mt-3 grid grid-cols-9 items-end gap-1 h-14">
                {Array.from({ length: 27 }, (_, i) => (
                  <div key={i} className="rounded-sm bg-primary/70" style={{ height: `${20 + Math.abs(Math.sin(i * 0.6)) * 60}%` }} />
                ))}
              </div>
              <div className="mono mt-2 text-center text-[10px] text-emerald">Live transcript · 98% accuracy</div>
            </Phone>

            <Phone title="9 · Upload Evidence">
              <SectionTop title="Upload" />
              <div className="mt-3 rounded-xl border border-dashed border-primary/40 bg-surface/60 p-6 text-center">
                <CloudUpload className="mx-auto h-8 w-8 text-primary" />
                <div className="mt-2 text-sm">Drop or select</div>
                <div className="mono text-[10px] text-muted-foreground">chain-of-custody preserved</div>
              </div>
              <div className="mt-3 space-y-2">
                {[
                  { n: "IMG_2049.HEIC", p: 100, t: "emerald" },
                  { n: "VID_ball.mp4", p: 62, t: "primary" },
                  { n: "audio_r_ito.m4a", p: 41, t: "cyan" },
                ].map(f => (
                  <div key={f.n} className="rounded-lg border border-hairline bg-surface/60 p-2">
                    <div className="mono flex items-center justify-between text-[11px]"><span>{f.n}</span><span>{f.p}%</span></div>
                    <div className="mt-1 h-1 rounded-full bg-surface-2 overflow-hidden"><div className={`h-full bg-${f.t}`} style={{ width: `${f.p}%` }} /></div>
                  </div>
                ))}
              </div>
            </Phone>

            <Phone title="10 · AI Processing">
              <SectionTop title="Processing" subtitle="A-2049-KP" />
              <div className="mt-3 space-y-2">
                {[
                  { k: "OCR", p: 100, t: "emerald" }, { k: "Faces", p: 82, t: "primary" },
                  { k: "Objects", p: 64, t: "cyan" }, { k: "Deepfake", p: 41, t: "danger" },
                  { k: "Graph fuse", p: 22, t: "amber" },
                ].map(s => (
                  <div key={s.k} className="rounded-lg border border-hairline bg-surface/60 p-2">
                    <div className="mono flex items-center justify-between text-[11px]"><span>{s.k}</span><span>{s.p}%</span></div>
                    <div className={`mt-1 h-1 rounded-full bg-surface-2 overflow-hidden`}><div className={`h-full bg-${s.t} ${s.p < 100 ? "animate-shimmer" : ""}`} style={{ width: `${s.p}%` }} /></div>
                  </div>
                ))}
              </div>
            </Phone>

            <Phone title="11 · High Priority">
              <SectionTop title="Alerts" />
              <div className="mt-3 space-y-2">
                {[
                  { t: "Deepfake match · IMG_2049", n: "0.91 confidence", tone: "danger" },
                  { t: "Geo anomaly · T-77", n: "3 pings in 20m", tone: "amber" },
                  { t: "New cross-case link", n: "A-2044-KP overlap", tone: "primary" },
                ].map((a, i) => (
                  <div key={i} className={`rounded-xl border border-${a.tone}/40 bg-${a.tone}/10 p-3`}>
                    <div className="flex items-center gap-2">
                      <AlertTriangle className={`h-4 w-4 text-${a.tone}`} />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm">{a.t}</div>
                        <div className="mono text-[10px] text-muted-foreground">{a.n}</div>
                      </div>
                      <ChevronRight className="h-4 w-4 text-muted-foreground" />
                    </div>
                  </div>
                ))}
              </div>
            </Phone>

            <Phone title="12 · Suspect Summary">
              <div className="flex items-center gap-3">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-primary to-cyan text-primary-foreground text-lg font-semibold">KV</div>
                <div>
                  <div className="text-base font-semibold">K. Vega</div>
                  <div className="mono text-[10px] text-danger">RISK 94 · CONF 0.92</div>
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">Coordinator across two chat clusters; recurrent geo pattern at T-77; wallet 0x9c… links to 3 unknown parties.</p>
              <div className="mt-3 grid grid-cols-4 gap-2 text-center">
                {[{k:"DEV",v:"3"},{k:"CHAT",v:"14"},{k:"LOC",v:"22"},{k:"CTC",v:"68"}].map(s=>(
                  <div key={s.k} className="glass rounded-lg p-2"><div className="mono text-[9px] text-muted-foreground">{s.k}</div><div className="text-sm font-semibold">{s.v}</div></div>
                ))}
              </div>
              <button className="mt-4 w-full rounded-xl bg-primary/90 py-2 text-xs font-medium text-primary-foreground inline-flex items-center justify-center gap-1">Open full profile <ArrowRight className="h-3.5 w-3.5" /></button>
            </Phone>

            <Phone title="13 · Timeline">
              <SectionTop title="Timeline" subtitle="03/12" />
              <ol className="relative mt-3 space-y-3 pl-4">
                <span className="absolute left-1.5 top-1 bottom-1 w-px bg-hairline" />
                {[
                  { t: "05:12", d: "Home", tone: "emerald" },
                  { t: "06:14", d: "Warehouse T-77", tone: "danger" },
                  { t: "09:38", d: "Idle 34m", tone: "amber" },
                  { t: "11:02", d: "Cafe Elm", tone: "cyan" },
                  { t: "12:04", d: "IMG_2049 captured", tone: "primary" },
                ].map((e, i) => (
                  <li key={i} className="relative">
                    <span className={`absolute -left-2.5 top-1.5 h-2 w-2 rounded-full bg-${e.tone} ring-4 ring-background`} />
                    <div className="mono text-[10px] text-muted-foreground">{e.t}</div>
                    <div className="text-sm">{e.d}</div>
                  </li>
                ))}
              </ol>
            </Phone>

            <Phone title="14 · Twin Lite">
              <SectionTop title="Twin · Lite" />
              <div className="relative mt-3 aspect-square rounded-xl border border-hairline bg-[radial-gradient(circle_at_30%_30%,oklch(0.68_0.16_245_/_0.2),transparent_60%)]">
                <div className="absolute inset-0 dot-bg opacity-40" />
                <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
                  <line x1="100" y1="100" x2="40" y2="60" stroke="oklch(0.68 0.16 245 / 0.7)" className="animate-flow" />
                  <line x1="100" y1="100" x2="160" y2="70" stroke="oklch(0.82 0.14 210 / 0.7)" className="animate-flow" />
                  <line x1="100" y1="100" x2="60" y2="160" stroke="oklch(0.76 0.16 165 / 0.7)" className="animate-flow" />
                  <line x1="100" y1="100" x2="150" y2="160" stroke="oklch(0.68 0.22 25 / 0.7)" className="animate-flow" />
                  {[[100,100,14,"oklch(0.68 0.22 25)"],[40,60,8,"oklch(0.68 0.16 245)"],[160,70,8,"oklch(0.82 0.14 210)"],[60,160,8,"oklch(0.76 0.16 165)"],[150,160,8,"oklch(0.82 0.15 82)"]].map((n,i)=>(
                    <g key={i}><circle cx={n[0]} cy={n[1]} r={(n[2] as number)+4} fill={n[3] as string} opacity=".2"/><circle cx={n[0]} cy={n[1]} r={n[2] as number} fill={n[3] as string}/></g>
                  ))}
                </svg>
              </div>
            </Phone>

            <Phone title="15 · AI Copilot">
              <SectionTop title="Copilot" />
              <div className="mt-3 space-y-2 text-sm">
                <div className="rounded-2xl border border-hairline bg-surface/60 p-3 self-end">Who was at T-77 at 06:14?</div>
                <div className="rounded-2xl border border-primary/30 bg-primary/10 p-3">
                  K. Vega (0.88) and Device 03 pinged tower T-77 at 06:14.
                  <div className="mono mt-1 text-[10px] text-muted-foreground">12 citations · conf 0.86</div>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-xl border border-hairline bg-surface/60 p-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <input className="flex-1 bg-transparent text-xs outline-none" placeholder="Ask anything about this case" />
                <button className="rounded-md bg-primary p-1.5"><Play className="h-3 w-3 text-primary-foreground" /></button>
              </div>
            </Phone>

            <Phone title="16 · Report Preview">
              <SectionTop title="Report" subtitle="A-2049-KP · v3" />
              <div className="mt-3 rounded-xl border border-hairline bg-background/80 p-3 text-[11px]">
                <div className="mono text-[9px] text-muted-foreground">OFFICIAL · LAW ENFORCEMENT ONLY</div>
                <div className="mt-1 text-sm font-semibold">Investigation Report</div>
                <p className="mt-1 text-muted-foreground">Between 03/05–03/12, ANVEKO ingested 482k artifacts and built a twin of 1,204 entities…</p>
                <div className="mt-2 h-1 rounded-full bg-surface-2 overflow-hidden"><div className="h-full w-3/4 bg-primary" /></div>
              </div>
              <button className="mt-3 w-full rounded-xl bg-gradient-to-r from-primary to-cyan py-2 text-xs font-medium text-primary-foreground">Export PDF · DOCX</button>
            </Phone>

            <Phone title="17 · Offline Sync">
              <SectionTop title="Sync" subtitle="Airplane mode" />
              <div className="mt-3 rounded-xl border border-hairline bg-surface/60 p-3">
                <div className="flex items-center gap-2"><Cloud className="h-4 w-4 text-cyan" /><span className="text-sm">Queued for sync</span></div>
                <div className="mono mt-1 text-[10px] text-muted-foreground">14 files · 341 MB</div>
                <div className="mt-2 h-1 rounded-full bg-surface-2 overflow-hidden"><div className="h-full w-2/3 bg-cyan animate-shimmer" /></div>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-2 text-center">
                {[{k:"OFFLINE",v:"OK"},{k:"VAULT",v:"AES"},{k:"KEYS",v:"HSM"}].map(s=>(
                  <div key={s.k} className="glass rounded-lg p-2"><div className="mono text-[9px] text-muted-foreground">{s.k}</div><div className="mono text-xs text-emerald">{s.v}</div></div>
                ))}
              </div>
            </Phone>

            <Phone title="18 · Settings">
              <SectionTop title="Settings" />
              <ul className="mt-3 space-y-1 text-sm">
                {[
                  { i: User, t: "Profile & badge" }, { i: ScanFace, t: "Biometrics" }, { i: MapPin, t: "Location precision" },
                  { i: Cloud, t: "Sync & storage" }, { i: AlertTriangle, t: "Alert preferences" }, { i: Settings, t: "Advanced" },
                ].map(r => (
                  <li key={r.t} className="flex items-center gap-3 rounded-lg border border-hairline bg-surface/60 p-2.5">
                    <r.i className="h-4 w-4 text-muted-foreground" />
                    <span className="flex-1">{r.t}</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </li>
                ))}
              </ul>
            </Phone>
          </div>
        </div>
      </Panel>
    </AppShell>
  );
}

function Phone({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="w-[280px] shrink-0">
      <div className="mono mb-2 text-[10px] tracking-[0.18em] text-muted-foreground">{title}</div>
      <div className="relative h-[580px] w-[280px] rounded-[42px] border border-hairline bg-gradient-to-b from-surface to-background p-3 shadow-panel">
        <div className="absolute left-1/2 top-2 h-5 w-24 -translate-x-1/2 rounded-full bg-black/60" />
        <div className="relative h-full overflow-hidden rounded-[32px] border border-hairline bg-background p-4">
          <StatusBar />
          <div className="mt-2 h-[calc(100%-24px)] overflow-hidden">{children}</div>
        </div>
      </div>
    </div>
  );
}

function StatusBar() {
  return (
    <div className="mono flex items-center justify-between text-[10px] text-muted-foreground">
      <span>9:41</span>
      <span className="flex items-center gap-1"><Signal className="h-3 w-3" /><Wifi className="h-3 w-3" /><Battery className="h-3 w-3" /></span>
    </div>
  );
}
function SectionTop({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="flex items-center justify-between">
      <div>
        <div className="text-base font-semibold tracking-tight">{title}</div>
        {subtitle && <div className="mono text-[10px] text-muted-foreground">{subtitle}</div>}
      </div>
      <button className="grid h-8 w-8 place-items-center rounded-full bg-surface/60 border border-hairline"><Search className="h-3.5 w-3.5" /></button>
    </div>
  );
}
function MobileField({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface/60 px-3 py-2">
      <div className="mono text-[9px] tracking-widest text-muted-foreground">{label}</div>
      <div className="mono text-sm">{value}</div>
    </div>
  );
}
function MobileBtn({ icon: Icon, label, tone }: { icon: typeof Camera; label: string; tone: string }) {
  return (
    <button className={`flex flex-col items-center gap-1 rounded-xl border border-hairline bg-surface/60 py-2 text-${tone}`}>
      <Icon className="h-5 w-5" />
      <span className="text-[10px] text-foreground">{label}</span>
    </button>
  );
}
function MobileStat({ k, v, tone }: { k: string; v: string; tone: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface/60 p-3">
      <div className="mono text-[9px] tracking-widest text-muted-foreground">{k}</div>
      <div className={`mt-1 text-2xl font-semibold text-${tone}`}>{v}</div>
    </div>
  );
}
