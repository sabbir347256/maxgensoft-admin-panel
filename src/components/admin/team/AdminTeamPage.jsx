"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Photo", type: "image" },
  { key: "name", label: "Name" },
  { key: "role", label: "Role" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Phone" },
];

const fields = [
  { name: "name", label: "Full Name", required: true },
  { name: "role", label: "Role", required: true },
  { name: "email", label: "Email", type: "email", required: true },
  { name: "phone", label: "Phone" },
  { name: "image", label: "Photo URL", type: "url", required: true, full: true },
  { name: "bio", label: "Bio", type: "textarea", rows: 4, full: true },
];

export default function AdminTeamPage() {
  return <ResourceManager title="Team" singular="Member" resource="team" columns={columns} fields={fields} />;
}
