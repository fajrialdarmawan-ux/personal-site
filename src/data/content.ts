export const profile = {
  name: "Fhadzrial Dharmawan Saputra",
  role: "Software & Information Systems",
  image: "/fotoprof.jpg",
  imageAlt: "Foto Fhadzrial Dharmawan Saputra",
  tagline:
    "Mahasiswa Sistem Informasi di Universitas Komputer Indonesia, Menekuni bidang teknologi informasi dan industri kreatif.",
  location: "Bandung, Indonesia",
  email: "fhadzrial62387@gmail.com", 
  socials: [
    { label: "GitHub", href: "https://github.com/fajrialdarmawan-ux" }, 
    { label: "LinkedIn", href: "https://www.linkedin.com/in/fhadzrial-dharmawan-saputra-8a55ba3b5/" },
    { label: "Instagram", href: "https://instagram.com/fhadzriall" }, 
  ],
};

export type Project = {
  slug: string;
  title: string;
  description: string;
  stack: string[];
  status: "Live" | "Closed-source" | "Open-source" | "In progress" | "Selesai";
  href?: string;
  year: string;
};

export const projects: Project[] = [
  {
    slug: "website-portfolio",
    title: "Website Portfolio",
    description:
      "Website portfolio pribadi yang menampilkan informasi tentang diri saya, pengalaman, proyek, dan tulisan. Website ini dirancang untuk memberikan gambaran menyeluruh tentang keahlian dan pencapaian saya dalam bidang teknologi dan pengembangan web.",
    stack: ["React", "TypeScript", "Next.js", "Tailwind CSS"], 
    status: "In progress",
    href: "https://github.com/username/repo", 
    year: "2026",
  },
  {
    slug: "pengelolaan-sampah",
    title: "Lingkungan.co - Platform Pengelolaan Sampah",
    description:
      "Platform web untuk mencatat, memantau, dan mengelola alur pengumpulan sampah — dari input warga/petugas sampai rekap laporan. Sistem ini bertujuan untuk meningkatkan efisiensi pengelolaan sampah di tingkat desa dan memberikan transparansi kepada warga terkait proses pengelolaan sampah.",
    stack: ["PHP", "MySql", "Javascript"], 
    status: "Selesai",
    href: "https://github.com/username/repo", 
    year: "2026",
  },
  {
    slug: "desain-website",
    title: "Desain Website HadzPedia",
    description:
      "Desain website HadzPedia, sebuah platform top up game online yang menyediakan berbagai metode pembayaran. Desain website ini bertujuan untuk memberikan pengalaman pengguna yang intuitif dan menarik, dengan fokus pada kemudahan navigasi dan aksesibilitas.",
    stack: ["Figma"],
    status: "Selesai",
    year: "2025",
  },
];

export type ExperienceItem = {
  role: string;
  org: string;
  period: string;
  location: string;
  type: "Kerja" | "Organisasi" | "Magang" | "Freelance" | "Lainnya";
  points: string[];
  tags: string[];
};

export const experience: ExperienceItem[] = [
  {
    role: "Head of Photobooth", 
    org: "Sinipoto Indonesia",
    period: "Oktober 2025 - Sekarang",
    location: "Bandung, indonesia",
    type: "Freelance",
    points: [
      "Bertanggung jawab atas pengelolaan dan operasional photobooth dalam berbagai acara, termasuk perencanaan, koordinasi tim, dan pemeliharaan peralatan.",
      "Mengembangkan strategi pemasaran untuk meningkatkan visibilitas dan penggunaan layanan photobooth, serta berkolaborasi dengan tim kreatif untuk menciptakan pengalaman yang menarik bagi pelanggan.",
    ],
    tags: ["Fotografi", "Komunikasi", "Pemasaran"],
  },
  {
    role: "Magang tim kreatif", 
    org: "Andalasia Creative",
    period: "Maret 2025 - April 2025",
    location: "Jakarta Selatan, indonesia",
    type: "Magang",
    points: [
      "Mempersiapkan model branding dan materi promosi untuk kampanye pemasaran, termasuk desain grafis dan konten media sosial",
      "Sebagai bagian dari tim kreatif, Fotografer dan Editing",
    ],
    tags: ["Fotografi", "Komunikasi", "Tim Kreatif"],
  },
  {
    role: "Staff Minat, Bakat dan Kompetisi", 
    org: "Himpunan Mahasiswa Sistem Informasi",
    period: "Februari 2025 - Sekarang",
    location: "UNIKOM, Bandung",
    type: "Organisasi",
    points: [
      "Mewadahi mahasiswa untuk mengembangkan minat dan bakat dalam bidang olahraga maupun diluar olahraga",
    ],
    tags: ["Kepemimpinan", "Minat", "Bakat", "Olahraga"],
  },
  {
    role: "Fotografer dan Videografer", 
    org: "VisualsHadz",
    period: "November 2025 - Sekarang",
    location: "Bandung, indonesia",
    type: "Freelance",
    points: [
      "Bertanggung jawab atas pengambilan foto dan video untuk berbagai keperluan, termasuk acara, promosi, dan dokumentasi.",
      "Mengedit dan memproduksi video untuk keperluan pemasaran dan dokumentasi.",
    ],
    tags: ["Fotografi", "Videografi", "Editing",],
  },
  {
    role: "Crew", 
    org: "Sorai Photobooth",
    period: "Desember 2025 - Sekarang",
    location: "Bandung, indonesia",
    type: "Freelance",
    points: [
      "Memastikan kelancaran operasional photobooth selama acara berlangsung, termasuk setup, pengawasan, dan pemeliharaan peralatan."
    ],
    tags: ["Fotografi", "Setup", "Service",],
  }
];

export const skills = {
  "Bahasa Pemrograman": ["JavaScript", "Java", "C++", "PHP", "SQL"],
  "Frontend": ["Next.js", "Tailwind CSS", "React", "HTML", "CSS"],
  "Backend & Database": [ "MySQL","Oracle DB", "PHP"],
  "Tools": ["Git", "Figma", "Canva", "Adobe Photoshop", "C++", "Oracle DB" ],

};

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
};

export const posts: Post[] = [
  {
    slug: "tulisan-pertama",
    title: "Evaluasi Kesadaran dan Kebiasaan Keamanan Siber pada Umkm terhadap Ancaman Phishing: Studi Kasus pada Kopi Boutique Cimahi",
    excerpt:
      "Jurnal penelitian ini bertujuan untuk mengevaluasi kesadaran dan kebiasaan keamanan siber pada UMKM terhadap ancaman phishing, dengan fokus pada studi kasus Kopi Boutique Cimahi. Penelitian ini menggunakan metode survei dan wawancara untuk mengumpulkan data dari pemilik dan karyawan UMKM terkait praktik keamanan siber mereka.",
    date: "3 Juli 2026",
    readTime: "5-10 menit baca",
    tags: ["catatan", "Jurnal", "Penelitian", "Keamanan Siber", "UMKM", "Phishing"],
  },
];
