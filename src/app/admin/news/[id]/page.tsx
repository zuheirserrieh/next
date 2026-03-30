import { notFound } from "next/navigation";
import { requirePermission } from "@/lib/auth";
import { saveNewsAction } from "@/lib/actions";

export default async function AdminNewsDetailPage({ params }: { params: { id: string } }) {
  const { db, allowed } = await requirePermission("news");

  if (!allowed) {
    return <div className="text-sm text-slate-600">You do not have access to manage News content.</div>;
  }

  const isNew = params.id === "new";
  const post = db.news.find((item) => item.id === params.id);

  if (!isNew && !post) {
    notFound();
  }

  const data =
    post ??
    ({
      id: "",
      title: "",
      excerpt: "",
      content: "",
      coverImage: "/images/news-market.svg",
      publishedAt: new Date().toISOString().slice(0, 10),
    } as const);

  return (
    <div className="space-y-6">
      <div>
        <p className="section-title">News</p>
        <h1 className="text-3xl text-slate-950">{isNew ? "Add post" : "Edit post"}</h1>
      </div>
      <form action={saveNewsAction} className="space-y-5 rounded-3xl border border-white/60 bg-white/80 p-6">
        <input type="hidden" name="id" value={post?.id ?? ""} />
        <div className="grid gap-4 md:grid-cols-2">
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Title</label>
            <input
              name="title"
              defaultValue={data.title}
              required
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
          <div className="grid gap-2">
            <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Cover Image</label>
            <input
              name="coverImage"
              defaultValue={data.coverImage}
              className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
            />
          </div>
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Excerpt</label>
          <textarea
            name="excerpt"
            defaultValue={data.excerpt}
            className="min-h-[80px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Content</label>
          <textarea
            name="content"
            defaultValue={data.content}
            className="min-h-[160px] rounded-2xl border border-slate-200 bg-white p-3 text-sm"
          />
        </div>
        <div className="grid gap-2">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-500">Published Date (YYYY-MM-DD)</label>
          <input
            name="publishedAt"
            defaultValue={data.publishedAt}
            className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm"
          />
        </div>
        <button className="rounded-full bg-slate-900 px-6 py-3 text-xs font-semibold uppercase tracking-[0.3em] text-white">
          {isNew ? "Create Post" : "Save Post"}
        </button>
      </form>
    </div>
  );
}
