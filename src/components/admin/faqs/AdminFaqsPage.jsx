"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "question", label: "Question" },
  { key: "answer", label: "Answer" },
];

const fields = [
  { name: "question", label: "Question", required: true, full: true },
  { name: "answer", label: "Answer", type: "textarea", rows: 5, required: true, full: true },
];

export default function AdminFaqsPage() {
  return <ResourceManager title="FAQs" singular="FAQ" resource="faqs" columns={columns} fields={fields} />;
}
