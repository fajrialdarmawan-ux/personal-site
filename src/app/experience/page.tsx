import { experience, skills } from "@/data/content";

export default function ExperiencePage() {
  return (
    <div className="py-16 sm:py-24">
      <h1 className="font-display text-3xl text-ink mb-2">Pengalaman</h1>
      <p className="text-ink-soft mb-10 max-w-md">
        Pengalaman kerja dan organisasi yang membentuk cara saya bekerja.
      </p>

      <ol className="relative border-l border-line pl-6 flex flex-col gap-10">
        {experience.map((e, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[27px] top-1.5 w-2.5 h-2.5 rounded-full bg-accent" />
            <p className="text-xs uppercase tracking-wide text-ink-soft">{e.type} · {e.period}</p>
            <h2 className="font-display text-xl text-ink mt-1">{e.role}</h2>
            <p className="text-sm text-ink-soft">{e.org} — {e.location}</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-ink-soft leading-relaxed list-disc pl-4">
              {e.points.map((pt, j) => (
                <li key={j}>{pt}</li>
              ))}
            </ul>
            <div className="mt-3 flex flex-wrap gap-2">
              {e.tags.map((t) => (
                <span key={t} className="text-xs px-2 py-0.5 rounded-full bg-accent-soft text-accent">
                  {t}
                </span>
              ))}
            </div>
          </li>
        ))}
      </ol>

      <section className="mt-20">
        <h2 className="font-display text-2xl text-ink mb-6">Skill Teknis</h2>
        <div className="grid sm:grid-cols-2 gap-x-8 gap-y-6">
          {Object.entries(skills).map(([category, items]) => (
            <div key={category}>
              <h3 className="text-sm text-ink-soft mb-2">{category}</h3>
              <div className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <span
                    key={s}
                    className="text-sm px-2.5 py-1 rounded-md border border-line text-ink"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
