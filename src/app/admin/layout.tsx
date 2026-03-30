import Link from "next/link";
import { getCurrentUser, hasPermission } from "@/lib/auth";
import { getDb } from "@/lib/db";
import { logoutAction } from "@/lib/actions";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await getCurrentUser();

  if (!user) {
    return <div className="min-h-screen bg-sand">{children}</div>;
  }

  const db = await getDb();
  const can = (perm: Parameters<typeof hasPermission>[2]) => hasPermission(user, db, perm);

  const navItems = [
    { label: "Overview", href: "/admin" },
    { label: "Home", href: "/admin/content/home", perm: "home" },
    { label: "About", href: "/admin/content/about", perm: "about" },
    { label: "Services", href: "/admin/content/services", perm: "services" },
    { label: "Projects", href: "/admin/projects", perm: "projects" },
    { label: "Blog", href: "/admin/blog", perm: "blog" },
    { label: "News", href: "/admin/news", perm: "news" },
    { label: "Contact", href: "/admin/content/contact", perm: "contact" },
    { label: "Submissions", href: "/admin/submissions/contact", perm: "submissions" },
    { label: "Users", href: "/admin/users", perm: "users" },
  ];

  return (
    <div className="min-h-screen bg-sand">
      <div className="mx-auto flex w-full max-w-6xl gap-8 px-6 py-10">
        <aside className="sticky top-10 hidden h-fit w-56 flex-shrink-0 space-y-6 rounded-3xl border border-white/60 bg-white/80 p-6 shadow-lg md:block">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Admin</p>
            <p className="text-lg font-semibold text-slate-900">Zuheir</p>
            <p className="text-xs text-slate-500">Signed in as {user.name}</p>
          </div>
          <nav className="flex flex-col gap-2 text-sm">
            {navItems
              .filter((item) => !item.perm || can(item.perm as Parameters<typeof hasPermission>[2]))
              .map((item) => (
                <Link key={item.href} href={item.href} className="rounded-xl px-3 py-2 text-slate-700 hover:bg-slate-100">
                  {item.label}
                </Link>
              ))}
          </nav>
          <form action={logoutAction} className="text-xs">
            <button className="w-full rounded-xl border border-slate-200 px-3 py-2 text-slate-500">
              Sign out
            </button>
          </form>
        </aside>
        <div className="flex-1">{children}</div>
      </div>
    </div>
  );
}

