"use client";

import Link from "next/link";
import { adminMenu } from "@/lib/adminMenu";
import useStats from "@/hooks/useStats";
import PageHeader from "../../shared/admin/PageHeader";

const cardThemes = [
  {
    iconBg: "bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white",
    border: "hover:border-blue-200",
    bar: "from-blue-500 to-cyan-400",
  },
  {
    iconBg: "bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white",
    border: "hover:border-emerald-200",
    bar: "from-emerald-500 to-teal-400",
  },
  {
    iconBg: "bg-violet-50 text-violet-600 group-hover:bg-violet-600 group-hover:text-white",
    border: "hover:border-violet-200",
    bar: "from-violet-500 to-purple-400",
  },
  {
    iconBg: "bg-amber-50 text-amber-600 group-hover:bg-amber-500 group-hover:text-white",
    border: "hover:border-amber-200",
    bar: "from-amber-500 to-orange-400",
  },
  {
    iconBg: "bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white",
    border: "hover:border-rose-200",
    bar: "from-rose-500 to-pink-400",
  },
  {
    iconBg: "bg-indigo-50 text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white",
    border: "hover:border-indigo-200",
    bar: "from-indigo-500 to-blue-400",
  },
];

export default function AdminDashboardPage() {
  const { data, isLoading } = useStats();
  const cards = adminMenu.filter((item) => item.key !== "dashboard");

  const totalRecords = data
    ? cards.reduce((sum, card) => sum + (Number(data[card.key]) || 0), 0)
    : 0;

  return (
    <div className="space-y-6 pb-8">
      <PageHeader
        title="Dashboard"
        subtitle="Overview of everything on your website"
      />

      {/* <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-secondary via-secondary to-primary p-6 text-white shadow-sm sm:p-7">
        <div className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-12 left-1/3 h-40 w-40 rounded-full bg-white/10 blur-2xl" />

        <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-medium backdrop-blur-sm">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Admin Overview
            </span>
            <h2 className="mt-3 text-xl font-bold sm:text-2xl">
              Welcome back, Admin!
            </h2>
            <p className="mt-1 text-sm text-white/80">
              Here&apos;s a quick snapshot of your website&apos;s current data and modules.
            </p>
          </div>

          <div className="rounded-xl border border-white/15 bg-white/10 px-5 py-3 backdrop-blur-sm sm:text-right">
            <p className="text-xs font-medium uppercase tracking-wider text-white/75">
              Total Entries
            </p>
            <p className="mt-0.5 text-3xl font-extrabold">
              {isLoading ? "—" : totalRecords.toLocaleString()}
            </p>
          </div>
        </div>
      </div> */}

      {isLoading && (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => (
            <div
              key={card.key}
              className="animate-pulse rounded-2xl border border-slate-100 bg-white p-5 shadow-sm"
            >
              <div className="flex items-start justify-between">
                <div className="h-12 w-12 rounded-xl bg-slate-200" />
                <div className="h-5 w-5 rounded bg-slate-100" />
              </div>
              <div className="mt-5 h-8 w-20 rounded bg-slate-200" />
              <div className="mt-2 h-4 w-28 rounded bg-slate-100" />
            </div>
          ))}
        </div>
      )}

      {!isLoading && data && (
        <>
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {cards.map((card, index) => {
              const Icon = card.icon;
              const theme = cardThemes[index % cardThemes.length];
              const value = Number(data[card.key] ?? 0);

              return (
                <Link
                  key={card.key}
                  href={card.href}
                  className={`group relative overflow-hidden rounded-2xl border border-slate-100 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${theme.border}`}
                >
                  <div className="flex items-start justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-105 ${theme.iconBg}`}
                    >
                      <Icon size={24} />
                    </span>

                    <svg
                      className="h-5 w-5 text-slate-300 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-secondary"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M7 17L17 7M17 7H7M17 7v10"
                      />
                    </svg>
                  </div>

                  <div className="mt-5">
                    <p className="text-3xl font-bold tracking-tight text-secondary">
                      {value.toLocaleString()}
                    </p>
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-sm font-medium text-slate-500">
                        {card.label}
                      </p>
                      <span className="text-xs font-medium text-slate-400 transition-colors group-hover:text-primary">
                        Manage
                      </span>
                    </div>
                  </div>

                  <span
                    className={`absolute bottom-0 left-0 h-1 w-0 bg-gradient-to-r transition-all duration-300 group-hover:w-full ${theme.bar}`}
                  />
                </Link>
              );
            })}
          </div>

          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-6">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h3 className="text-base font-bold text-secondary">
                  Quick Navigation
                </h3>
                <p className="text-xs text-slate-500">
                  Jump directly to any section to add, edit, or manage content
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {cards.map((card) => {
                const Icon = card.icon;
                return (
                  <Link
                    key={card.key}
                    href={card.href}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/70 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-primary/40 hover:bg-primary/5 hover:text-primary"
                  >
                    <Icon size={16} />
                    <span>{card.label}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </>
      )}
    </div>
  );
}