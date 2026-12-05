# Personal Site — Fhadzrial Dharmawan Saputra

Dibuat dengan Next.js (App Router) + TypeScript + Tailwind CSS v4.

## Struktur halaman
- `/` — Home (perkenalan + preview proyek)
- `/projects` — daftar proyek
- `/experience` — timeline pengalaman kerja & organisasi + skill teknis
- `/blog` — daftar tulisan, dan `/blog/[slug]` untuk tiap tulisan

## Edit konten
Semua teks (nama, proyek, pengalaman, skill, tulisan) ada di satu file:

```
src/data/content.ts
```

Cari komentar `// TODO` di file itu — itu bagian yang perlu kamu isi dengan
data asli kamu (link GitHub/LinkedIn, deskripsi proyek, pengalaman kerja &
organisasi, skill).

## Jalankan di lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

## Build untuk production

```bash
npm run build
npm start
```

## Deploy
Paling gampang lewat [Vercel](https://vercel.com):
1. Push project ini ke GitHub.
2. Buka vercel.com → New Project → import repo tadi.
3. Vercel otomatis detect Next.js, langsung klik Deploy.

Tiap kamu `git push`, Vercel otomatis build ulang dan update live site kamu.
