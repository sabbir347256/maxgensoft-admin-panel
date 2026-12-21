"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "name", label: "Plan" },
  { key: "price", label: "Price", render: (row) => `$${row.price}` },
  { key: "period", label: "Period" },
  { key: "featured", label: "Featured" },
  { key: "features", label: "Features" },
];

const fields = [
  { name: "name", label: "Plan Name", required: true },
  { name: "price", label: "Price ($)", type: "number", required: true },
  { name: "period", label: "Period", type: "select", required: true, options: ["Monthly", "Yearly"], defaultValue: "Monthly" },
  { name: "featured", label: "Featured", type: "select", required: true, options: ["yes", "no"], defaultValue: "no" },
  { name: "features", label: "Features (one per line)", type: "textarea", rows: 6, required: true, full: true },
];

const toForm = (row) => ({ ...row, features: (row.features || []).join("\n") });

const fromForm = (values) => ({
  ...values,
  features: String(values.features)
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean),
});

export default function AdminPricingPage() {
  return (
    <ResourceManager
      title="Pricing"
      singular="Plan"
      resource="pricing"
      columns={columns}
      fields={fields}
      toForm={toForm}
      fromForm={fromForm}
    />
  );
}
