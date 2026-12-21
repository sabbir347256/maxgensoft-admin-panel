"use client";

export default function FormField({
  label,
  name,
  type = "text",
  register,
  error,
  options = [],
  rules,
  placeholder,
  rows = 4,
  className = "",
}) {
  const field = register(name, rules);
  const base = `w-full rounded-lg border bg-white px-4 py-2.5 text-sm text-slate-700 outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 ${
    error ? "border-red-400" : "border-slate-300"
  }`;

  let control;
  if (type === "textarea") {
    control = <textarea rows={rows} placeholder={placeholder} className={base} {...field} />;
  } else if (type === "select") {
    control = (
      <select className={base} {...field}>
        <option value="">Select {label}</option>
        {options.map((option) => {
          const value = typeof option === "string" ? option : option.value;
          const text = typeof option === "string" ? option : option.label;
          return (
            <option key={value} value={value}>
              {text}
            </option>
          );
        })}
      </select>
    );
  } else {
    control = (
      <input
        type={type}
        step={type === "number" ? "any" : undefined}
        placeholder={placeholder}
        className={base}
        {...field}
      />
    );
  }

  return (
    <div className={className}>
      {label && <label className="mb-1.5 block text-sm font-medium text-slate-700">{label}</label>}
      {control}
      {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
    </div>
  );
}
