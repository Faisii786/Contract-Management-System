"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  IconDocuments,
  IconSigned,
  IconTracking,
  IconUpload,
} from "@/components/icons";

const navItems = [
  { href: "/contracts", label: "All Contracts", icon: IconDocuments },
  { href: "/upload", label: "Upload Contracts", icon: IconUpload },
  { href: "/tracking", label: "Tracking", icon: IconTracking },
  { href: "/signed-contracts", label: "Completed", icon: IconSigned },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside
      className="relative flex w-[220px] shrink-0 flex-col border-r border-[var(--sidebar-border)] text-white"
      style={{
        background: `linear-gradient(180deg, var(--sidebar-from) 0%, var(--sidebar-to) 100%)`,
      }}
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-px"
        style={{
          background:
            "linear-gradient(180deg, transparent, rgba(47,111,237,0.35), rgba(56,189,248,0.2), transparent)",
        }}
      />

      <div className="relative flex h-14 shrink-0 items-center gap-2.5 border-b border-[var(--sidebar-border)] px-4">
        <div className="relative shrink-0">
          <div className="absolute -inset-1 rounded-full bg-[var(--primary-soft)] blur-sm" />
          <Image
            src="/logo.png"
            alt="IRC Logo"
            width={32}
            height={32}
            className="relative h-8 w-8 object-contain"
            priority
          />
        </div>
        <div className="min-w-0">
          <p className="truncate text-[11px] font-medium leading-tight text-[var(--muted)]">
            IRC Portal
          </p>
          <h1 className="truncate text-[13px] font-semibold leading-tight text-slate-100">
            Contracts Management
          </h1>
        </div>
      </div>

      <nav className="relative flex flex-1 flex-col gap-1 p-3">
        <p className="mb-1 px-2.5 text-[11px] font-semibold uppercase tracking-wider text-slate-600">
          Menu
        </p>
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group relative flex items-center gap-2.5 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition-all duration-200 ${
                isActive
                  ? "bg-gradient-to-r from-[var(--primary-soft)] to-transparent text-white shadow-[var(--glow-primary)]"
                  : "text-slate-400 hover:bg-white/[0.04] hover:text-slate-200"
              }`}
            >
              {isActive ? (
                <span className="absolute left-0 top-1/2 h-5 w-0.5 -translate-y-1/2 rounded-full bg-[var(--accent)] shadow-[var(--glow-accent)]" />
              ) : null}
              <Icon
                className={`h-4 w-4 shrink-0 ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-slate-500 group-hover:text-slate-300"
                }`}
              />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
