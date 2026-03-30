import Image from "next/image";
import Link from "next/link";
import { getDb } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function BlogPage() {
  const db = await getDb();

  return (
    <div className="mx-auto w-full max-w-6xl space-y-12 px-6 py-16">
      <section className="space-y-4">
        <p className="section-title">Blog</p>
        <h1 className="text-4xl text-slate-950">Studio insights and development playbooks</h1>
        <p className="text-lg text-slate-600">
          Our team publishes best practices, market research, and leasing guidance.
        </p>
      </section>
      <section className="grid gap-6 md:grid-cols-2">
        {db.blog.map((post) => (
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
              <Link href={`/blog/${post.slug}`} className="mt-auto text-sm font-semibold text-copper">
                Read full story
              </Link>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

