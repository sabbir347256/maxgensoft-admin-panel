import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 p-4 text-center">
      <p className="text-8xl font-extrabold text-primary">404</p>
      <h1 className="mt-4 text-3xl">Page Not Found</h1>
      <Link href="/admin" className="btn-primary mt-8">
        Back To Dashboard
      </Link>
    </div>
  );
}
