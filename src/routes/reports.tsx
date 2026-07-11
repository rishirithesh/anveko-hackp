import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { Download, FileText, Printer, Sparkles } from "lucide-react";

export const Route = createFileRoute("/reports")({ component: Reports });

function Reports() {
  return (
    <AppShell title="Automated Report Generator" subtitle="Court-ready · exportable"
      right={<div className="hidden md:flex items-center gap-2">
        <button className="glass rounded-md px-3 py-1.5 text-xs inline-flex items-center gap-1"><Printer className="h-3.5 w-3.5" />Print</button>
        <button className="rounded-md bg-primary/90 px-3 py-1.5 text-xs font-medium text-primary-foreground inline-flex items-center gap-1"><Download className="h-3.5 w-3.5" />Export PDF · DOCX</button>
      </div>}>
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-3" title="Sections" subtitle="Drag to reorder">
          <ul className="space-y-2 text-sm">
            {[
              "Executive Summary",
              "Timeline of Events",
              "Evidence Summary",
              "Relationship Analysis",
              "Risk Assessment",
              "AI Findings & Confidence",
              "Supporting Evidence",
              "Recommended Actions",
              "Appendix · Chain of Custody",
            ].map((s, i) => (
              <li key={s} className="glass flex items-center gap-2 rounded-lg border border-hairline p-2.5">
                <span className="mono text-[10px] text-muted-foreground">{String(i + 1).padStart(2, "0")}</span>
                <span className="flex-1">{s}</span>
                <span className="mono text-[10px] text-emerald">READY</span>
              </li>
            ))}
          </ul>
          <button className="mt-3 w-full rounded-md bg-gradient-to-r from-primary to-cyan px-3 py-2 text-xs font-medium text-primary-foreground inline-flex items-center justify-center gap-1"><Sparkles className="h-3.5 w-3.5" />Regenerate draft</button>
        </Panel>

        <Panel className="col-span-12 xl:col-span-9" title="Preview" subtitle="Investigation Report · A-2049-KP">
          <div className="mx-auto max-w-3xl rounded-xl border border-hairline bg-background/60 p-8 shadow-panel">
            <div className="mono flex items-center justify-between text-[10px] tracking-widest text-muted-foreground">
              <span>ANVEKO / OFFICIAL / LAW ENFORCEMENT USE ONLY</span>
              <span>CASE #A-2049-KP · v3 · 03/13</span>
            </div>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight">Investigation Report</h2>
            <p className="text-sm text-muted-foreground">Directorate for Child Protection — Unit 12 · Prepared by Det. M. Aksoy</p>
            <hr className="my-5 border-hairline" />
            <h3 className="text-sm font-semibold">1 · Executive Summary</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Between 03/05 and 03/12, ANVEKO ingested 482,014 artifacts across 6 source classes and reconstructed a
              living investigation twin comprising 1,204 entities and 8,301 relationships. Analysis indicates two
              coordinated actors — K. Vega and alias 'nyx_09' — with a combined risk score of 94/100 and 27 corroborating
              evidence items. Human review is required for two contradictions flagged in §6.
            </p>
            <h3 className="mt-4 text-sm font-semibold">2 · Timeline of Events</h3>
            <ul className="mt-2 space-y-1 text-sm text-muted-foreground">
              <li className="mono">05:12 — Device 03 detected at Home node.</li>
              <li className="mono">06:14 — Ping at Warehouse T-77 (confidence 0.85).</li>
              <li className="mono">09:38 — 34-minute idle window. Device offline.</li>
              <li className="mono">11:02 — Cafe Elm arrival; wallet 0x9c… paid 12.40 EUR.</li>
              <li className="mono">12:04 — IMG_2049.jpg captured; deepfake p=0.91.</li>
            </ul>
            <h3 className="mt-4 text-sm font-semibold">3 · Risk Assessment</h3>
            <div className="mt-2 grid grid-cols-3 gap-2 text-center text-xs">
              {[
                { k: "Overall", v: "94", tone: "danger" },
                { k: "Behavioral", v: "88", tone: "amber" },
                { k: "Network", v: "82", tone: "primary" },
              ].map(m => (
                <div key={m.k} className="glass rounded-lg p-2">
                  <div className="mono text-[10px] text-muted-foreground">{m.k}</div>
                  <div className={`text-lg font-semibold text-${m.tone}`}>{m.v}</div>
                </div>
              ))}
            </div>
            <div className="mono mt-6 flex items-center justify-between text-[10px] text-muted-foreground">
              <span>Sealed · SHA-256 09a1…7fbb</span>
              <span className="inline-flex items-center gap-1"><FileText className="h-3 w-3" />pages 1 / 42</span>
            </div>
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
