"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Photo", type: "image" },
  { key: "name", label: "Name" },
  { key: "designation", label: "Designation" },
  { key: "message", label: "Message" },
];

const fields = [
  { name: "name", label: "Name", required: true },
  { name: "designation", label: "Designation", required: true },
  { name: "image", label: "Photo URL", type: "url", required: true, full: true },
  { name: "message", label: "Message", type: "textarea", rows: 4, required: true, full: true },
];

export default function AdminTestimonialsPage() {
  return (
    <ResourceManager title="Testimonials" singular="Testimonial" resource="testimonials" columns={columns} fields={fields} />
  );
}
