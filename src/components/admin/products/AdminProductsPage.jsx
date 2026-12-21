"use client";

import ResourceManager from "../../shared/admin/ResourceManager";

const columns = [
  { key: "image", label: "Image", type: "image" },
  { key: "name", label: "Name" },
  { key: "category", label: "Category" },
  { key: "price", label: "Price", render: (row) => `$${row.price}` },
  { key: "stock", label: "Stock" },
];

const fields = [
  { name: "name", label: "Product Name", required: true },
  { name: "category", label: "Category", required: true },
  { name: "price", label: "Price ($)", type: "number", required: true },
  { name: "stock", label: "Stock", type: "number", required: true },
  { name: "image", label: "Image URL", type: "url", required: true, full: true },
  { name: "description", label: "Description", type: "textarea", rows: 4, required: true, full: true },
];

export default function AdminProductsPage() {
  return <ResourceManager title="Products" singular="Product" resource="products" columns={columns} fields={fields} />;
}
