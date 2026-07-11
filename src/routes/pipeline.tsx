import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { FileScan, ScanText, AudioLines, Eye, ScanFace, Boxes, MapPin, ShieldAlert, Network, Clock, AlertTriangle, Sparkles, CheckCircle2, Loader2 } from "lucide-react";

export const Route = createFileRoute("/pipeline")({ component: Pipeline });

const steps = [
  { icon: FileScan, label: "Evidence", desc: "482,014 artifacts", tone: "primary", status: "done" },
  { icon: ScanText, label: "OCR", desc: "12.4M pages", tone: "primary", status: "done" },
  { icon: AudioLines, label: "Speech Recognition", desc: "8,220 hours", tone: "cyan", status: "done" },
  { icon: Eye, label: "Computer Vision", desc: "3.1M frames", tone: "cyan", status: "running" },
  { icon: ScanFace, label: "Face Detection", desc: "94,201 faces", tone: "primary", status: "running" },
  { icon: Boxes, label: "Object Detection", desc: "1,204 classes", tone: "amber", status: "running" },
  { icon: MapPin, label: "Metadata Extraction", desc: "EXIF · GPS · Device", tone: "emerald", status: "done" },
  { icon: ShieldAlert, label: "Deepfake Detection", desc: "0.91 confidence avg", tone: "danger", status: "running" },
  { icon: Network, label: "Knowledge Graph", desc: "1,204 entities · 8,301 edges", tone: "primary", status: "running" },
  { icon: Clock, label: "Timeline Reconstruction", desc: "31,904 events", tone: "cyan", status: "running" },
  { icon: AlertTriangle, label: "Risk Scoring", desc: "7 critical · 24 high", tone: "amber", status: "queued" },
  { icon: Sparkles, label: "Investigation Twin", desc: "Living model synced", tone: "emerald", status: "queued" },
];

function Pipeline() {
  return (
    <AppShell title="AI Processing Pipeline" subtitle="Explainable · versioned · auditable">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-8" title="Pipeline"
          subtitle="12 stages · 27 models · 14 agents · Δ 4.2 s p95">
          <div className="relative">
            <ol className="grid gap-2.5">
              {steps.map((s, i) => {
                const StatusIcon = s.status === "done" ? CheckCircle2 : s.status === "running" ? Loader2 : Clock;
                return (
                  <li key={i} className="glass grid grid-cols-[40px_1fr_auto] items-center gap-3 rounded-xl border border-hairline p-3">
                    <span className={`grid h-10 w-10 place-items-center rounded-lg bg-${s.tone}/15 text-${s.tone}`}>
                      <s.icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 text-sm font-medium">
                        <span className="mono text-[10px] text-muted-foreground">STAGE {String(i + 1).padStart(2, "0")}</span>
                        <span>{s.label}</span>
                      </div>
                      <div className="text-xs text-muted-foreground">{s.desc}</div>
                      <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
                        <div className={`h-full bg-${s.tone} ${s.status === "running" ? "animate-shimmer" : ""}`}
                             style={{ width: s.status === "done" ? "100%" : s.status === "running" ? "62%" : "8%" }} />
                      </div>
                    </div>
                    <div className={`mono inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface/60 px-2 py-1 text-[10px] tracking-widest text-${s.tone}`}>
                      <StatusIcon className={`h-3 w-3 ${s.status === "running" ? "animate-spin" : ""}`} />
                      {s.status.toUpperCase()}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </Panel>

        <div className="col-span-12 xl:col-span-4 flex flex-col gap-4">
          <Panel title="Agents online" subtitle="14 · autoscaling">
            <div className="grid grid-cols-2 gap-2">
              {["Kestrel", "Merlin", "Osprey", "Falcon", "Raven", "Harrier", "Talon", "Egret"].map((n, i) => (
                <div key={n} className="glass flex items-center gap-2 rounded-lg border border-hairline p-2">
                  <span className={`h-2 w-2 rounded-full ${i % 4 === 0 ? "bg-amber" : "bg-emerald"}`} />
                  <span className="mono text-[11px]">Agent {n}</span>
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="Explainability" subtitle="Every inference cites its source">
            <ul className="space-y-2 text-sm">
              {[
                { m: "faceclip-v3.2", n: "3,204 inferences · 0.94 avg", tone: "primary" },
                { m: "asr-longform-v1", n: "8,220 h transcribed · WER 4.1%", tone: "cyan" },
                { m: "df-detect-v4", n: "441 suspicious · 12 confirmed", tone: "danger" },
                { m: "graph-fuse-v2", n: "8,301 edges · 92% precision", tone: "emerald" },
              ].map((m) => (
                <li key={m.m} className="glass rounded-lg border border-hairline p-2.5">
                  <div className="mono flex items-center justify-between text-[11px]">
                    <span>{m.m}</span>
                    <span className={`text-${m.tone}`}>ACTIVE</span>
                  </div>
                  <div className="text-xs text-muted-foreground">{m.n}</div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Compute" subtitle="Sovereign · air-gapped">
            <div className="grid grid-cols-3 gap-2 text-center">
              {[
                { k: "GPU", v: "48×H100" },
                { k: "TPS", v: "12.4k" },
                { k: "LAT", v: "142 ms" },
              ].map((c) => (
                <div key={c.k} className="glass rounded-lg border border-hairline p-2">
                  <div className="mono text-[10px] tracking-widest text-muted-foreground">{c.k}</div>
                  <div className="mt-1 text-sm font-semibold">{c.v}</div>
                </div>
              ))}
            </div>
          </Panel>
        </div>
      </div>
    </AppShell>
  );
}
