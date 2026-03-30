import { requirePermission } from "@/lib/auth";
import { createUserAction, deleteUserAction, resetUserPasswordAction, updateUserRoleAction } from "@/lib/actions";

export default async function AdminUsersPage() {
  const { db, allowed } = await requirePermission("users");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to manage users.</div>;
  }

  return (
    <div className="space-y-8">
      <div>
        <p className="section-title">Users</p>
        <h1 className="text-3xl text-slate-950">Manage team access</h1>
      </div>

      <div className="rounded-3xl border border-dashed border-slate-300 bg-white/60 p-6">
        <h2 className="text-lg text-slate-900">Add new user</h2>
        <form action={createUserAction} className="mt-4 grid gap-4 md:grid-cols-4">
          <input name="name" placeholder="Full name" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm" />
          <input name="email" type="email" placeholder="Email" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm" />
          <input name="password" type="password" placeholder="Temp password" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm" />
          <select name="role" className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm">
            {db.roles.map((role) => (
              <option key={role.id} value={role.id}>
                {role.name}
              </option>
            ))}
          </select>
          <button className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white md:col-span-2">
            Create User
          </button>
        </form>
      </div>

      <div className="space-y-4">
        {db.users.map((user) => (
          <div key={user.id} className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-lg font-semibold text-slate-900">{user.name}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{user.email}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <form action={updateUserRoleAction} className="flex items-center gap-2">
                  <input type="hidden" name="userId" value={user.id} />
                  <select name="role" defaultValue={user.role} className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs">
                    {db.roles.map((role) => (
                      <option key={role.id} value={role.id}>
                        {role.name}
                      </option>
                    ))}
                  </select>
                  <button className="rounded-full bg-slate-900 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white">
                    Update Role
                  </button>
                </form>
                <form action={resetUserPasswordAction} className="flex items-center gap-2">
                  <input type="hidden" name="userId" value={user.id} />
                  <input
                    name="password"
                    placeholder="New password"
                    className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs"
                  />
                  <button className="rounded-full border border-slate-200 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-600">
                    Reset
                  </button>
                </form>
                {user.role !== "admin" && (
                  <form action={deleteUserAction}>
                    <input type="hidden" name="userId" value={user.id} />
                    <button className="text-red-500">Delete</button>
                  </form>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
