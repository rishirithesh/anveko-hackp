import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { MapPin, ScanFace, Boxes, Info } from "lucide-react";

export const Route = createFileRoute("/viewer")({ component: Viewer });

function Viewer() {
  return (
    <AppShell title="Evidence Viewer" subtitle="IMG_2049.jpg · sealed 03/12 12:04">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-8" title="Deep inspection" subtitle="AI annotations overlaid · toggleable">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-hairline"
               style={{ background: "radial-gradient(circle at 30% 30%, oklch(0.68 0.16 245 / 0.25), transparent 60%), radial-gradient(circle at 70% 80%, oklch(0.76 0.16 165 / 0.20), transparent 60%), linear-gradient(180deg, oklch(0.22 0.03 250), oklch(0.16 0.02 250))" }}>
            <div className="absolute inset-0 dot-bg opacity-40" />
            {/* Faux subject */}
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-primary/60 to-cyan/40 blur-xl" />
            {/* AI boxes */}
            {[
              { x: 22, y: 18, w: 22, h: 30, label: "face · 0.98", tone: "primary" },
              { x: 55, y: 40, w: 26, h: 35, label: "person · 0.94", tone: "cyan" },
              { x: 10, y: 68, w: 18, h: 20, label: "vehicle · 0.71", tone: "emerald" },
              { x: 74, y: 12, w: 16, h: 12, label: "logo · 0.82", tone: "amber" },
            ].map((b, i) => (
              <div key={i} className={`absolute border border-${b.tone} rounded-md`}
                   style={{ left: `${b.x}%`, top: `${b.y}%`, width: `${b.w}%`, height: `${b.h}%`, boxShadow: `0 0 20px -6px currentColor` }}>
                <span className={`mono absolute -top-5 left-0 rounded bg-${b.tone} px-1.5 py-0.5 text-[9px] font-medium text-background`}>{b.label}</span>
              </div>
            ))}
            <div className="absolute left-3 top-3 glass rounded-lg px-2.5 py-1 mono text-[10px] tracking-widest text-muted-foreground">IMG_2049 · 4032×3024 · HEIC</div>
            <div className="absolute right-3 bottom-3 glass rounded-lg px-2.5 py-1 mono text-[10px] tracking-widest text-emerald">CHAIN-OF-CUSTODY OK</div>
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {["Faces", "Objects", "Text (OCR)", "GPS", "Metadata", "Deepfake"].map(t => (
              <button key={t} className="glass rounded-full border border-hairline px-3 py-1 text-[11px] hover:bg-surface-2/60">{t}</button>
            ))}
          </div>
        </Panel>

        <div className="col-span-12 xl:col-span-4 flex flex-col gap-4">
          <Panel title="Metadata" subtitle="EXIF · Device · GPS">
            <dl className="grid grid-cols-2 gap-y-2 text-sm">
              {[
                ["Device", "iPhone 13, iOS 17.4"], ["Captured", "03/12 08:14:22 UTC"], ["GPS", "41.3874° N, 2.1686° E"],
                ["Software", "com.apple.camera 1.0"], ["Hash", "sha256:9c4a…f21b"], ["Sealed by", "Det. Aksoy"],
              ].map(([k, v]) => (
                <div key={k} className="col-span-2 grid grid-cols-[80px_1fr] gap-2">
                  <dt className="mono text-[10px] tracking-widest text-muted-foreground">{k.toUpperCase()}</dt>
                  <dd className="mono truncate text-[12px]">{v}</dd>
                </div>
              ))}
            </dl>
          </Panel>
          <Panel title="AI findings">
            <ul className="space-y-2 text-sm">
              {[
                { i: ScanFace, t: "Face match → K. Vega", c: 0.98, tone: "primary" },
                { i: Boxes, t: "Vehicle → van 8H-421", c: 0.71, tone: "cyan" },
                { i: MapPin, t: "Location → Warehouse T-77", c: 0.85, tone: "amber" },
                { i: Info, t: "Deepfake probability", c: 0.12, tone: "emerald" },
              ].map(r => (
                <li key={r.t} className="glass rounded-lg border border-hairline p-2.5">
                  <div className="flex items-center gap-2">
                    <r.i className={`h-4 w-4 text-${r.tone}`} />
                    <span className="flex-1 text-sm">{r.t}</span>
                    <span className={`mono text-[11px] text-${r.tone}`}>{Math.round(r.c * 100)}%</span>
                  </div>
                  <div className="mt-1 h-1 overflow-hidden rounded-full bg-surface-2">
                    <div className={`h-full bg-${r.tone}`} style={{ width: `${r.c * 100}%` }} />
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
