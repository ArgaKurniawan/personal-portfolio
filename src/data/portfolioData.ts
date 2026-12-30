import { Code2, Layers, Terminal } from "lucide-react";
import {
  NAV_ITEMS,
  type AboutTab,
  type CraftPillar,
  type ProjectCategoryKey,
  type ProjectItem,
} from "../types/portfolio";

export { NAV_ITEMS };

export const ROLES = [
  "Creative Frontend Engineer",
  "Design Systems Architect",
  "Interactive Web Craftsman",
];

export const ABOUT_TABS: AboutTab[] = [
  {
    key: "story",
    label: "Cerita Singkat",
    eyebrow: "Background & Passion",
    title: "Berawal dari rasa penasaran bagaimana kode bisa membentuk pengalaman visual.",
    paragraphs: [
      "Sejak pertama kali menulis baris HTML dan JavaScript, saya langsung tertarik pada titik temu antara logika rekayasa perangkat lunak dan kepekaan desain visual. Saya senang mengubah ide abstrak menjadi antarmuka yang bersih, responsif, dan intuitif digunakan.",
      "Di luar layar editor kode, saya gemar membedah sistem desain produk modern, bereksperimen dengan mikro-interaksi, serta terus mengasah arsitektur fullstack agar setiap produk yang saya bangun tidak hanya indah di permukaan, tetapi juga kokoh di balik layar.",
    ],
    highlights: [
      { label: "Fokus Utama", value: "Frontend & UI Engineering" },
      { label: "Bahasa Utama", value: "TypeScript & JavaScript" },
    ],
  },
  {
    key: "principles",
    label: "Prinsip Kerja",
    eyebrow: "How I Build",
    title: "Kode yang rapi untuk tim, antarmuka yang jernih untuk pengguna.",
    paragraphs: [
      "Saya percaya kualitas sebuah website terasa dari detail terkecil: transisi yang mulus, tipografi yang nyaman dibaca, waktu muat yang cepat, serta aksesibilitas di berbagai perangkat.",
      "Dalam setiap proyek, saya selalu mengutamakan struktur komponen yang modular dan mudah dirawat sehingga pengembangan fitur baru berjalan lebih cepat dan minim bug.",
    ],
    highlights: [
      { label: "Standar Kode", value: "Clean, Modular & Typed" },
      { label: "Pendekatan UI", value: "Accessible & Responsive" },
    ],
  },
  {
    key: "education",
    label: "Pendidikan & Fokus",
    eyebrow: "Learning Journey",
    title: "Pembelajar aktif yang tumbuh lewat proyek nyata dan eksplorasi mandiri.",
    paragraphs: [
      "Aktif mengembangkan berbagai aplikasi web modern mulai dari landing page interaktif, dashboard manajemen data, hingga sistem desain komponen yang konsisten.",
      "Saat ini saya mendalami optimasi performa React modern, arsitektur Next.js App Router, serta integrasi API dan layanan AI ke dalam antarmuka web sehari-hari.",
    ],
    highlights: [
      { label: "Eksplorasi Saat Ini", value: "Next.js, Motion & AI UX" },
      { label: "Kolaborasi", value: "Terbuka untuk Proyek & Tim" },
    ],
  },
];

export const CRAFT_PILLARS: CraftPillar[] = [
  {
    icon: Code2,
    title: "Frontend Architecture",
    desc: "Membangun aplikasi React & TypeScript dengan komponen terstruktur, cepat, dan mudah dikembangkan.",
    tag: "UI Engineering",
  },
  {
    icon: Layers,
    title: "Design Systems & Craft",
    desc: "Menerjemahkan desain Figma menjadi sistem antarmuka yang presisi hingga ke spasi, warna, dan gerak.",
    tag: "Pixel-Accurate",
  },
  {
    icon: Terminal,
    title: "Fullstack Integration",
    desc: "Menghubungkan antarmuka dengan REST API, autentikasi, dan basis data modern secara end-to-end.",
    tag: "Node & APIs",
  },
];

export const TECH_STACK = [
  "TypeScript",
  "JavaScript (ES6+)",
  "React",
  "Next.js",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
  "REST API",
  "Git & GitHub",
  "Figma",
];

