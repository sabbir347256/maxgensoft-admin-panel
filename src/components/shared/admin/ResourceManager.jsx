"use client";

import { useMemo, useState } from "react";
import useResourceList from "@/hooks/useResourceList";
import useResourceMutations from "@/hooks/useResourceMutations";
import PageHeader from "./PageHeader";
import DataTable from "./DataTable";
import Modal from "./Modal";
import ConfirmDialog from "./ConfirmDialog";
import ResourceForm from "./ResourceForm";

export default function ResourceManager({ title, singular, resource, columns, fields, toForm, fromForm, canCreate = true }) {
  const { data = [], isLoading } = useResourceList(resource);
  const { create, update, remove } = useResourceMutations(resource);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null);
  const [deleting, setDeleting] = useState(null);

  const emptyValues = useMemo(() => Object.fromEntries(fields.map((field) => [field.name, field.defaultValue ?? ""])), [fields]);
  const defaultValues = editing ? (toForm ? toForm(editing) : editing) : emptyValues;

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
    const payload = fromForm ? fromForm(values) : values;
    const id = editing?.id;
    if (id) update.mutate({ id, ...payload }, { onSuccess: closeForm });
    else create.mutate(payload, { onSuccess: closeForm });
  };

  const confirmDelete = () => {
    if (!deleting || remove.isPending) return;
    const id = deleting.id;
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
      <Modal open={formOpen} title={editing ? `Edit ${singular}` : `Add ${singular}`} onClose={closeForm}>
        <ResourceForm
          key={editing?.id ?? "new"}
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
