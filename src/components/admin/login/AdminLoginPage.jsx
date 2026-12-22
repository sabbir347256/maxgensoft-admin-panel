"use client";

import { useForm } from "react-hook-form";
import { LogIn } from "lucide-react";
import useAuth from "@/hooks/useAuth";
import FormField from "../../shared/form/FormField";

export default function AdminLoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ defaultValues: { email: "", password: "" } });
  const { login } = useAuth();



  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-secondary via-primary-dark to-primary p-4">
      <form onSubmit={handleSubmit((values) => login.mutate(values))} noValidate className="w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl">
        <div className="mb-8 text-center">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-primary text-2xl font-extrabold text-white">M</span>
          <h1 className="mt-4 text-2xl">Admin Login</h1>
          <p className="mt-1 text-sm text-slate-500">Sign in to manage your website</p>
        </div>
        <div className="space-y-4">
          <FormField
            label="Email"
            name="email"
            type="email"
            placeholder="admin@maxgensoft.com"
            register={register}
            rules={{ required: "Email is required", pattern: { value: /\S+@\S+\.\S+/, message: "Enter a valid email" } }}
            error={errors.email?.message}
          />
          <FormField
            label="Password"
            name="password"
            type="password"
            placeholder="Enter your password"
            register={register}
            rules={{ required: "Password is required" }}
            error={errors.password?.message}
          />
        </div>
        <button type="submit" disabled={login.isPending} className="btn-primary mt-6 w-full">
          <LogIn size={18} />
          {login.isPending ? "Signing in..." : "Sign In"}
        </button>
      </form>
    </div>
  );
}
