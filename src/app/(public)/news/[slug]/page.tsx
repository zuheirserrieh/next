import Image from "next/image";
import { notFound } from "next/navigation";
import { getDb } from "@/lib/db";
import { formatDate } from "@/lib/utils";

export default async function NewsDetailPage({ params }: { params: { slug: string } }) {
  const db = await getDb();
  const post = db.news.find((item) => item.slug === params.slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="mx-auto w-full max-w-3xl space-y-8 px-6 py-16">
      <header className="space-y-4">
        <p className="section-title">News</p>
        <h1 className="text-4xl text-slate-950">{post.title}</h1>
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">{formatDate(post.publishedAt)}</p>
      </header>
      <Image
        src={post.coverImage}
        alt={post.title}
        width={1200}
        height={800}
        className="h-80 w-full rounded-3xl object-cover"
      />
      <article className="space-y-4 text-lg text-slate-600">
        {post.content.split("\n").map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </article>
    </div>
  );
}
