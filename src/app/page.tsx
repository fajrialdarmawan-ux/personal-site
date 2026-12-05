import Link from "next/link";
import { profile, projects, experience } from "@/data/content";

export default function Home() {
  const latestExperience = experience[0];

  return (
    <div className="py-16 sm:py-24">
      {/* Hero */}
      <section className="grid items-center gap-10 md:grid-cols-[minmax(0,1fr)_260px]">
        <div>
          <p className="text-sm text-ink-soft mb-4">{profile.location}</p>
          <h1 className="font-display text-4xl sm:text-5xl leading-[1.1] text-ink max-w-xl">
            Halo, saya {profile.name.split(" ")[0]}.
          </h1>
          <p className="mt-5 text-lg text-ink-soft max-w-md leading-relaxed">
            {profile.tagline}
          </p>
          <div className="mt-8 flex flex-wrap gap-3 text-sm">
            {profile.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 border border-line rounded-full hover:border-accent hover:text-accent transition-colors"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
        <div className="relative mx-auto aspect-[4/5] w-full max-w-[260px]">
          <div className="absolute inset-4 rounded-[2rem] bg-accent-soft" />
          <img
            src={profile.image}
            alt={profile.imageAlt}
            className="relative h-full w-full rounded-[2rem] border border-line object-cover shadow-[0_18px_50px_rgba(26,29,24,0.12)]"
          />
        </div>
      </section>

      {/* Currently */}
      {latestExperience && (
        <section className="mt-16 border-l-2 border-accent pl-5">
          <p className="text-xs uppercase tracking-wide text-ink-soft">Saat ini</p>
          <p className="mt-1 text-ink">
            {latestExperience.role} di {latestExperience.org}
          </p>
          <p className="text-sm text-ink-soft">{latestExperience.period}</p>
        </section>
      )}

      {/* Projects preview */}
      <section className="mt-20">
        <div className="flex items-baseline justify-between mb-6">
          <h2 className="font-display text-2xl text-ink">Proyek</h2>
          <Link href="/projects" className="text-sm text-accent hover:underline">
            Semua proyek
          </Link>
        </div>
        <div className="flex flex-col divide-y divide-line border-t border-b border-line">
          {projects.slice(0, 3).map((p) => (
            <div key={p.slug} className="py-5">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-ink">{p.title}</h3>
                <span className="text-xs text-ink-soft shrink-0">{p.year}</span>
              </div>
              <p className="mt-1 text-sm text-ink-soft leading-relaxed">{p.description}</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="text-xs px-2 py-0.5 rounded-full bg-accent-soft text-accent"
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
