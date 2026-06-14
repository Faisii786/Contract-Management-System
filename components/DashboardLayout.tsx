import Sidebar from "@/components/Sidebar";

export default function DashboardLayout({
  children,
  title,
  description,
}: {
  children: React.ReactNode;
  title: string;
  description?: string;
}) {
  return (
    <div className="app-shell flex min-h-screen">
      <Sidebar />
      <main className="flex flex-1 flex-col">
        <header className="border-b border-[var(--card-border)] bg-[var(--surface)]/90 px-6 py-5 backdrop-blur-md">
          <h2 className="text-lg font-semibold text-[var(--foreground)]">
            {title}
          </h2>
          {description ? (
            <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--muted)]">
              {description}
            </p>
          ) : null}
        </header>
        <div className="flex-1 px-6 py-6">{children}</div>
      </main>
    </div>
  );
}
