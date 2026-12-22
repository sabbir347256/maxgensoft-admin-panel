"use client";

import { formatDate } from "@/lib/format";
import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Title" },
  { key: "author", label: "Author" },
  { key: "date", label: "Date", render: (row) => formatDate(row.date) },
  { key: "comments", label: "Comments" },
];

const fields = [
  { name: "title", label: "Title", required: true, full: true },
  { name: "author", label: "Author", required: true, defaultValue: "maxgensoft" },
  { name: "date", label: "Date", type: "date", required: true },
  { name: "comments", label: "Comments", type: "number", defaultValue: 0 },
  { name: "image", label: "Image URL", type: "url", required: true },
  { name: "excerpt", label: "Excerpt", type: "textarea", rows: 3, required: true, full: true },
  { name: "content", label: "Content", type: "textarea", rows: 8, required: true, full: true },
];

const toForm = (row) => ({ ...row, date: row.date ? String(row.date).slice(0, 10) : "" });

export default function AdminBlogsPage() {
  return (
    <ResourceManager title="Blogs" singular="Blog" resource="blogs" columns={columns} fields={fields} toForm={toForm} />
  );
}
