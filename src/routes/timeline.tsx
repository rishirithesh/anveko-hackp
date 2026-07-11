import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { Camera, MessageSquare, MapPin, Phone, Globe, Upload, Video, Filter, Search } from "lucide-react";

export const Route = createFileRoute("/timeline")({ component: TimelinePage });

const swim = [
  { id: "photo", label: "Photos", tone: "primary", icon: Camera, events: [{ t: 8, d: "IMG_2049 · geo T-77" }, { t: 14, d: "Cluster face #33" }, { t: 22, d: "Deepfake match" }] },
  { id: "chat", label: "Chats", tone: "cyan", icon: MessageSquare, events: [{ t: 5, d: "TG · nyx_09 online" }, { t: 12, d: "WA · coord msg" }, { t: 19, d: "24 msgs deleted" }] },
  { id: "video", label: "Videos", tone: "cyan", icon: Video, events: [{ t: 10, d: "CCTV van 8H-421" }, { t: 21, d: "VID_ball extract" }] },
  { id: "geo", label: "GPS", tone: "amber", icon: MapPin, events: [{ t: 6, d: "Tower T-77 ping" }, { t: 11, d: "Path to L-2" }, { t: 20, d: "Idle 34m" }] },
  { id: "calls", label: "Calls", tone: "emerald", icon: Phone, events: [{ t: 9, d: "42s call → +34…" }, { t: 15, d: "Missed" }] },
  { id: "web", label: "Browser", tone: "primary", icon: Globe, events: [{ t: 7, d: "Onion .onion route" }, { t: 16, d: "Marketplace visit" }] },
  { id: "up", label: "Uploads", tone: "emerald", icon: Upload, events: [{ t: 4, d: "Cloud A sync" }, { t: 18, d: "Backup Batch 14" }] },
];

function TimelinePage() {
  const hours = 24;
  return (
    <AppShell title="Timeline Reconstruction" subtitle="Chronologically fused · March 12, 2025">
      <Panel title="Fused chronology" subtitle="Photos, chats, GPS, calls, and browser sessions merged across 6 sources"
        actions={<div className="flex items-center gap-2">
          <button className="glass rounded-md px-2.5 py-1.5 text-xs inline-flex items-center gap-1"><Search className="h-3.5 w-3.5" />Search</button>
          <button className="glass rounded-md px-2.5 py-1.5 text-xs inline-flex items-center gap-1"><Filter className="h-3.5 w-3.5" />Filter</button>
          <div className="mono text-[10px] tracking-widest text-muted-foreground">ZOOM 1H · 24H · 7D · 30D</div>
        </div>}>
        <div className="grid grid-cols-[140px_1fr] gap-3">
          <div className="pt-8">
            {swim.map(s => (
              <div key={s.id} className="mb-3 flex items-center gap-2 h-16">
                <span className={`grid h-8 w-8 place-items-center rounded-lg bg-${s.tone}/15 text-${s.tone}`}><s.icon className="h-4 w-4" /></span>
                <div>
                  <div className="text-sm font-medium">{s.label}</div>
                  <div className="mono text-[10px] text-muted-foreground">{s.events.length} events</div>
                </div>
              </div>
            ))}
          </div>

          <div className="relative overflow-x-auto">
            {/* Ruler */}
            <div className="mono sticky top-0 z-10 grid text-[10px] text-muted-foreground" style={{ gridTemplateColumns: `repeat(${hours}, minmax(50px, 1fr))` }}>
              {Array.from({ length: hours }, (_, i) => (
                <div key={i} className="border-l border-hairline px-2 py-1">{String(i).padStart(2, "0")}:00</div>
              ))}
            </div>

            {swim.map((s, si) => (
              <div key={s.id} className="relative mb-3 h-16 rounded-xl border border-hairline bg-surface/40">
                <div className="absolute inset-0 grid" style={{ gridTemplateColumns: `repeat(${hours}, minmax(50px, 1fr))` }}>
                  {Array.from({ length: hours }, (_, i) => <div key={i} className="border-l border-hairline/50" />)}
                </div>
                {s.events.map((e, i) => {
                  const left = (e.t / hours) * 100;
                  return (
                    <div key={i} className={`group absolute top-1/2 -translate-y-1/2 rounded-lg border border-${s.tone}/40 bg-${s.tone}/15 px-2.5 py-1.5 text-[11px] shadow-glow cursor-pointer hover:bg-${s.tone}/25`}
                         style={{ left: `${left}%` }}>
                      <div className="mono text-[9px] text-muted-foreground">{String(e.t).padStart(2, "0")}:{String((si * 7) % 60).padStart(2, "0")}</div>
                      <div className="whitespace-nowrap">{e.d}</div>
                    </div>
                  );
                })}
              </div>
            ))}

            {/* Playhead */}
            <div className="pointer-events-none absolute inset-y-6 left-[42%] w-px bg-primary shadow-glow" />
            <div className="pointer-events-none absolute top-6 left-[42%] -translate-x-1/2 mono rounded-md bg-primary px-2 py-0.5 text-[10px] font-medium text-primary-foreground">10:12 · NOW</div>
          </div>
        </div>
      </Panel>
    </AppShell>
  );
}
