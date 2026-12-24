"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const subjectOptions = [
  { label: "Web Development", value: "Web Development" },
  { label: "Mobile App Development", value: "Mobile App Development" },
  { label: "UI/UX Design", value: "UI/UX Design" },
  { label: "Digital Marketing", value: "Digital Marketing" },
  { label: "SEO & Analytics", value: "SEO & Analytics" },
  { label: "Cloud & DevOps", value: "Cloud & DevOps" },
  { label: "Cybersecurity", value: "Cybersecurity" },
];

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "subject", label: "Subject" },
  { key: "details", label: "Details" },
];

const fields = [
  {
    name: "subject",
    label: "Subject",
    type: "select",
    required: true,
    options: subjectOptions,
    full: true,
  },
  {
    name: "image",
    label: "Service Image",
    type: "file",
    accept: "image/*",
    required: true,
    full: true,
  },
  {
    name: "details",
    label: "Details",
    type: "textarea",
    rows: 6,
    required: true,
    full: true,
  },
];

const toForm = (row) => ({
  subject: row.subject || row.title || "Web Development",
  image: row.image || "",
  details: row.details || row.description || "",
});

const fromForm = (values, editing) => {
  const subject = values.subject || "Web Development";
  const details = values.details || "";
  const payload = {
    subject,
    title: subject,
    description: details.slice(0, 220),
    details,
  };

  if (typeof File !== "undefined" && values.image instanceof File) {
    payload.image = values.image;
  } else if (!editing) {
    payload.image = values.image;
  }

  return payload;
};

export default function AdminServicesPage() {
  return (
    <ResourceManager
      title="Services"
      singular="Service"
      resource="services"
      columns={columns}
      fields={fields}
      toForm={toForm}
      fromForm={fromForm}
    />
  );
}
