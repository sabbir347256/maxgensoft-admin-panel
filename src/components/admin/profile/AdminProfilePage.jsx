"use client";

import { useForm } from "react-hook-form";
import useMe from "@/hooks/useMe";
import useChangePassword from "@/hooks/useChangePassword";
import PageHeader from "../../shared/admin/PageHeader";
import FormField from "../../shared/form/FormField";
import Loader from "../../shared/ui/Loader";

export default function AdminProfilePage() {
  const { data, isLoading } = useMe();
  const changePassword = useChangePassword();
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ defaultValues: { oldPassword: "", newPassword: "", confirmPassword: "" } });

  const onSubmit = (values) =>
    changePassword.mutate(
      { oldPassword: values.oldPassword, newPassword: values.newPassword },
      { onSuccess: () => reset() }
    );

  return (
    <div>
      <PageHeader title="My Profile" subtitle="Your account details and password" />
      {isLoading && <Loader />}
      <div className="grid gap-6 lg:grid-cols-2">
        {data && (
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-lg">Account</h2>
            <dl className="space-y-3 text-sm">
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <dt className="font-semibold text-secondary">Name</dt>
                <dd>{data.name}</dd>
              </div>
              <div className="flex justify-between border-b border-slate-100 pb-3">
                <dt className="font-semibold text-secondary">Email</dt>
                <dd>{data.email}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="font-semibold text-secondary">Role</dt>
                <dd className="capitalize">{data.role}</dd>
              </div>
            </dl>
          </div>
        )}
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="rounded-xl bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg">Change Password</h2>
          <div className="space-y-4">
            <FormField
              label="Current Password"
              name="oldPassword"
              type="password"
              register={register}
              rules={{ required: "Current password is required" }}
              error={errors.oldPassword?.message}
            />
            <FormField
              label="New Password"
              name="newPassword"
              type="password"
              register={register}
              rules={{ required: "New password is required", minLength: { value: 6, message: "At least 6 characters" } }}
              error={errors.newPassword?.message}
            />
            <FormField
              label="Confirm New Password"
              name="confirmPassword"
              type="password"
              register={register}
              rules={{
                required: "Please confirm the new password",
                validate: (value) => value === watch("newPassword") || "Passwords do not match",
              }}
              error={errors.confirmPassword?.message}
            />
          </div>
          <button type="submit" disabled={changePassword.isPending} className="btn-primary mt-6">
            {changePassword.isPending ? "Saving..." : "Update Password"}
          </button>
        </form>
      </div>
    </div>
  );
}
