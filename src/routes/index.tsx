import { createFileRoute, Link } from "@tanstack/react-router";
import { BrandMark } from "@/components/app-shell";
import { Fingerprint, KeyRound, ShieldCheck, ScanFace, Building2, ArrowRight, Lock } from "lucide-react";

export const Route = createFileRoute("/")({ component: Login });

function Login() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* Ambient background */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-40" />
      <div className="pointer-events-none absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[500px] w-[900px] -translate-x-1/2 rounded-full bg-primary/20 blur-3xl" />

      <div className="relative mx-auto grid min-h-screen w-full max-w-7xl grid-cols-1 lg:grid-cols-[1.1fr_1fr]">
        {/* Left — brand */}
        <div className="flex flex-col justify-between p-10 lg:p-14">
          <div className="flex items-center gap-3">
            <BrandMark />
            <div>
              <div className="text-sm font-semibold tracking-tight">ANVEKO</div>
              <div className="mono text-[10px] tracking-[0.2em] text-muted-foreground">SOUTH INDIA INTELLIGENCE</div>
            </div>
          </div>

          <div className="max-w-xl">
            <div className="mono mb-4 inline-flex items-center gap-2 rounded-full border border-hairline bg-surface/60 px-3 py-1 text-[10px] tracking-[0.2em] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald" /> SOUTH INDIA PROTOTYPE · BUILT FOR CHILD PROTECTION TEAMS
            </div>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight lg:text-6xl">
              The <span className="gradient-text">South India-based</span> evidence intelligence platform for modern investigations.
            </h1>
            <p className="mt-5 max-w-lg text-[15px] leading-relaxed text-muted-foreground">
              ANVEKO connects case notes, chat exports, images, audio, timelines, and risk signals into one explainable workspace for Kerala and wider South India agencies.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-3">
              {[
                { k: "Districts covered", v: "14" },
                { k: "Evidence reviewed", v: "482k" },
                { k: "Triage speed", v: "< 6 min" },
              ].map((s) => (
                <div key={s.k} className="glass rounded-xl p-3">
                  <div className="mono text-[10px] tracking-[0.18em] text-muted-foreground">{s.k.toUpperCase()}</div>
                  <div className="mt-1 text-xl font-semibold">{s.v}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="mono flex flex-wrap items-center gap-x-6 gap-y-2 text-[10px] tracking-[0.18em] text-muted-foreground/80">
            <span>FIPS 140-3</span><span>ISO/IEC 27001</span><span>SOC 2 TYPE II</span><span>CJIS</span><span>GDPR</span>
          </div>
        </div>

        {/* Right — sign in */}
        <div className="relative flex items-center justify-center p-6 lg:p-14">
          <div className="glass-strong relative w-full max-w-md rounded-3xl p-8 shadow-glow">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <div className="text-lg font-semibold tracking-tight">Secure South India access</div>
                <div className="mt-0.5 text-xs text-muted-foreground">Encrypted session · role-based access · audit-ready</div>
              </div>
              <div className="mono rounded-md border border-hairline bg-surface/60 px-2 py-1 text-[10px] tracking-widest text-emerald">
                <span className="mr-1 inline-block h-1.5 w-1.5 rounded-full bg-emerald align-middle" /> LINK OK
              </div>
            </div>

            <label className="mono text-[10px] tracking-[0.2em] text-muted-foreground">AGENCY</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2.5">
              <Building2 className="h-4 w-4 text-muted-foreground" />
              <select className="flex-1 bg-transparent text-sm outline-none">
                <option>Kerala Child Protection Unit — Kochi</option>
                <option>Tamil Nadu Cybercrime Desk — Chennai</option>
                <option>Digital Forensics Cell — Thiruvananthapuram</option>
              </select>
            </div>

            <label className="mono mt-4 block text-[10px] tracking-[0.2em] text-muted-foreground">BADGE ID</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2.5">
              <KeyRound className="h-4 w-4 text-muted-foreground" />
              <input className="mono flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground/50" defaultValue="A-2049-KP · Aksoy" />
            </div>

            <label className="mono mt-4 block text-[10px] tracking-[0.2em] text-muted-foreground">CREDENTIAL</label>
            <div className="mt-1.5 flex items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2.5">
              <Lock className="h-4 w-4 text-muted-foreground" />
              <input type="password" className="flex-1 bg-transparent text-sm outline-none" defaultValue="••••••••••••" />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <button className="group relative overflow-hidden rounded-lg border border-hairline bg-surface/60 p-3 text-left hover:bg-surface-2/60">
                <Fingerprint className="h-5 w-5 text-primary" />
                <div className="mt-2 text-xs font-medium">Biometric</div>
                <div className="text-[10px] text-muted-foreground">Fingerprint · WebAuthn</div>
              </button>
              <button className="group relative overflow-hidden rounded-lg border border-hairline bg-surface/60 p-3 text-left hover:bg-surface-2/60">
                <ScanFace className="h-5 w-5 text-cyan" />
                <div className="mt-2 text-xs font-medium">Face ID</div>
                <div className="text-[10px] text-muted-foreground">On-device match</div>
              </button>
            </div>

            <Link to="/command" className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-to-r from-primary to-cyan px-4 py-3 text-sm font-semibold text-primary-foreground shadow-glow transition hover:opacity-95">
              Authenticate & enter <ArrowRight className="h-4 w-4" />
            </Link>

            <div className="mt-4 flex items-center gap-2 text-[11px] text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5 text-emerald" />
              All activity is logged. Prototype built by Rishi R. for South India operations.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