export const PROJECT_CATEGORIES: Array<{
  key: ProjectCategoryKey;
  label: string;
}> = [
  { key: "all", label: "Semua Karya" },
  { key: "webapp", label: "Web Apps" },
  { key: "system", label: "Design Systems" },
  { key: "interactive", label: "Interactive UI" },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "aeterna",
    index: "01",
    title: "Aeterna AI",
    subtitle: "Solusi Cerdas Mencegah Penumpukan Sampah di TPS",
    year: "2026",
    role: "Lead Frontend & UI Architect",
    badge: "Waste Management",
    categories: ["webapp", "system"],
    image: "/projects/project-1.png",
    summary:
      "Platform untuk mengoptimalkan pengelolaan sampah di Tempat Pembuangan Sementara (TPS) menggunakan kecerdasan buatan.",
    challenge:
      "Menyajikan analisis data kompleks mengenai volume timbulan sampah dan pola distribusi secara visual namun tetap mudah dipahami oleh pengelola non-teknis.",
    solution:
      "Merancang dashboard dengan visualisasi data interaktif menggunakan React dan pustaka grafik modern disertai dengan jadwal pengambilan sampah terintegrasi",
    impactHeadline: "99.4 Lighthouse Performance • 60+ Komponen UI Terstandar",
    metrics: [
      { value: "95", label: "Skor Performa Web" },
      { value: "100", label: "Best Practice" },
      { value: "100", label: "Aksesibilitas" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "TiDB", "OpenStreet"],
    liveUrl: "https://aeternaai-hackathon-fe.vercel.app/",
    repoUrl: "https://github.com/ArgaKurniawan/Aeterna-AI",
    featured: true,
  },
  {
    id: "Lensa",
    index: "02",
    title: "Lensa - Warm Film Journey",
    subtitle: "Niche Social Media Platform for Film Photographers",
    year: "2026",
    role: "Fullstack Developer",
    badge: "Sosial Media Platform",
    categories: ["interactive", "webapp"],
    image: "/projects/project-3.png",
    summary:
      "Platform media sosial khusus komunitas fotografi film. Menghadirkan pengalaman berbagi foto lengkap dengan sistem interaksi (like, komentar, bookmark), serta antarmuka bergaya jurnal majalah hangat",
    challenge:
      "Membangun aplikasi berskala sosial yang membutuhkan keamanan data ketat, manajemen relasi database yang kompleks (Post, User, Tags, Comments), serta menangani unggahan file gambar besar tanpa membebani server utama.",
    solution:
      "Mengimplementasikan arsitektur modern Next.js App Router dengan Server Actions. Menggunakan Supabase PostgreSQL dengan *Row Level Security* (RLS) berlapis (Database & Storage) untuk keamanan maksimal, serta React 19 `useOptimistic` untuk memberikan respons UI instan pada fitur Like dan Bookmark.",
    impactHeadline: "Arsitektur Fullstack yang Aman dengan UX Interaktif",
    metrics: [
      { value: "100%", label: "RLS Coverage (DB & Storage)" },
      { value: "0ms", label: "Optimistic UI Response" },
      { value: "11", label: "Relational Tables" },
    ],
    stack: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS v4", "Supabase", "PostgreSQL", "Zod"],
    liveUrl: "https://lensa-zeta.vercel.app/",
    repoUrl: "https://github.com/ArgaKurniawan/Lensa",
    featured: true,
  },
  {
    id: "payment-simulation-api",
    index: "03",
    title: "Payment Simulation API",
    subtitle: "Provider-Agnostic Payment & Webhook Processing Backend",
    year: "2026",
    role: "Backend Developer",
    badge: "PAYMENT INFRASTRUCTURE",
    categories: ["system", "webapp"],
    image: "/projects/project-4.png",
    summary:
      "Backend simulasi pembayaran yang dirancang provider-agnostic agar siap dialihkan ke Midtrans atau Xendit tanpa mengubah business logic. Dilengkapi idempotency atomik, state machine dengan ledger append-only, serta antrean webhook asinkron via Redis dan BullMQ.",
    challenge:
      "Menjamin konsistensi transaksi pembayaran dan keandalan pengiriman webhook asinkron di tengah potensi duplikasi request, race condition, serta kegagalan endpoint penerima.",
    solution:
      "Menerapkan idempotency atomik, state machine dengan ledger append-only di PostgreSQL via Prisma 7, serta antrean webhook asinkron berbasis Redis dan BullMQ dengan retry backoff bertahap hingga dead-letter queue.",
    impactHeadline: "5 Relational DB Models • 5x BullMQ Retry Backoff • 16 Vitest Integration Tests",
    metrics: [
      { value: "5", label: "Relational DB Models" },
      { value: "5x", label: "BullMQ Retry Backoff" },
      { value: "16", label: "Vitest Integration Tests" },
    ],
    stack: [
      "Node.js",
      "Express",
      "TypeScript",
      "PostgreSQL 16",
      "Prisma 7",
      "Redis",
      "BullMQ",
      "Zod",
      "Swagger",
      "Vitest",
    ],
    liveUrl: "#payment-simulation-demo",
    repoUrl: "https://github.com/ArgaKurniawan/Payment-Simulation-Api-",
    featured: true,
  },
];

export const CONTACT_TOPICS = [
  "Website / Landing Page",
  "Web App & Dashboard",
  "Design System",
  "Fulltime / Tim Produk",
  "Diskusi Lainnya",
] as const;

export const CONTACT_EMAIL = "argunaa33@gmail.com";
