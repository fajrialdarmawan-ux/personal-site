import { projects } from "@/data/content";

export default function ProjectsPage() {
  return (
    <div className="py-16 sm:py-24">
      <h1 className="font-display text-3xl text-ink mb-2">Proyek</h1>
      <p className="text-ink-soft mb-10 max-w-md">
        Kumpulan proyek yang pernah saya kerjakan, dari tugas kuliah sampai project pribadi.
      </p>

      <div className="flex flex-col divide-y divide-line border-t border-b border-line">
        {projects.map((p) => (
          <article key={p.slug} className="py-6">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="font-display text-xl text-ink">{p.title}</h2>
              <span className="text-xs text-ink-soft shrink-0">{p.year}</span>
            </div>
            <p className="mt-2 text-sm text-ink-soft leading-relaxed max-w-lg">
              {p.description}
            </p>
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {p.stack.map((s) => (
                <span
                  key={s}
                  className="text-xs px-2 py-0.5 rounded-full bg-accent-soft text-accent"
                >
                  {s}
                </span>
              ))}
              <span className="text-xs text-ink-soft">· {p.status}</span>
            </div>
            {p.href && (
              <a
                href={p.href}
                target="_blank"
                rel="noreferrer"
                className="mt-3 inline-block text-sm text-accent hover:underline"
              >
                Lihat proyek →
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
