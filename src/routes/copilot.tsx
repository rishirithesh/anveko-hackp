import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { Sparkles, Send, FileSearch2, Link2, Sigma, ShieldCheck } from "lucide-react";

export const Route = createFileRoute("/copilot")({ component: Copilot });

function Copilot() {
  return (
    <AppShell title="AI Copilot" subtitle="Investigation reasoning · human-in-the-loop">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-8" title="Conversation" subtitle="Every claim is cited; every citation is verifiable">
          <div className="space-y-4">
            <Bubble who="Det. Aksoy" tone="user" text="Who most likely coordinated the meeting at Warehouse T-77 on March 12?" />
            <Bubble who="ANVEKO Copilot" tone="ai" text={
              <>
                Two individuals are most likely to have coordinated that meeting.
                <div className="mt-3 space-y-2">
                  <Claim who="K. Vega" p={0.88} why="Owns Device 03 that pinged T-77 at 06:14 and 10:12; authored 12 messages in WA · Vega ↔ nyx referencing the location; van 8H-421 registered to related entity was seen at T-77 at 10:08." />
                  <Claim who="Alias 'nyx_09'" p={0.79} why="Admin of TG #klub-14; coordinated logistics in 4 messages before 09:00; wallet 0x9c… paid Cafe Elm within travel radius." />
                </div>
                <div className="mt-3 mono text-[10px] text-muted-foreground">Model · anveko-reason-v3 · 27 evidence citations · confidence 0.86</div>
              </>
            } />
            <Bubble who="Det. Aksoy" tone="user" text="What contradicts these hypotheses?" />
            <Bubble who="ANVEKO Copilot" tone="ai" text={
              <>
                Two contradictions flagged. <em className="text-muted-foreground">Requires human review.</em>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                  <li>Device 03 shows a 34m idle at 09:38 — Vega may have been offline during a critical exchange.</li>
                  <li>nyx_09 posted an image with EXIF timestamp 09:55 whose GPS is 41km away (spoof probability 0.62).</li>
                </ul>
              </>
            } />
          </div>

          <div className="mt-5 glass rounded-2xl border border-hairline p-3">
            <div className="flex items-center gap-2 border-b border-hairline pb-2 text-[11px] text-muted-foreground">
              <Sparkles className="h-3.5 w-3.5 text-primary" /> Reasoning mode · <span className="mono">EVIDENCE-ONLY</span>
              <span className="ml-auto mono text-emerald">HITL ON</span>
            </div>
            <div className="flex items-center gap-2 pt-2">
              <input className="flex-1 bg-transparent px-2 py-2 text-sm outline-none" placeholder="Ask about entities, timelines, or generate a hypothesis…" />
              <button className="rounded-md bg-gradient-to-r from-primary to-cyan px-3 py-2 text-xs font-medium text-primary-foreground inline-flex items-center gap-1"><Send className="h-3.5 w-3.5" />Send</button>
            </div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {["Generate hypothesis", "Find contradictions", "Trace path K.Vega → Wallet", "Summarize chat cluster"].map(s => (
                <button key={s} className="rounded-full border border-hairline bg-surface/60 px-2.5 py-1 text-[11px] text-muted-foreground hover:bg-surface-2/60">{s}</button>
              ))}
            </div>
          </div>
        </Panel>

        <div className="col-span-12 xl:col-span-4 flex flex-col gap-4">
          <Panel title="Explainability" subtitle="Why this answer">
            <ul className="space-y-2 text-sm">
              {[
                { icon: FileSearch2, t: "27 evidence items cited", n: "images, chats, GPS", tone: "primary" },
                { icon: Link2, t: "12 corroborating edges", n: "graph strength ≥ 0.7", tone: "cyan" },
                { icon: Sigma, t: "3 statistical priors", n: "prior conviction base rate", tone: "amber" },
                { icon: ShieldCheck, t: "0 unverified sources", n: "all chain-of-custody OK", tone: "emerald" },
              ].map((r) => (
                <li key={r.t} className="glass flex items-center gap-3 rounded-lg border border-hairline p-2.5">
                  <span className={`grid h-8 w-8 place-items-center rounded-lg bg-${r.tone}/15 text-${r.tone}`}><r.icon className="h-4 w-4" /></span>
                  <div>
                    <div className="text-sm">{r.t}</div>
                    <div className="mono text-[10px] text-muted-foreground">{r.n}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Panel>
          <Panel title="Suggested leads">
            <ul className="space-y-2 text-sm">
              {[
                "Subpoena carrier metadata for Device 03 (03/12 05:00–12:00)",
                "Correlate wallet 0x9c… with 4 unnamed inflows",
                "Re-interview witness R. Ito with revised timeline",
              ].map((s, i) => (
                <li key={i} className="glass rounded-lg border border-hairline p-2.5">
                  <div className="flex items-start gap-2">
                    <span className="mono mt-0.5 rounded bg-primary/15 px-1.5 py-0.5 text-[10px] text-primary">L-{i + 1}</span>
                    <span>{s}</span>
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

function Bubble({ who, tone, text }: { who: string; tone: "user" | "ai"; text: React.ReactNode }) {
  const isUser = tone === "user";
  return (
    <div className={`flex gap-3 ${isUser ? "" : ""}`}>
      <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${isUser ? "bg-surface-2" : "bg-gradient-to-br from-primary to-cyan"}`}>
        {isUser ? <span className="text-xs font-medium">MA</span> : <Sparkles className="h-4 w-4 text-primary-foreground" />}
      </div>
      <div className="min-w-0 flex-1">
        <div className="mono mb-1 text-[10px] tracking-widest text-muted-foreground">{who}</div>
        <div className={`glass rounded-2xl border border-hairline p-4 text-sm leading-relaxed ${isUser ? "" : "bg-primary/[0.04]"}`}>{text}</div>
      </div>
    </div>
  );
}

function Claim({ who, p, why }: { who: string; p: number; why: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-surface/60 p-3">
      <div className="flex items-center justify-between">
        <div className="text-sm font-medium">{who}</div>
        <div className="mono text-[11px] text-primary">P = {p.toFixed(2)}</div>
      </div>
      <div className="mt-1 h-1 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full bg-primary" style={{ width: `${p * 100}%` }} />
      </div>
      <div className="mt-2 text-xs text-muted-foreground">{why}</div>
    </div>
  );
}
