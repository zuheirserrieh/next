import { loginAction } from "@/lib/actions";
import { getCurrentUser } from "@/lib/auth";
import { redirect } from "next/navigation";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: { error?: string };
}) {
  const user = await getCurrentUser();
  if (user) redirect("/admin");

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-lg items-center px-6 py-16">
      <div className="glass-panel w-full space-y-6 p-8">
        <div>
          <p className="section-title">Admin Access</p>
          <h1 className="text-3xl text-slate-950">Zuheir Dashboard</h1>
          <p className="text-sm text-slate-600">
            Sign in with your credentials to manage site content.
          </p>
        </div>
        {searchParams.error && (
          <div className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
            Invalid email or password. Please try again.
          </div>
        )}
        <form action={loginAction} className="space-y-4">
          <input
            name="email"
            type="email"
            required
            placeholder="Email address"
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
          <input
            name="password"
            type="password"
            required
            placeholder="Password"
            className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
          <button className="w-full rounded-full bg-slate-900 px-4 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
            Sign in
          </button>
        </form>
        <div className="text-xs text-slate-500">
          Default admin: admin@zuheir.com / admin123
        </div>
      </div>
    </div>
  );
}

