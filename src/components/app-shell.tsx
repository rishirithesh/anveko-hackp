import { Link, useRouterState } from "@tanstack/react-router";
import faviconUrl from "../../favicon.ico?url";
import {
  LayoutDashboard,
  Upload,
  Workflow,
  Network,
  Clock,
  GitBranch,
  Sparkles,
  UserSearch,
  FileSearch2,
  ShieldAlert,
  FileText,
  Smartphone,
  Search,
  Bell,
  Command,
  ShieldCheck,
  ChevronRight,
  CircleDot,
} from "lucide-react";
import type { ReactNode } from "react";

type NavItem = {
  to: string;
  label: string;
  icon: typeof LayoutDashboard;
  shortcut?: string;
  badge?: string;
};
const nav: { section: string; items: NavItem[] }[] = [
  { section: "Operations", items: [
    { to: "/command", label: "Command Center", icon: LayoutDashboard, shortcut: "G C" },
    { to: "/evidence", label: "Evidence Ingestion", icon: Upload, shortcut: "G E" },
    { to: "/pipeline", label: "AI Pipeline", icon: Workflow, shortcut: "G P" },
  ]},
  { section: "Intelligence", items: [
    { to: "/twin", label: "Investigation Twin", icon: Network, shortcut: "G T", badge: "LIVE" },
    { to: "/timeline", label: "Timeline", icon: Clock, shortcut: "G L" },
    { to: "/graph", label: "Knowledge Graph", icon: GitBranch, shortcut: "G K" },
    { to: "/copilot", label: "AI Copilot", icon: Sparkles, shortcut: "G A" },
  ]},
  { section: "Casework", items: [
    { to: "/suspect", label: "Suspect Profile", icon: UserSearch },
    { to: "/viewer", label: "Evidence Viewer", icon: FileSearch2 },
    { to: "/deepfake", label: "Synthetic Media Lab", icon: ShieldAlert },
    { to: "/reports", label: "Report Generator", icon: FileText },
  ]},
  { section: "Field", items: [
    { to: "/mobile", label: "Field Companion", icon: Smartphone },
  ]},
];


