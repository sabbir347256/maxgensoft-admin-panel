"use client";

import Link from "next/link";
import { adminMenu } from "@/lib/adminMenu";
import useStats from "@/hooks/useStats";
import PageHeader from "../../shared/admin/PageHeader";
import Loader from "../../shared/ui/Loader";

export default function AdminDashboardPage() {
  const { data, isLoading } = useStats();
  const cards = adminMenu.filter((item) => data && typeof data[item.key] === "number");

  return (
    <div>
      <PageHeader title="Dashboard" subtitle="Overview of everything on your website" />
      {isLoading && <Loader />}
      {data && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.key}
                href={card.href}
                className="flex items-center gap-4 rounded-xl bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
              >
                <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <Icon size={26} />
                </span>
                <div>
                  <p className="text-3xl font-extrabold text-secondary">{data[card.key]}</p>
                  <p className="text-sm text-slate-500">{card.label}</p>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
