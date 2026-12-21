"use client";

import { useMemo, useState } from "react";
import { ChevronLeft, ChevronRight, Pencil, Search, Trash2 } from "lucide-react";
import useDebounce from "@/hooks/useDebounce";
import Img from "../ui/Img";
import Loader from "../ui/Loader";

const pageSize = 8;

const toText = (value) => (Array.isArray(value) ? value.join(" ") : String(value ?? ""));

export default function DataTable({ columns, rows, loading, onEdit, onDelete, searchPlaceholder = "Search..." }) {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const query = useDebounce(search, 250).trim().toLowerCase();

  const filtered = useMemo(() => {
    if (!query) return rows;
    return rows.filter((row) => columns.some((column) => column.key && toText(row[column.key]).toLowerCase().includes(query)));
  }, [rows, columns, query]);

  const pages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const current = Math.min(page, pages);
  const start = (current - 1) * pageSize;
  const visible = filtered.slice(start, start + pageSize);

  const renderCell = (column, row) => {
    if (column.render) return column.render(row);
    if (column.type === "image") return <Img src={row[column.key]} className="h-12 w-12 rounded-lg object-cover" />;
    const value = row[column.key];
    return <span className="line-clamp-2 max-w-xs">{value === undefined || value === "" ? "-" : toText(value)}</span>;
  };

  return (
    <div className="rounded-xl bg-white shadow-sm">
      <div className="border-b border-slate-100 p-4">
        <div className="relative max-w-sm">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder={searchPlaceholder}
            className="w-full rounded-lg border border-slate-300 py-2.5 pl-9 pr-4 text-sm outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
          />
        </div>
      </div>

      {loading ? (
        <Loader className="py-16" />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
              <tr>
                <th className="px-5 py-3">#</th>
                {columns.map((column) => (
                  <th key={column.label} className="px-5 py-3">
                    {column.label}
                  </th>
                ))}
                {(onEdit || onDelete) && <th className="px-5 py-3 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {visible.length === 0 && (
                <tr>
                  <td colSpan={columns.length + 2} className="px-5 py-12 text-center text-slate-500">
                    No records found
                  </td>
                </tr>
              )}
              {visible.map((row, index) => (
                <tr key={row.id} className="hover:bg-slate-50">
                  <td className="px-5 py-3 text-slate-400">{start + index + 1}</td>
                  {columns.map((column) => (
                    <td key={column.label} className="px-5 py-3 align-middle">
                      {renderCell(column, row)}
                    </td>
                  ))}
                  {(onEdit || onDelete) && (
                    <td className="px-5 py-3">
                      <div className="flex justify-end gap-2">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(row)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-100"
                            aria-label="Edit"
                          >
                            <Pencil size={16} />
                          </button>
                        )}
                        {onDelete && (
                          <button
                            onClick={() => onDelete(row)}
                            className="flex h-9 w-9 items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                            aria-label="Delete"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 px-5 py-3 text-sm text-slate-500">
        <span>
          {filtered.length === 0 ? 0 : start + 1}-{Math.min(start + pageSize, filtered.length)} of {filtered.length}
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(current - 1)}
            disabled={current <= 1}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40"
          >
            <ChevronLeft size={16} />
          </button>
          <span>
            {current} / {pages}
          </span>
          <button
            onClick={() => setPage(current + 1)}
            disabled={current >= pages}
            className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 disabled:opacity-40"
          >
            <ChevronRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