export function AppShell({ children, title, subtitle, right }: { children: ReactNode; title: string; subtitle?: string; right?: ReactNode }) {
  const path = useRouterState({ select: (s) => s.location.pathname });
  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Sidebar */}
      <aside className="hidden lg:flex sticky top-0 h-screen w-[260px] shrink-0 flex-col border-r border-hairline bg-sidebar/60 backdrop-blur-xl">
        <div className="flex items-center gap-3 px-5 py-5">
          <BrandMark />
          <div className="min-w-0">
            <div className="text-sm font-semibold tracking-tight">ANVEKO</div>
            <div className="mono text-[10px] tracking-[0.18em] text-muted-foreground">SOUTH INDIA OS · v4.2</div>
          </div>
        </div>

        <div className="px-4">
          <button className="flex w-full items-center gap-2 rounded-lg border border-hairline bg-surface/60 px-3 py-2 text-left text-xs text-muted-foreground hover:bg-surface-2/60">
            <Search className="h-3.5 w-3.5" />
            <span className="flex-1">Search evidence, entities…</span>
            <kbd className="mono rounded border border-hairline bg-background/60 px-1.5 py-0.5 text-[10px]">⌘K</kbd>
          </button>
        </div>

        <nav className="scrollbar-thin mt-4 flex-1 overflow-y-auto px-3 pb-6">
          {nav.map((group) => (
            <div key={group.section} className="mb-5">
              <div className="mono px-2 pb-2 text-[10px] tracking-[0.22em] text-muted-foreground/70">{group.section}</div>
              <ul className="space-y-0.5">
                {group.items.map((item) => {
                  const active = path === item.to;
                  const Icon = item.icon;
                  return (
                    <li key={item.to}>
                      <Link
                        to={item.to as never}
                        className={`group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition ${
                          active
                            ? "bg-gradient-to-r from-primary/20 to-cyan/10 text-foreground shadow-[inset_0_0_0_1px_oklch(1_0_0_/_8%)]"
                            : "text-muted-foreground hover:bg-surface/60 hover:text-foreground"
                        }`}
                      >
                        <Icon className={`h-4 w-4 ${active ? "text-primary" : ""}`} />
                        <span className="flex-1 truncate">{item.label}</span>
                        {item.badge && (
                          <span className="mono rounded-full bg-emerald/15 px-1.5 py-0.5 text-[9px] font-medium tracking-wider text-emerald">
                            {item.badge}
                          </span>
                        )}
                        {item.shortcut && !item.badge && (
                          <span className="mono text-[10px] text-muted-foreground/60">{item.shortcut}</span>
                        )}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </nav>

        <div className="border-t border-hairline p-4">
          <div className="flex items-center gap-3">
            <div className="relative h-9 w-9 shrink-0 rounded-full bg-gradient-to-br from-primary to-cyan grid place-items-center text-xs font-semibold text-primary-foreground">
              MA
              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald ring-2 ring-sidebar" />
            </div>
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-medium">Rishi R.</div>
              <div className="mono text-[10px] text-muted-foreground">Prototype lead · South India</div>
            </div>
            <ShieldCheck className="h-4 w-4 text-emerald" />
          </div>
        </div>
      </aside>

      {/* Main */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 border-b border-hairline bg-background/70 backdrop-blur-xl">
          <div className="flex items-center gap-4 px-6 py-3.5">
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                <span className="mono">CASE #A-2049-KP</span>
                <ChevronRight className="h-3 w-3" />
                <span>{subtitle ?? "South India case overview"}</span>
              </div>
              <h1 className="mt-0.5 truncate text-lg font-semibold tracking-tight">{title}</h1>
            </div>
            <div className="hidden items-center gap-2 md:flex">
              <StatusPill dot="emerald" label="Twin: synced" />
              <StatusPill dot="cyan" label="14 agents online" />
            </div>
            {right}
            <button className="relative rounded-md border border-hairline bg-surface/60 p-2 hover:bg-surface-2/60">
              <Bell className="h-4 w-4" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger animate-ping-soft" />
              <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-danger" />
            </button>
            <button className="hidden md:inline-flex items-center gap-2 rounded-md border border-hairline bg-surface/60 px-2.5 py-1.5 text-xs hover:bg-surface-2/60">
              <Command className="h-3.5 w-3.5" /> Palette <kbd className="mono ml-1 text-[10px] text-muted-foreground">⌘K</kbd>
            </button>
          </div>
        </header>
        <main className="min-w-0 flex-1 px-6 py-6">{children}</main>
        <footer className="border-t border-hairline px-6 py-3 text-[11px] text-muted-foreground">
          ANVEKO prototype · Built by Rishi R. · Designed for Kerala and South India operations.
        </footer>
      </div>
    </div>
  );
}

export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <div className="relative grid place-items-center overflow-hidden rounded-xl border border-white/10 bg-background/70 shadow-glow" style={{ width: size, height: size }}>
      <img src={faviconUrl} alt="ANVEKO logo" width={size} height={size} className="h-full w-full object-contain p-1" />
      <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-white/20" />
    </div>
  );
}

export function StatusPill({ dot, label }: { dot: "emerald" | "cyan" | "amber" | "danger"; label: string }) {
  const color = { emerald: "bg-emerald", cyan: "bg-cyan", amber: "bg-amber", danger: "bg-danger" }[dot];
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-hairline bg-surface/60 px-2.5 py-1 text-[11px] text-muted-foreground">
      <CircleDot className={`h-2 w-2 rounded-full ${color}`} />
      {label}
    </span>
  );
}

export function Panel({ children, className = "", title, subtitle, actions }: { children: ReactNode; className?: string; title?: string; subtitle?: string; actions?: ReactNode }) {
  return (
    <section className={`glass rounded-2xl ${className}`}>
      {(title || actions) && (
        <header className="flex items-center gap-3 border-b border-hairline px-5 py-3.5">
          <div className="min-w-0 flex-1">
            {title && <div className="text-sm font-medium tracking-tight">{title}</div>}
            {subtitle && <div className="mt-0.5 text-xs text-muted-foreground">{subtitle}</div>}
          </div>
          {actions}
        </header>
      )}
      <div className="p-5">{children}</div>
    </section>
  );
}

export function Stat({ label, value, delta, tone = "primary" }: { label: string; value: string; delta?: string; tone?: "primary" | "emerald" | "danger" | "amber" | "cyan" }) {
  const glow = { primary: "from-primary/25", emerald: "from-emerald/25", danger: "from-danger/25", amber: "from-amber/25", cyan: "from-cyan/25" }[tone];
  const text = { primary: "text-primary", emerald: "text-emerald", danger: "text-danger", amber: "text-amber", cyan: "text-cyan" }[tone];
  return (
    <div className="glass relative overflow-hidden rounded-2xl p-5">
      <div className={`pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-gradient-to-br ${glow} to-transparent blur-2xl`} />
      <div className="mono text-[10px] tracking-[0.2em] text-muted-foreground">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <div className="text-3xl font-semibold tracking-tight">{value}</div>
        {delta && <div className={`mono text-xs ${text}`}>{delta}</div>}
      </div>
    </div>
  );
}
