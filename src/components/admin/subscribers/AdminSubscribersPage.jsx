"use client";

import { formatDate } from "@/lib/format";
import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "email", label: "Email" },
  { key: "createdAt", label: "Subscribed On", render: (row) => formatDate(row.createdAt) },
];

const fields = [{ name: "email", label: "Email", type: "email", required: true, full: true }];

export default function AdminSubscribersPage() {
  return (
    <ResourceManager title="Subscribers" singular="Subscriber" resource="subscribers" columns={columns} fields={fields} />
  );
}
