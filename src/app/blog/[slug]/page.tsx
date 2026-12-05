import { posts } from "@/data/content";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <article className="py-16 sm:py-24 max-w-2xl">
      <p className="text-xs text-ink-soft">{post.date} · {post.readTime}</p>
      <h1 className="font-display text-3xl sm:text-4xl text-ink mt-2">{post.title}</h1>
      <div className="mt-3 flex gap-2">
        {post.tags.map((t) => (
          <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-accent-soft text-accent">
            {t}
          </span>
        ))}
      </div>
      <div className="prose prose-neutral mt-10 text-ink-soft leading-relaxed">
        <p>{post.excerpt}</p>
        <p className="mt-4 text-sm text-ink-soft/70">
          Ringkasan di atas menjadi gambaran awal penelitian. Isi pembahasan lengkap dapat ditambahkan pada versi berikutnya.
        </p>
      </div>
    </article>
  );
}
