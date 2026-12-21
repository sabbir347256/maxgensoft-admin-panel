"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Title" },
];

const fields = [
  { name: "title", label: "Title", required: true, full: true },
  { name: "image", label: "Image URL", type: "url", required: true, full: true },
];

export default function AdminGalleryPage() {
  return <ResourceManager title="Gallery" singular="Image" resource="gallery" columns={columns} fields={fields} />;
}
