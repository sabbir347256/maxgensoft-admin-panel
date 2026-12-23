"use client";

import { formatDate } from "@/lib/format";
import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "title", label: "Title" },
  { key: "date", label: "Date", render: (row) => formatDate(row.date) },
  { key: "youtubeLink", label: "YouTube Link" },
  { key: "description", label: "Description" },
];

const fields = [
  { name: "title", label: "Title", required: true, full: true },
  { name: "date", label: "Date", type: "date", required: true },
  {
    name: "image",
    label: "Image",
    type: "file",
    accept: "image/*",
    required: true,
  },
  {
    name: "youtubeLink",
    label: "YouTube Link",
    type: "url",
    placeholder: "https://www.youtube.com/watch?v=...",
    full: true,
  },
  {
    name: "description",
    label: "Description",
    type: "textarea",
    rows: 6,
    required: true,
    full: true,
  },
];

const toForm = (row) => ({
  title: row.title || "",
  date: row.date ? String(row.date).slice(0, 10) : "",
  image: row.image || "",
  youtubeLink: row.youtubeLink || "",
  description: row.description || "",
});

const fromForm = (values, editing) => {
  const payload = {
    title: values.title,
    date: values.date,
    youtubeLink: values.youtubeLink || "",
    description: values.description,
  };

  if (typeof File !== "undefined" && values.image instanceof File) {
    payload.image = values.image;
  } else if (!editing) {
    payload.image = values.image;
  }

  return payload;
};

export default function AdminBlogsPage() {
  return (
    <ResourceManager
      title="Blogs"
      singular="Blog"
      resource="blogs"
      columns={columns}
      fields={fields}
      toForm={toForm}
      fromForm={fromForm}
    />
  );
}
