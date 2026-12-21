"use client";

import { formatDate } from "@/lib/format";
import ResourceManager from "../../shared/admin/ResourceManager";

const statusStyles = {
  new: "bg-blue-50 text-blue-600",
  read: "bg-amber-50 text-amber-600",
  replied: "bg-green-50 text-green-600",
};

const columns = [
  { key: "name", label: "Name" },
  { key: "email", label: "Email" },
  { key: "subject", label: "Subject" },
  { key: "message", label: "Message" },
  {
    key: "status",
    label: "Status",
    render: (row) => (
      <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusStyles[row.status] || "bg-slate-100 text-slate-600"}`}>
        {row.status}
      </span>
    ),
  },
  { key: "createdAt", label: "Received", render: (row) => formatDate(row.createdAt) },
];

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone" },
  { name: "subject", label: "Subject", required: true },
  { name: "status", label: "Status", type: "select", required: true, options: ["new", "read", "replied"], defaultValue: "new" },
  { name: "message", label: "Message", type: "textarea", rows: 5, required: true, full: true },
];

export default function AdminMessagesPage() {
  return (
    <ResourceManager
      title="Messages"
      singular="Message"
      resource="messages"
      columns={columns}
      fields={fields}
      canCreate={false}
    />
  );
}
