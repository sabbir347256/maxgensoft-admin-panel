"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Title" },
  { key: "category", label: "Category" },
  { key: "client", label: "Client" },
  { key: "description", label: "Description" },
];

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "category", label: "Category", required: true },
  { name: "client", label: "Client" },
  { name: "image", label: "Image URL", type: "url", required: true },
  { name: "description", label: "Short Description", type: "textarea", rows: 3, required: true, full: true },
  { name: "details", label: "Details", type: "textarea", rows: 6, full: true },
];

export default function AdminProjectsPage() {
  return <ResourceManager title="Projects" singular="Project" resource="projects" columns={columns} fields={fields} />;
}
