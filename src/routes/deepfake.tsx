import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { ShieldAlert, Waves, Layers, Wand2 } from "lucide-react";

export const Route = createFileRoute("/deepfake")({ component: Deepfake });

function Deepfake() {
  return (
    <AppShell title="Deepfake & Synthetic Media Lab" subtitle="Multi-model authenticity analysis">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-4" title="Authenticity score" subtitle="Blended across 4 detectors">
          <div className="relative mx-auto grid h-56 w-56 place-items-center">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle cx="60" cy="60" r="52" stroke="oklch(1 0 0 / 8%)" strokeWidth="10" fill="none" />
              <circle cx="60" cy="60" r="52" stroke="url(#df)" strokeWidth="10" fill="none"
                      strokeLinecap="round"
                      strokeDasharray={`${0.18 * 2 * Math.PI * 52} ${2 * Math.PI * 52}`} />
              <defs>
                <linearGradient id="df" x1="0" x2="1"><stop offset="0%" stopColor="oklch(0.68 0.22 25)" /><stop offset="100%" stopColor="oklch(0.82 0.15 82)" /></linearGradient>
              </defs>
            </svg>
            <div className="absolute grid place-items-center">
              <div className="mono text-[10px] tracking-widest text-muted-foreground">SYNTHETIC PROB</div>
              <div className="text-5xl font-semibold text-danger">0.91</div>
              <div className="mono text-[10px] tracking-widest text-muted-foreground">CONFIDENCE 0.94</div>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-2 text-center text-xs">
            {[
              { k: "df-detect-v4", v: 0.93 },
              { k: "faceclip-v3", v: 0.88 },
              { k: "codec-fp-v1", v: 0.90 },
              { k: "phys-consist-v2", v: 0.85 },
            ].map(m => (
              <div key={m.k} className="glass rounded-lg border border-hairline p-2">
                <div className="mono text-[10px] text-muted-foreground">{m.k}</div>
                <div className="text-danger font-semibold">{m.v.toFixed(2)}</div>
              </div>
            ))}
          </div>
        </Panel>

        <Panel className="col-span-12 xl:col-span-8" title="Manipulation heatmap" subtitle="Warmer = more likely tampered"
          actions={<span className="mono text-[10px] tracking-widest text-danger">TAMPERED</span>}>
          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-xl border border-hairline"
               style={{ background: "linear-gradient(135deg, oklch(0.22 0.03 250), oklch(0.16 0.02 250))" }}>
            <div className="absolute inset-0 dot-bg opacity-40" />
            {/* Heat blobs */}
            <div className="absolute left-[24%] top-[30%] h-40 w-40 rounded-full bg-danger blur-3xl opacity-70" />
            <div className="absolute left-[54%] top-[40%] h-28 w-28 rounded-full bg-amber blur-3xl opacity-60" />
            <div className="absolute left-[38%] top-[62%] h-24 w-24 rounded-full bg-primary blur-3xl opacity-40" />
            {/* Comparison split */}
            <div className="absolute inset-y-0 left-1/2 w-px bg-white/20" />
            <span className="absolute left-3 top-3 mono glass rounded px-2 py-0.5 text-[10px]">ORIGINAL</span>
            <span className="absolute right-3 top-3 mono glass rounded px-2 py-0.5 text-[10px] text-danger">SYNTHESIZED</span>
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3">
            {[
              { i: Wand2, t: "Editing pipeline", n: "Face swap · v-diff v2 → smoothing", tone: "danger" },
              { i: Layers, t: "Compression history", n: "JPEG 95 → JPEG 88 (recompressed)", tone: "amber" },
              { i: Waves, t: "Physical consistency", n: "Lighting mismatch on cheek plane", tone: "primary" },
            ].map(r => (
              <div key={r.t} className="glass rounded-xl border border-hairline p-3">
                <r.i className={`h-4 w-4 text-${r.tone}`} />
                <div className="mt-2 text-sm font-medium">{r.t}</div>
                <div className="mono text-[11px] text-muted-foreground">{r.n}</div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex items-start gap-3 rounded-xl border border-danger/40 bg-danger/10 p-3">
            <ShieldAlert className="h-4 w-4 text-danger" />
            <div className="text-sm">
              <div className="font-medium text-danger">Recommendation</div>
              <div className="text-muted-foreground">Preserve original bytes, do not distribute rendered previews. Escalate to Forensic Media Unit for court-admissible confirmation.</div>
            </div>
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
