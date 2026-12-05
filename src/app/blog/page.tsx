import Link from "next/link";
import { posts } from "@/data/content";

export default function BlogPage() {
  return (
    <div className="py-16 sm:py-24">
      <h1 className="font-display text-3xl text-ink mb-2">Tulisan</h1>
      <p className="text-ink-soft mb-10 max-w-md">
        Catatan tentang kuliah, project, dan hal-hal yang sedang saya pelajari.
      </p>

      <div className="flex flex-col divide-y divide-line border-t border-b border-line">
        {posts.map((p) => (
          <Link
            key={p.slug}
            href={`/blog/${p.slug}`}
            className="py-6 block group"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-xl text-ink group-hover:text-accent transition-colors">
                {p.title}
              </h2>
              <span className="text-xs text-ink-soft shrink-0">{p.date}</span>
            </div>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed max-w-lg">{p.excerpt}</p>
            <p className="mt-2 text-xs text-ink-soft">{p.readTime}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
