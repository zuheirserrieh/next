import Link from "next/link";
import { requirePermission } from "@/lib/auth";
import { deleteNewsAction } from "@/lib/actions";
import { formatDate } from "@/lib/utils";

export default async function AdminNewsPage() {
  const { db, allowed } = await requirePermission("news");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to manage News content.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="section-title">News</p>
          <h1 className="text-3xl text-slate-950">Manage news posts</h1>
        </div>
        <Link
          href="/admin/news/new"
          className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
        >
          Add Post
        </Link>
      </div>
      <div className="space-y-4">
        {db.news.map((post) => (
          <div key={post.id} className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{formatDate(post.publishedAt)}</p>
                <h2 className="text-xl text-slate-900">{post.title}</h2>
                <p className="text-sm text-slate-600">{post.excerpt}</p>
              </div>
              <div className="flex flex-col gap-3 text-xs">
                <Link href={`/admin/news/${post.id}`} className="text-copper">
                  Edit
                </Link>
                <form action={deleteNewsAction}>
                  <input type="hidden" name="id" value={post.id} />
                  <button className="text-red-500">Delete</button>
                </form>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
