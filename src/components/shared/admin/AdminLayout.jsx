"use client";

import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import AdminSidebar from "./AdminSidebar";
import AdminHeader from "./AdminHeader";
import Loader from "../ui/Loader";

export default function AdminLayout({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const isLogin = pathname === "/admin/login";

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && !isLogin) {
      router.replace("/admin/login");
    } else if (token && isLogin) {
      router.replace("/admin");
    } else {
      setReady(true);
    }
    setMenuOpen(false);
  }, [isLogin, pathname, router]);

  if (!ready) return <Loader className="min-h-screen" />;
  if (isLogin) return <>{children}</>;

  return (
    <div className="min-h-screen bg-slate-100">
      <AdminSidebar open={menuOpen} onClose={() => setMenuOpen(false)} />
      <div className="lg:pl-64">
        <AdminHeader onMenu={() => setMenuOpen(true)} />
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}
