"use client";

import { useMemo, useState } from "react";
import useResourceList from "@/hooks/useResourceList";
import useResourceMutations from "@/hooks/useResourceMutations";
import PageHeader from "./PageHeader";
import DataTable from "./DataTable";
import Modal from "./Modal";
import ConfirmDialog from "./ConfirmDialog";
import ResourceForm from "./ResourceForm";

const hasFileValue = (obj) =>
  Object.values(obj || {}).some(
    (value) => typeof File !== "undefined" && value instanceof File,
  );

const toFormData = (payload) => {
  const formData = new FormData();
  Object.entries(payload || {}).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    if (typeof File !== "undefined" && value instanceof File) {
      formData.append(key, value);
    } else if (Array.isArray(value)) {
      formData.append(key, JSON.stringify(value));
    } else {
      formData.append(key, String(value));
    }
  });
  return formData;
};

export default function ResourceManager({
  title,
  singular,
  resource,
  columns,
  fields,
  toForm,
  fromForm,
  canCreate = true,
}) {
  const { data = [], isLoading } = useResourceList(resource);
  const { create, update, remove } = useResourceMutations(resource);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const emptyValues = useMemo(
    () =>
      Object.fromEntries(
        fields.map((field) => [field.name, field.defaultValue ?? ""]),
      ),
    [fields],
  );
  const defaultValues = editing
    ? toForm
      ? toForm(editing)
      : editing
    : emptyValues;

  const closeForm = () => {
    setFormOpen(false);
    setEditing(null);
  };

  const openCreate = () => {
    setEditing(null);
    setFormOpen(true);
  };

  const openEdit = (row) => {
    setEditing(row);
    setFormOpen(true);
  };

  const submit = (values) => {
    if (create.isPending || update.isPending) return;
    const payload = fromForm ? fromForm(values, editing) : values;
    const id = editing?.id || editing?._id;
    const isMultipart = hasFileValue(payload);

    if (id) {
      const body = isMultipart ? toFormData(payload) : payload;
      update.mutate(
        { id, data: body, ...(isMultipart ? {} : payload) },
        { onSuccess: closeForm },
      );
    } else {
      const body = isMultipart ? toFormData(payload) : payload;
      create.mutate(body, { onSuccess: closeForm });
    }
  };

  const confirmDelete = () => {
    if (!deleting || remove.isPending) return;
    const id = deleting.id || deleting?._id;
    remove.mutate(id, { onSuccess: () => setDeleting(null) });
  };

  return (
    <div>
      <PageHeader
        title={title}
        subtitle={`${data.length} total`}
        onAdd={canCreate ? openCreate : undefined}
        addLabel={`Add ${singular}`}
      />
      <DataTable
        columns={columns}
        rows={data}
        loading={isLoading}
        onEdit={openEdit}
        onDelete={setDeleting}
        searchPlaceholder={`Search ${title.toLowerCase()}...`}
      />
      <Modal
        open={formOpen}
        title={editing ? `Edit ${singular}` : `Add ${singular}`}
        onClose={closeForm}
      >
        <ResourceForm
          key={editing?.id || editing?._id || "new"}
          fields={fields}
          defaultValues={defaultValues}
          onSubmit={submit}
          onCancel={closeForm}
          submitting={create.isPending || update.isPending}
          submitLabel={editing ? "Update" : "Create"}
        />
      </Modal>
      <ConfirmDialog
        open={Boolean(deleting)}
        title={`Delete ${singular}`}
        message={`Are you sure you want to delete this ${singular.toLowerCase()}? This action cannot be undone.`}
        loading={remove.isPending}
        onConfirm={confirmDelete}
        onCancel={() => setDeleting(null)}
      />
    </div>
  );
}
