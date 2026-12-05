import Link from "next/link";

const links = [
  { href: "/", label: "Beranda" },
  { href: "/projects", label: "Proyek" },
  { href: "/experience", label: "Pengalaman" },
  { href: "/blog", label: "Tulisan" },
];

export default function Nav() {
  return (
    <header className="sticky top-0 z-40 bg-bg/90 backdrop-blur border-b border-line">
      <nav className="mx-auto max-w-3xl px-6 py-4 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-ink hover:text-accent transition-colors shrink-0"
        >
          Fhadzrial
        </Link>
        <ul className="flex items-center justify-end gap-3 overflow-x-auto text-sm text-ink-soft sm:gap-5">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-ink transition-colors">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
