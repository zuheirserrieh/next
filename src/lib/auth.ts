import crypto from "crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getDb, updateDb, User } from "./db";
import { verifyPassword } from "./security";
import { Permission } from "./permissions";

const SESSION_COOKIE = "zuheir_session";
const SESSION_TTL_DAYS = 7;

export async function signIn(email: string, password: string): Promise<User | null> {
  const db = await getDb();
  const user = db.users.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!user) return null;
  if (!verifyPassword(password, user.passwordHash)) return null;

  const token = crypto.randomUUID();
  const expires = new Date();
  expires.setDate(expires.getDate() + SESSION_TTL_DAYS);

  await updateDb((draft) => {
    draft.sessions.push({
      token,
      userId: user.id,
      expiresAt: expires.toISOString(),
    });
  });

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    expires,
  });

  return user;
}

export async function signOut(): Promise<void> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (token) {
    await updateDb((draft) => {
      draft.sessions = draft.sessions.filter((session) => session.token !== token);
    });
  }
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCurrentUser(): Promise<User | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) return null;

  const db = await getDb();
  const session = db.sessions.find((item) => item.token === token);
  if (!session) return null;

  if (new Date(session.expiresAt).getTime() < Date.now()) {
    await updateDb((draft) => {
      draft.sessions = draft.sessions.filter((item) => item.token !== token);
    });
    return null;
  }

  return db.users.find((item) => item.id === session.userId) ?? null;
}

export async function requireUser(): Promise<{ user: User; db: Awaited<ReturnType<typeof getDb>> }> {
  const user = await getCurrentUser();
  if (!user) redirect("/admin/login");
  const db = await getDb();
  return { user, db };
}

export function hasPermission(user: User, db: Awaited<ReturnType<typeof getDb>>, permission: Permission): boolean {
  const role = db.roles.find((item) => item.id === user.role);
  if (!role) return false;
  if (role.permissions.includes("*")) return true;
  return role.permissions.includes(permission);
}

export async function requirePermission(permission: Permission): Promise<{
  user: User;
  db: Awaited<ReturnType<typeof getDb>>;
  allowed: boolean;
}> {
  const { user, db } = await requireUser();
  return { user, db, allowed: hasPermission(user, db, permission) };
}


