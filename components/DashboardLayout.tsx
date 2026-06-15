import Sidebar from "@/components/Sidebar";

const HEADER_HEIGHT = "h-14";

export default function DashboardLayout({
  children,
  title,
}: {
  children: React.ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <div className="app-shell flex min-h-screen">
      <Sidebar />
      <main className="flex min-w-0 flex-1 flex-col">
        <header className={`glass-header ${HEADER_HEIGHT} shrink-0 px-6`}>
          <div className="flex h-full items-center gap-3">
            <span className="h-4 w-1 rounded-full bg-[var(--accent)] shadow-[var(--glow-accent)]" />
            <h2 className="text-sm font-semibold tracking-tight text-[var(--foreground)]">
              {title}
            </h2>
          </div>
        </header>
        <div className="flex-1 px-6 py-5">{children}</div>
        <footer className="glass-header shrink-0 px-6 py-3">
          <p className="text-xs font-medium text-[var(--muted)]">
            International Recruitment
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">Contract management</p>
        </footer>
      </main>
    </div>
  );
}
