"use client";

import { LogOut, Menu } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import useCurrentUser from "@/hooks/useCurrentUser";

export default function AdminHeader({ onMenu }) {
  const { logout } = useAuth();
  const user = useCurrentUser();

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white px-4 sm:px-6">
      <button onClick={onMenu} className="lg:hidden" aria-label="Menu">
        <Menu />
      </button>
      <p className="hidden font-semibold text-secondary lg:block">
        {user ? `${user.name} (${user.role})` : "Admin Panel"}
      </p>
      <button
        onClick={logout}
        className="flex items-center gap-2 rounded-lg bg-red-50 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-100"
      >
        <LogOut size={16} />
        Logout
      </button>
    </header>
  );
}
