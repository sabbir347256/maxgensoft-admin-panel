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
  {
    name: "image",
    label: "Photo",
    type: "file",
    accept: "image/*",
    required: true,
    full: true,
  },
  { name: "bio", label: "Bio", type: "textarea", rows: 4, full: true },
];

const toForm = (row) => ({
  name: row.name || "",
  role: row.role || "",
  email: row.email || "",
  phone: row.phone || "",
  image: row.image || "",
  bio: row.bio || "",
});

const fromForm = (values, editing) => {
  const payload = {
    name: values.name,
    role: values.role,
    email: values.email,
    phone: values.phone || "",
    bio: values.bio || "",
  };

  if (typeof File !== "undefined" && values.image instanceof File) {
    payload.image = values.image;
  } else if (!editing) {
    payload.image = values.image;
  }

  return payload;
};

export default function AdminTeamPage() {
  return (
    <ResourceManager
      title="Team"
      singular="Member"
      resource="team"
      columns={columns}
      fields={fields}
      toForm={toForm}
      fromForm={fromForm}
    />
  );
}
