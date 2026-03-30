import Image from "next/image";
import Link from "next/link";
import { getDb } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function NewsPage() {
  const db = await getDb();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <section className="space-y-4">
        <p className="section-title">News</p>
        <h1 className="text-4xl text-slate-950">Latest from Zuheir</h1>
        <p className="text-lg text-slate-600">Announcements, awards, and new market openings.</p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {db.news.map((post) => (
          <article key={post.id} className="glass-panel flex flex-col overflow-hidden">
            <Image
              src={post.coverImage}
              alt={post.title}
              width={1200}
              height={800}
              className="h-48 w-full object-cover"
            />
            <div className="flex flex-1 flex-col gap-3 p-6">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{formatDate(post.publishedAt)}</p>
              <h2 className="text-2xl text-slate-900">{post.title}</h2>
              <p className="text-sm text-slate-600">{post.excerpt}</p>
              <Link href={`/news/${post.slug}`} className="mt-auto text-sm font-semibold text-copper">
                Read update
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}


