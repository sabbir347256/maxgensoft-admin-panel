"use client";

import { useForm } from "react-hook-form";
import FormField from "../form/FormField";

const buildRules = (field) => ({
  required: field.required ? `${field.label} is required` : false,
  valueAsNumber: field.type === "number",
  min: field.type === "number" ? { value: 0, message: "Must be 0 or more" } : undefined,
  pattern: field.type === "email" ? { value: /\S+@\S+\.\S+/, message: "Enter a valid email" } : undefined,
});

export default function ResourceForm({ fields, defaultValues, onSubmit, onCancel, submitting, submitLabel = "Save" }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues });

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-4 sm:grid-cols-2">
      {fields.map((field) => (
        <FormField
          key={field.name}
          name={field.name}
          label={field.label}
          type={field.type}
          options={field.options}
          rows={field.rows}
          placeholder={field.placeholder}
          register={register}
          rules={buildRules(field)}
          error={errors[field.name]?.message}
          className={field.full ? "sm:col-span-2" : ""}
        />
      ))}
      <div className="flex justify-end gap-3 sm:col-span-2">
        <button
          type="button"
          onClick={onCancel}
          className="rounded-lg border border-slate-300 px-5 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          Cancel
        </button>
        <button type="submit" disabled={submitting} className="btn-primary">
          {submitting ? "Saving..." : submitLabel}
        </button>
      </div>
    </form>
  );
}
