"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconDocuments,
  IconSigned,
  IconTracking,
  IconUpload,
} from "@/components/icons";

const navItems = [
  { href: "/contracts", label: "Contracts", icon: IconDocuments },
  { href: "/upload", label: "Upload Contract", icon: IconUpload },
  { href: "/tracking", label: "Tracking", icon: IconTracking },
  { href: "/signed-contracts", label: "Completed", icon: IconSigned },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="flex w-[260px] shrink-0 flex-col border-r border-[var(--sidebar-border)] text-sm text-white"
      style={{
        background: `linear-gradient(180deg, var(--sidebar-from) 0%, var(--sidebar-to) 100%)`,
      }}
    >
      <div className="border-b border-[var(--sidebar-border)] px-6 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sidebar-accent)] shadow-lg shadow-blue-500/20">
            <IconDocuments className="h-5 w-5 text-white" />
          </div>
          <div>
            <p className="text-xs font-medium text-slate-500">Rent Portal</p>
            <h1 className="text-base font-semibold text-slate-100">Rent Contracts</h1>
          </div>
        </div>
      </div>

      <nav className="flex flex-1 flex-col gap-1.5 p-4">
        <p className="mb-1 px-3 text-xs font-medium text-slate-600">Menu</p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-xl px-3 py-2 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-[var(--sidebar-accent)] text-white shadow-md shadow-blue-600/20"
                  : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
              }`}
            >
              <Icon
                className={`h-5 w-5 shrink-0 ${
                  isActive
                    ? "text-white"
                    : "text-slate-500 group-hover:text-slate-300"
                }`}
              />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-[var(--sidebar-border)] px-6 py-5">
        <div className="rounded-xl border border-[var(--sidebar-border)] bg-white/[0.03] px-4 py-3">
          <p className="text-xs font-medium text-slate-400">
            International Recruitment
          </p>
          <p className="mt-0.5 text-xs text-slate-500">Rent contract signing</p>
        </div>
      </div>
    </aside>
  );
}
