import Link from "next/link";
import { requirePermission } from "@/lib/auth";
import { deleteBlogAction } from "@/lib/actions";
import { formatDate } from "@/lib/utils";

export default async function AdminBlogPage() {
  const { db, allowed } = await requirePermission("blog");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to manage Blog content.</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="section-title">Blog</p>
          <h1 className="text-3xl text-slate-950">Manage blog posts</h1>
        </div>
        <Link
          href="/admin/blog/new"
          className="rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-white"
        >
          Add Post
        </Link>
      </div>
      <div className="space-y-4">
        {db.blog.map((post) => (
          <div key={post.id} className="rounded-3xl border border-white/60 bg-white/80 p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{formatDate(post.publishedAt)}</p>
                <h2 className="text-xl text-slate-900">{post.title}</h2>
                <p className="text-sm text-slate-600">{post.excerpt}</p>
              </div>
              <div className="flex flex-col gap-3 text-xs">
                <Link href={`/admin/blog/${post.id}`} className="text-copper">
                  Edit
                </Link>
                <form action={deleteBlogAction}>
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
