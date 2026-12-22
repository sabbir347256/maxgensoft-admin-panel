"use client";

import { formatDate } from "@/lib/format";
import ResourceManager from "../../shared/admin/ResourceManager";

const badge = (active, text) => (
  <span
    className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${
      active ? "bg-green-50 text-green-600" : "bg-slate-100 text-slate-600"
    }`}
  >
    {text}
  </span>
);

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "role", label: "Role", render: (row) => badge(row.role === "superadmin", row.role) },
  { key: "isActive", label: "Status", render: (row) => badge(row.isActive, row.isActive ? "Active" : "Inactive") },
  { key: "createdAt", label: "Created", render: (row) => formatDate(row.createdAt) },
];

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "password", label: "Password (min 6 characters, empty keeps current)", type: "password", full: true },
  { name: "role", label: "Role", type: "select", required: true, options: ["admin", "superadmin"], defaultValue: "admin" },
  {
    name: "isActive",
    label: "Status",
    type: "select",
    required: true,
    options: [
      { value: "true", label: "Active" },
      { value: "false", label: "Inactive" },
    ],
    defaultValue: "true",
  },
];

const toForm = (row) => ({ ...row, password: "", isActive: String(row.isActive) });

const fromForm = (values) => {
  const { password, ...rest } = values;
  return { ...rest, isActive: values.isActive === "true", ...(password ? { password } : {}) };
};

export default function AdminUsersPage() {
  return (
    <ResourceManager
      title="Admin Users"
      singular="User"
      resource="users"
      columns={columns}
      fields={fields}
      toForm={toForm}
      fromForm={fromForm}
    />
  );
}
