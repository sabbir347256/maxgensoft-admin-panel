"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import FormField from "../form/FormField";

const buildRules = (field) => ({
  required: field.required ? `${field.label} is required` : false,
  valueAsNumber: field.type === "number",
  min:
    field.type === "number"
      ? { value: 0, message: "Must be 0 or more" }
      : undefined,
  pattern:
    field.type === "email"
      ? { value: /\S+@\S+\.\S+/, message: "Enter a valid email" }
      : undefined,
});

export default function ResourceForm({
  fields,
  defaultValues,
  onSubmit,
  onCancel,
  submitting,
  submitLabel = "Save",
}) {
  const {
    register,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({ defaultValues });

  const [filePreviews, setFilePreviews] = useState({});

  useEffect(() => {
    return () => {
      Object.values(filePreviews).forEach((url) => {
        if (url && url.startsWith("blob:")) URL.revokeObjectURL(url);
      });
    };
  }, [filePreviews]);

  const handleFileChange = (field, event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    clearErrors(field.name);
    setValue(field.name, file, { shouldDirty: true, shouldValidate: true });

    const previewUrl = URL.createObjectURL(file);
    setFilePreviews((prev) => {
      if (prev[field.name]?.startsWith("blob:")) {
        URL.revokeObjectURL(prev[field.name]);
      }
      return { ...prev, [field.name]: previewUrl };
    });
  };

  const handleFormSubmit = (values) => {
    for (const field of fields) {
      if (field.type === "file" && field.required) {
        const val = values[field.name];
        const hasExisting = Boolean(defaultValues?.[field.name]);
        const isFile = typeof File !== "undefined" && val instanceof File;
        if (!isFile && !hasExisting) {
          setError(field.name, {
            type: "required",
            message: `${field.label} is required`,
          });
          return;
        }
      }
    }
    onSubmit(values);
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="grid gap-4 sm:grid-cols-2"
    >
      {fields.map((field) => {
        if (field.type === "file") {
          const existingSrc = defaultValues?.[field.name];
          const preview =
            filePreviews[field.name] ||
            (typeof existingSrc === "string" ? existingSrc : "");

          return (
            <div key={field.name} className={field.full ? "sm:col-span-2" : ""}>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {field.label}{" "}
                {field.required && <span className="text-red-500">*</span>}
              </label>
              <input
                type="file"
                accept={field.accept || "image/*"}
                onChange={(e) => handleFileChange(field, e)}
                className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-4 file:rounded-md file:border-0 file:bg-primary file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:opacity-90"
              />
              {preview && (
                <img
                  src={preview}
                  alt={field.label}
                  className="mt-2 h-24 w-36 rounded-lg border border-slate-200 object-cover"
                />
              )}
              {errors[field.name]?.message && (
                <p className="mt-1 text-xs text-red-600">
                  {errors[field.name]?.message}
                </p>
              )}
            </div>
          );
        }

        return (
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
        );
      })}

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
