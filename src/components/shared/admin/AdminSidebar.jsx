"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { adminMenu } from "@/lib/adminMenu";
import useCurrentUser from "@/hooks/useCurrentUser";

export default function AdminSidebar({ open, onClose }) {
  const pathname = usePathname();
  const user = useCurrentUser();
  const items = adminMenu.filter((item) => !item.roles || item.roles.includes(user?.role));

  return (
    <>
      <div
        onClick={onClose}
        className={`fixed inset-0 z-40 bg-slate-900/50 transition lg:hidden ${open ? "visible opacity-100" : "invisible opacity-0"}`}
      />
      <aside
        className={`fixed left-0 top-0 z-50 flex h-full w-64 flex-col bg-secondary transition-transform duration-300 lg:translate-x-0 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-5">
          <Link href="/admin" className="flex items-center gap-2 text-lg font-extrabold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">M</span>
            Maxgensoft
          </Link>
          <button onClick={onClose} className="text-white lg:hidden" aria-label="Close">
            <X size={20} />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          {items.map((item) => {
            const Icon = item.icon;
            const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-medium transition ${
                  active ? "bg-primary text-white" : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <Icon size={18} />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
