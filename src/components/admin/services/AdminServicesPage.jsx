"use client";

import ResourceManager from "../../shared/admin/ResourceManager";
import { serviceIconOptions } from "../../shared/ui/ServiceIcon";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Title" },
  { key: "icon", label: "Icon" },
  { key: "description", label: "Description" },
];

const fields = [
  { name: "title", label: "Title", required: true },
  { name: "icon", label: "Icon", type: "select", required: true, options: serviceIconOptions },
  { name: "image", label: "Image URL", type: "url", required: true, full: true },
  { name: "description", label: "Short Description", type: "textarea", rows: 3, required: true, full: true },
  { name: "details", label: "Details", type: "textarea", rows: 6, full: true },
];

export default function AdminServicesPage() {
  return <ResourceManager title="Services" singular="Service" resource="services" columns={columns} fields={fields} />;
}
