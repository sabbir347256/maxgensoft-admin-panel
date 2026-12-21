"use client";

import { Plus } from "lucide-react";

export default function PageHeader({ title, subtitle, onAdd, addLabel = "Add New" }) {
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
      <div>
        <h1 className="text-2xl">{title}</h1>
        {subtitle && <p className="mt-1 text-sm text-slate-500">{subtitle}</p>}
      </div>
      {onAdd && (
        <button onClick={onAdd} className="btn-primary">
          <Plus size={18} />
          {addLabel}
        </button>
      )}
    </div>
  );
}
