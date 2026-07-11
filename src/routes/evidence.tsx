import { createFileRoute } from "@tanstack/react-router";
import { AppShell, Panel } from "@/components/app-shell";
import { UploadCloud, HardDrive, Cloud, MessageSquare, Image as ImageIcon, Video, FileText, Mic, Archive, CheckCircle2, Loader2 } from "lucide-react";

export const Route = createFileRoute("/evidence")({ component: Evidence });

const sources = [
  { icon: ImageIcon, label: "Images", desc: "JPEG · PNG · HEIC · RAW", tone: "primary" },
  { icon: Video, label: "Video", desc: "MP4 · MOV · MKV · WEBM", tone: "cyan" },
  { icon: Mic, label: "Audio", desc: "WAV · MP3 · M4A · OPUS", tone: "emerald" },
  { icon: FileText, label: "Documents", desc: "PDF · DOCX · HTML · MD", tone: "amber" },
  { icon: HardDrive, label: "Device Backups", desc: "iOS · Android · Cellebrite", tone: "primary" },
  { icon: Archive, label: "ZIP Archives", desc: "Encrypted · Multi-part", tone: "cyan" },
  { icon: Cloud, label: "Cloud Imports", desc: "iCloud · Drive · OneDrive", tone: "emerald" },
  { icon: MessageSquare, label: "Chat Exports", desc: "WhatsApp · Telegram · Signal", tone: "amber" },
];

function Evidence() {
  return (
    <AppShell title="Evidence Ingestion" subtitle="Secure intake · chain-of-custody preserved">
      <div className="grid grid-cols-12 gap-4">
        <Panel className="col-span-12 xl:col-span-8" title="Drop zone" subtitle="All files are hashed (SHA-256), sealed, and mirrored to WORM storage">
          <div className="glass grid-bg relative flex min-h-[320px] flex-col items-center justify-center rounded-2xl border border-dashed border-primary/40 p-8 text-center">
            <div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-primary to-cyan shadow-glow">
              <UploadCloud className="h-7 w-7 text-primary-foreground" />
            </div>
            <div className="mt-4 text-lg font-semibold tracking-tight">Drop evidence to ingest</div>
            <div className="mt-1 text-sm text-muted-foreground">or <span className="text-primary underline underline-offset-4">browse secure vault</span> · max 500 GB per batch</div>
            <div className="mono mt-6 flex flex-wrap items-center gap-2 text-[10px] tracking-widest text-muted-foreground">
              <span className="rounded border border-hairline bg-surface/60 px-2 py-1">SHA-256</span>
              <span className="rounded border border-hairline bg-surface/60 px-2 py-1">AES-256-GCM</span>
              <span className="rounded border border-hairline bg-surface/60 px-2 py-1">CHAIN-OF-CUSTODY</span>
              <span className="rounded border border-hairline bg-surface/60 px-2 py-1">WORM</span>
            </div>
          </div>

          <div className="mt-4">
            <div className="mono mb-2 text-[10px] tracking-widest text-muted-foreground">CURRENT BATCH · 6 FILES · 14.2 GB</div>
            <div className="space-y-2">
              {[
                { name: "iphone_13_backup_encrypted.itl", size: "8.4 GB", pct: 92, tone: "primary", status: "Encrypting" },
                { name: "wa_export_k.vega.zip", size: "412 MB", pct: 100, tone: "emerald", status: "Sealed" },
                { name: "cam_surveillance_0312.mp4", size: "2.1 GB", pct: 64, tone: "cyan", status: "Uploading" },
                { name: "telegram_export.json", size: "88 MB", pct: 100, tone: "emerald", status: "Sealed" },
                { name: "cloud_photos_batch_14.zip", size: "3.0 GB", pct: 41, tone: "primary", status: "Uploading" },
                { name: "gps_traces_march.csv", size: "12 MB", pct: 100, tone: "emerald", status: "Sealed" },
              ].map((f) => (
                <div key={f.name} className="glass rounded-xl border border-hairline p-3">
                  <div className="flex items-center gap-3">
                    <FileText className="h-4 w-4 text-muted-foreground" />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between text-sm">
                        <span className="truncate font-medium">{f.name}</span>
                        <span className="mono text-[11px] text-muted-foreground">{f.size}</span>
                      </div>
                      <div className="mt-2 flex items-center gap-3">
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-surface-2">
                          <div className={`h-full bg-${f.tone}`} style={{ width: `${f.pct}%` }} />
                        </div>
                        <span className={`mono text-[10px] text-${f.tone} inline-flex items-center gap-1`}>
                          {f.pct === 100 ? <CheckCircle2 className="h-3 w-3" /> : <Loader2 className="h-3 w-3 animate-spin" />}
                          {f.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Panel>

        <Panel className="col-span-12 xl:col-span-4" title="Sources" subtitle="Any digital footprint · one investigation">
          <div className="grid grid-cols-2 gap-2.5">
            {sources.map((s) => (
              <button key={s.label} className="glass rounded-xl border border-hairline p-3 text-left hover:bg-surface/60">
                <span className={`grid h-9 w-9 place-items-center rounded-lg bg-${s.tone}/15 text-${s.tone}`}>
                  <s.icon className="h-4 w-4" />
                </span>
                <div className="mt-2 text-sm font-medium">{s.label}</div>
                <div className="text-[11px] text-muted-foreground">{s.desc}</div>
              </button>
            ))}
          </div>
          <div className="mt-4 rounded-xl border border-hairline bg-surface/60 p-3 text-xs text-muted-foreground">
            <div className="mono mb-1 text-[10px] tracking-widest text-emerald">SAFE MODE</div>
            CSAM material is quarantined at ingest, hashed against NCMEC/PhotoDNA, and never rendered outside the authorized viewer.
          </div>
        </Panel>
      </div>
    </AppShell>
  );
}
