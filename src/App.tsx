import { useEffect, useState } from 'react'
import {
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BookOpen,
  Check,
  Clock,
  Code2,
  Compass,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Mail,
  MapPin,
  MessageSquareText,
  Moon,
  Send,
  Sparkles,
  Sun,
  Terminal,
  X,
} from 'lucide-react'
import { TechStackLogo } from './TechStackLogo'

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  )
}

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
      <path d="M6.94 8.5H3.56V20h3.38V8.5ZM5.25 3.06a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94ZM20.44 13.02c0-3.47-1.85-5.08-4.32-5.08-1.99 0-2.88 1.1-3.38 1.87V8.5H9.36c.04.95 0 11.5 0 11.5h3.38v-6.42c0-.34.02-.68.13-.93.27-.68.89-1.39 1.93-1.39 1.36 0 1.91 1.04 1.91 2.56V20h3.38v-6.98h.35Z" />
    </svg>
  )
}

const NAV_ITEMS = ['Home', 'About', 'Projects', 'Contacts'] as const

const ROLES = [
  'Creative Frontend Engineer',
  'Design Systems Architect',
  'Interactive Web Craftsman',
]

type AboutTabKey = 'story' | 'principles' | 'education'

const ABOUT_TABS: Array<{
  key: AboutTabKey
  label: string
  eyebrow: string
  title: string
  paragraphs: string[]
  highlights: Array<{ label: string; value: string }>
}> = [
  {
    key: 'story',
    label: 'Cerita Singkat',
    eyebrow: 'Background & Passion',
    title: 'Berawal dari rasa penasaran bagaimana kode bisa membentuk pengalaman visual.',
    paragraphs: [
      'Sejak pertama kali menulis baris HTML dan JavaScript, saya langsung tertarik pada titik temu antara logika rekayasa perangkat lunak dan kepekaan desain visual. Saya senang mengubah ide abstrak menjadi antarmuka yang bersih, responsif, dan intuitif digunakan.',
      'Di luar layar editor kode, saya gemar membedah sistem desain produk modern, bereksperimen dengan mikro-interaksi, serta terus mengasah arsitektur fullstack agar setiap produk yang saya bangun tidak hanya indah di permukaan, tetapi juga kokoh di balik layar.',
    ],
    highlights: [
      { label: 'Fokus Utama', value: 'Frontend & UI Engineering' },
      { label: 'Bahasa Utama', value: 'TypeScript & JavaScript' },
    ],
  },
  {
    key: 'principles',
    label: 'Prinsip Kerja',
    eyebrow: 'How I Build',
    title: 'Kode yang rapi untuk tim, antarmuka yang jernih untuk pengguna.',
    paragraphs: [
      'Saya percaya kualitas sebuah website terasa dari detail terkecil: transisi yang mulus, tipografi yang nyaman dibaca, waktu muat yang cepat, serta aksesibilitas di berbagai perangkat.',
      'Dalam setiap proyek, saya selalu mengutamakan struktur komponen yang modular dan mudah dirawat sehingga pengembangan fitur baru berjalan lebih cepat dan minim bug.',
    ],
    highlights: [
      { label: 'Standar Kode', value: 'Clean, Modular & Typed' },
      { label: 'Pendekatan UI', value: 'Accessible & Responsive' },
    ],
  },
  {
    key: 'education',
    label: 'Pendidikan & Fokus',
    eyebrow: 'Learning Journey',
    title: 'Pembelajar aktif yang tumbuh lewat proyek nyata dan eksplorasi mandiri.',
    paragraphs: [
      'Aktif mengembangkan berbagai aplikasi web modern mulai dari landing page interaktif, dashboard manajemen data, hingga sistem desain komponen yang konsisten.',
      'Saat ini saya mendalami optimasi performa React modern, arsitektur Next.js App Router, serta integrasi API dan layanan AI ke dalam antarmuka web sehari-hari.',
    ],
    highlights: [
      { label: 'Eksplorasi Saat Ini', value: 'Next.js, Motion & AI UX' },
      { label: 'Kolaborasi', value: 'Terbuka untuk Proyek & Tim' },
    ],
  },
]

const CRAFT_PILLARS = [
  {
    icon: Code2,
    title: 'Frontend Architecture',
    desc: 'Membangun aplikasi React & TypeScript dengan komponen terstruktur, cepat, dan mudah dikembangkan.',
    tag: 'UI Engineering',
  },
  {
    icon: Layers,
    title: 'Design Systems & Craft',
    desc: 'Menerjemahkan desain Figma menjadi sistem antarmuka yang presisi hingga ke spasi, warna, dan gerak.',
    tag: 'Pixel-Accurate',
  },
  {
    icon: Terminal,
    title: 'Fullstack Integration',
    desc: 'Menghubungkan antarmuka dengan REST API, autentikasi, dan basis data modern secara end-to-end.',
    tag: 'Node & APIs',
  },
]

const TECH_STACK = [
  'TypeScript',
  'JavaScript (ES6+)',
  'React',
  'Next.js',
  'Tailwind CSS',
  'Node.js',
  'PostgreSQL',
  'REST API',
  'Git & GitHub',
  'Figma',
]

type ProjectCategoryKey = 'all' | 'webapp' | 'system' | 'interactive'

type ProjectItem = {
  id: string
  index: string
  title: string
  subtitle: string
  year: string
  role: string
  badge: string
  categories: Array<Exclude<ProjectCategoryKey, 'all'>>
  image: string
  summary: string
  challenge: string
  solution: string
  impactHeadline: string
  metrics: Array<{ value: string; label: string }>
  stack: string[]
  liveUrl: string
  repoUrl: string
  featured?: boolean
}

const PROJECT_CATEGORIES: Array<{
  key: ProjectCategoryKey
  label: string
}> = [
  { key: 'all', label: 'Semua Karya' },
  { key: 'webapp', label: 'Web Apps' },
  { key: 'system', label: 'Design Systems' },
  { key: 'interactive', label: 'Interactive UI' },
]

const PROJECTS: ProjectItem[] = [
  {
    id: 'verdant-pay',
    index: '01',
    title: 'Verdant Pay Analytics',
    subtitle: 'Multi-Product Fintech Dashboard & Design System',
    year: '2025',
    role: 'Lead Frontend & UI Architect',
    badge: 'Fintech & Analytics',
    categories: ['webapp', 'system'],
    image: '/projects/project-verdant.png',
    summary:
      'Platform analitik kas dan manajemen transaksi real-time untuk bisnis modern, dibangun di atas sistem desain modular dengan lebih dari 60 komponen aksesibel.',
    challenge:
      'Tim produk membutuhkan antarmuka analitik finansial yang mampu menyajikan ribuan baris mutasi dan grafik arus kas secara instan tanpa mengorbankan keterbacaan visual.',
    solution:
      'Merancang arsitektur komponen terukur menggunakan React, TypeScript, dan token desain terpusat, dilengkapi virtualisasi tabel serta pembaruan grafik teroptimasi.',
    impactHeadline: '99.4 Lighthouse Performance • 60+ Komponen UI Terstandar',
    metrics: [
      { value: '99.4', label: 'Skor Performa Web' },
      { value: '60+', label: 'Komponen Reusable' },
      { value: '-38%', label: 'Waktu Rilis Fitur' },
    ],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'REST API'],
    liveUrl: '#verdant-demo',
    repoUrl: '#verdant-repo',
    featured: true,
  },
  {
    id: 'nusantara-roastery',
    index: '02',
    title: 'Nusantara Roastery',
    subtitle: 'Interactive Specialty Coffee Flagship Store',
    year: '2025',
    role: 'Creative Frontend Engineer',
    badge: 'Interactive Commerce',
    categories: ['interactive', 'webapp'],
    image: '/projects/project-roastery.png',
    summary:
      'Pengalaman e-commerce editorial untuk kurasi biji kopi Nusantara dengan pencocokan profil rasa interaktif, panduan seduh visual, dan alur checkout ringkas.',
    challenge:
      'Mengubah katalog kopi daring yang umumnya kaku menjadi perjalanan eksplorasi rasa yang hangat layaknya berdiskusi langsung dengan barista di kedai.',
    solution:
      'Membangun kuis pencocokan karakter rasa berbasis state terstruktur, transisi mikro-interaksi yang halus, serta optimasi pemuatan aset resolusi tinggi.',
    impactHeadline: '+42% Durasi Eksplorasi & Kenaikan Konversi Katalog',
    metrics: [
      { value: '+42%', label: 'Durasi Kunjungan' },
      { value: '1.1s', label: 'First Contentful Paint' },
      { value: '18', label: 'Varian Single Origin' },
    ],
    stack: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Figma'],
    liveUrl: '#roastery-demo',
    repoUrl: '#roastery-repo',
  },
  {
    id: 'karsa-workspace',
    index: '03',
    title: 'Karsa Studio Workspace',
    subtitle: 'Collaborative Sprint & Project Management App',
    year: '2024',
    role: 'Fullstack Developer',
    badge: 'Product Workspace',
    categories: ['webapp'],
    image: '/projects/project-karsa.png',
    summary:
      'Ruang kerja kolaboratif untuk tim rekayasa dan desain dengan papan sprint geser-lepas, pelacakan progres lintas divisi, serta navigasi perintah cepat.',
    challenge:
      'Menjaga sinkronisasi status tugas antar anggota tim tetap responsif tanpa jeda pemuatan ulang saat memindahkan kartu di papan proyek berskala besar.',
    solution:
      'Menerapkan pola optimistic UI updates pada sisi klien yang terhubung dengan REST API terstruktur dan skema relasional PostgreSQL.',
    impactHeadline: '<80ms Respons Interaksi Kartu & Command Palette',
    metrics: [
      { value: '<80ms', label: 'Respons UI Optimistik' },
      { value: '24+', label: 'Pintasan Keyboard' },
      { value: '99.9%', label: 'Stabilitas Sinkronisasi' },
    ],
    stack: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS'],
    liveUrl: '#karsa-demo',
    repoUrl: '#karsa-repo',
  },
  {
    id: 'aksara-ui',
    index: '04',
    title: 'Aksara Design Kit',
    subtitle: 'Editorial UI Token & Component Documentation',
    year: '2024',
    role: 'Creator & Maintainer',
    badge: 'Design System',
    categories: ['system', 'interactive'],
    image: '/projects/project-aksara.png',
    summary:
      'Sistem desain dan dokumentasi komponen open-source bernuansa editorial dengan skala tipografi presisi, palet adaptif terang-gelap, serta standar aksesibilitas WCAG.',
    challenge:
      'Menjembatani kesenjangan antara file desain di Figma dan implementasi kode React agar konsistensi spasi, kontras warna, dan fokus keyboard terjaga penuh.',
    solution:
      'Menyusun arsitektur variabel CSS bertingkat, dokumentasi playground interaktif langsung di browser, serta paket komponen bertipe ketat.',
    impactHeadline: '1.2k+ Komunitas Pengembang & Standar Kontras AA/AAA',
    metrics: [
      { value: '1.2k+', label: 'Unduhan & Bintang' },
      { value: '45+', label: 'Token & Primitif UI' },
      { value: 'AAA', label: 'Kontras Tipografi' },
    ],
    stack: ['TypeScript', 'React', 'Tailwind CSS', 'Figma', 'Git & GitHub'],
    liveUrl: '#aksara-demo',
    repoUrl: '#aksara-repo',
  },
]

const AI_SUGGESTIONS = [
  'Apa tech stack utama Rizki?',
  'Proyek unggulan terbaru?',
  'Apakah tersedia untuk freelance?',
]

const CONTACT_TOPICS = [
  'Website / Landing Page',
  'Web App & Dashboard',
  'Design System',
  'Fulltime / Tim Produk',
  'Diskusi Lainnya',
] as const

const CONTACT_EMAIL = 'hello@rizki.dev'

const AI_ANSWERS: Record<string, string> = {
  'Apa tech stack utama Rizki?':
    'Rizki berfokus pada ekosistem TypeScript, React, Next.js, Tailwind CSS, dan WebGL/Motion untuk antarmuka berkinerja tinggi.',
  'Proyek unggulan terbaru?':
    'Membangun sistem desain multi-produk untuk platform fintech Asia Tenggara serta pengalaman web interaktif pemenang penghargaan.',
  'Apakah tersedia untuk freelance?':
    'Ya! Saat ini terbuka untuk kolaborasi proyek terpilih dan konsultasi UI Engineering pada Q2–Q3.',
}

export default function App() {
  const [isDark, setIsDark] = useState(false)
  const [activeNav, setActiveNav] = useState<(typeof NAV_ITEMS)[number]>('Home')
  const [aboutTab, setAboutTab] = useState<AboutTabKey>('story')
  const [projectFilter, setProjectFilter] = useState<ProjectCategoryKey>('all')
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  )
  const [previewNotice, setPreviewNotice] = useState<string | null>(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayedRole, setDisplayedRole] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [aiOpen, setAiOpen] = useState(false)
  const [chatHistory, setChatHistory] = useState<
    Array<{ sender: 'ai' | 'user'; text: string }>
  >([
    {
      sender: 'ai',
      text: 'Halo! Saya asisten AI portofolio Rizki. Ada yang ingin kamu tanyakan tentang pengalaman atau karya saya?',
    },
  ])
  const [chatInput, setChatInput] = useState('')
  const [cvDownloaded, setCvDownloaded] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0])
  const [contactName, setContactName] = useState('')
  const [contactEmail, setContactEmail] = useState('')
  const [contactMessage, setContactMessage] = useState('')
  const [contactSubmitted, setContactSubmitted] = useState(false)

  // Typewriter effect on role subtitle
  useEffect(() => {
    const currentFullRole = ROLES[roleIndex]
    const typingSpeed = isDeleting ? 35 : 68

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole === currentFullRole) {
        setTimeout(() => setIsDeleting(true), 1800)
        return
      }

      if (isDeleting && displayedRole === '') {
        setIsDeleting(false)
        setRoleIndex((prev) => (prev + 1) % ROLES.length)
        return
      }

      setDisplayedRole(
        currentFullRole.slice(
          0,
          displayedRole.length + (isDeleting ? -1 : 1)
        )
      )
    }, typingSpeed)

    return () => clearTimeout(timer)
  }, [displayedRole, isDeleting, roleIndex])

  // Sync active navbar item on scroll across Home, About, Projects & Contacts
  useEffect(() => {
    const handleScroll = () => {
      const contactsEl = document.getElementById('contacts')
      const projectsEl = document.getElementById('projects')
      const aboutEl = document.getElementById('about')
      const triggerLine = window.innerHeight * 0.42
      const nearBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 80

      if (
        nearBottom ||
        (contactsEl && contactsEl.getBoundingClientRect().top <= triggerLine)
      ) {
        setActiveNav('Contacts')
      } else if (
        projectsEl &&
        projectsEl.getBoundingClientRect().top <= triggerLine
      ) {
        setActiveNav('Projects')
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= triggerLine) {
        setActiveNav('About')
      } else {
        setActiveNav('Home')
      }
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close project case study modal on Escape & lock background scroll
  useEffect(() => {
    if (!selectedProject) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProject])

  const handleNavigate = (item: (typeof NAV_ITEMS)[number]) => {
    setActiveNav(item)
    if (item === 'Home') {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      return
    }
    const target = document.getElementById(item.toLowerCase())
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  const handleAskQuestion = (question: string) => {
    const trimmed = question.trim()
    if (!trimmed) return
    const answer =
      AI_ANSWERS[trimmed] ??
      'Rizki menggabungkan ketelitian engineering dengan kepekaan tipografi & gerak. Silakan klik tombol Contacts di atas untuk diskusi langsung!'
    setChatHistory((prev) => [
      ...prev,
      { sender: 'user', text: trimmed },
      { sender: 'ai', text: answer },
    ])
    setChatInput('')
  }

  const handleDownloadCv = () => {
    setCvDownloaded(true)
    setTimeout(() => setCvDownloaded(false), 2400)
  }

  const handleProjectExternalAction = (label: string) => {
    setPreviewNotice(label)
    setTimeout(() => {
      setPreviewNotice((current) => (current === label ? null : current))
    }, 2600)
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(CONTACT_EMAIL)
    } catch {
      // Clipboard fallback still shows confirmation UI
    }
    setEmailCopied(true)
    setTimeout(() => setEmailCopied(false), 2400)
  }

  const handleContactSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      return
    }
    setContactSubmitted(true)
  }

  const handleResetContactForm = () => {
    setContactSubmitted(false)
    setContactName('')
    setContactEmail('')
    setContactMessage('')
  }

  const currentAbout =
    ABOUT_TABS.find((tab) => tab.key === aboutTab) ?? ABOUT_TABS[0]

  const filteredProjects =
    projectFilter === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(projectFilter))

  const featuredProject =
    projectFilter === 'all'
      ? PROJECTS.find((project) => project.featured) ?? PROJECTS[0]
      : null

  const gridProjects =
    projectFilter === 'all' && featuredProject
      ? filteredProjects.filter((project) => project.id !== featuredProject.id)
      : filteredProjects

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-500 selection:bg-[#356E39] selection:text-white ${
        isDark ? 'bg-[#0C120D] text-[#EEF3EC]' : 'bg-[#F4F6F0] text-[#142016]'
      }`}
    >
      {/* Architectural Ambient Background & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `linear-gradient(to right, ${
              isDark ? '#d9ead3' : '#142016'
            } 1px, transparent 1px), linear-gradient(to bottom, ${
              isDark ? '#d9ead3' : '#142016'
            } 1px, transparent 1px)`,
            backgroundSize: '64px 64px',
          }}
        />
        <div
          className={`absolute -top-36 right-[10%] h-[520px] w-[520px] rounded-full blur-[130px] transition-opacity duration-500 ${
            isDark
              ? 'bg-[#4E8B41]/20 opacity-90'
              : 'bg-[#6F9E46]/24 opacity-85'
          }`}
        />
        <div
          className={`absolute bottom-[-140px] left-[6%] h-[420px] w-[420px] rounded-full blur-[120px] transition-opacity duration-500 ${
            isDark
              ? 'bg-[#2E5930]/22 opacity-80'
              : 'bg-[#C5D8AE]/55 opacity-90'
          }`}
        />
      </div>

      {/* TOP FLOATING PILL NAVBAR */}
      <header className="sticky top-0 z-30 mx-auto max-w-6xl px-5 pt-5 sm:px-8">
        <nav
          aria-label="Primary Navigation"
          className={`flex items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-all duration-300 sm:px-8 sm:py-3.5 ${
            isDark
              ? 'border-white/10 bg-[#131C15]/85 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.75)]'
              : 'border-[#142016]/[0.08] bg-[#FAFCF8]/88 shadow-[0_16px_40px_-16px_rgba(20,32,22,0.1)]'
          }`}
        >
          {/* Brand Wordmark */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavigate('Home')
            }}
            className="group flex items-center gap-2.5 text-base font-extrabold tracking-tight sm:text-lg"
          >
            <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#356E39] transition-transform duration-300 group-hover:scale-125 dark:bg-[#7BB34E]" />
            <span className="font-[var(--font-display)] tracking-[-0.03em]">
              PORTFOLIO
              <span className={isDark ? 'text-[#7BB34E]' : 'text-[#356E39]'}>.</span>
            </span>
          </a>

          {/* Center Links */}
          <ul className="hidden items-center gap-1 md:flex lg:gap-2">
            {NAV_ITEMS.map((item) => {
              const active = activeNav === item
              return (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => handleNavigate(item)}
                    className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                      active
                        ? isDark
                          ? 'bg-[#4E8B41]/25 text-[#D8F0C5] font-semibold'
                          : 'bg-[#1E3F23] text-[#F7FAF5] font-semibold'
                        : isDark
                          ? 'text-[#96A898] hover:text-[#EEF3EC]'
                          : 'text-[#556657] hover:text-[#142016]'
                    }`}
                  >
                    {item}
                  </button>
                </li>
              )
            })}
          </ul>

          {/* Theme Switcher */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label="Toggle color theme"
              className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'border-white/12 bg-white/5 text-[#C5E39B] hover:bg-white/12'
                  : 'border-[#142016]/10 bg-[#142016]/[0.04] text-[#1E3F23] hover:bg-[#142016]/[0.09]'
              }`}
            >
              {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </nav>
      </header>

      {/* MAIN HERO SECTION */}
      <main
        id="home"
        className="relative z-10 mx-auto flex min-h-[calc(100vh-92px)] max-w-6xl items-center px-5 py-12 sm:px-8 lg:py-16"
      >
        <div className="grid w-full grid-cols-1 items-center gap-14 lg:grid-cols-12 lg:gap-8">
          {/* LEFT COLUMN: Editorial Introduction, CTA Pair & Connect Strip */}
          <div className="lg:col-span-6 xl:col-span-6">
            {/* Eyebrow Index */}
            <div className="mb-5 inline-flex items-center gap-2.5">
              <span
                className={`font-mono text-xs uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                }`}
              >
                01 / Jakarta, ID
              </span>
              <span
                className={`h-px w-10 ${
                  isDark ? 'bg-white/20' : 'bg-[#142016]/20'
                }`}
              />
              <span
                className={`font-mono text-xs ${
                  isDark ? 'text-[#92A394]' : 'text-[#5A6B5C]'
                }`}
              >
                Edition &apos;25
              </span>
            </div>

            {/* Main Display Title */}
            <h1 className="text-5xl font-extrabold leading-[1.04] tracking-[-0.035em] sm:text-6xl xl:text-[68px]">
              <span className="font-[var(--font-display)]">Hi, I&apos;m </span>
              <span className="relative inline-block">
                <span
                  className={`inline-block pr-[0.12em] font-sans italic font-normal tracking-[-0.01em] ${
                    isDark
                      ? 'bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent'
                      : 'bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent'
                  }`}
                >
                  Rizki
                </span>
              </span>
            </h1>

            {/* Dynamic Typewriter Role Line */}
            <div className="mt-3.5 flex min-h-[38px] items-center text-xl font-semibold tracking-[-0.015em] sm:text-2xl">
              <span
                className={isDark ? 'text-[#DCE6D9]' : 'text-[#203323]'}
              >
                {displayedRole}
              </span>
              <span
                className={`ml-1 inline-block h-6 w-[2.5px] animate-caret ${
                  isDark ? 'bg-[#8AC65A]' : 'bg-[#356E39]'
                }`}
              />
            </div>

            {/* Editorial Bio Paragraph */}
            <p
              className={`mt-5 max-w-xl text-base leading-[1.75] sm:text-[17px] ${
                isDark ? 'text-[#9BA99C]' : 'text-[#4A5A4C]'
              }`}
            >
              Halo! Saya merancang dan membangun antarmuka digital yang terasa
              hidup, presisi, dan berkarakter. Bagi saya, setiap baris kode
              adalah perpaduan antara rekayasa perangkat lunak yang tangguh dan
              estetika desain yang meninggalkan kesan mendalam.
            </p>

            {/* Primary & Secondary Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => handleNavigate('Projects')}
                className={`group inline-flex items-center gap-3 rounded-2xl px-7 py-4 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'bg-[#7BB34E] text-[#0D160E] shadow-[0_14px_34px_-10px_rgba(123,179,78,0.35)] hover:-translate-y-0.5 hover:bg-[#8CC45E]'
                    : 'bg-[#1E3F23] text-[#F7FAF5] shadow-[0_16px_34px_-12px_rgba(30,63,35,0.42)] hover:-translate-y-0.5 hover:bg-[#356E39]'
                }`}
              >
                <span>Explore Work</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>

              <button
                type="button"
                onClick={handleDownloadCv}
                className={`group inline-flex items-center gap-3 rounded-2xl border px-7 py-4 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                  isDark
                    ? 'border-white/15 bg-white/[0.03] text-[#EEF3EC] hover:-translate-y-0.5 hover:border-[#7BB34E]/60 hover:bg-white/[0.07]'
                    : 'border-[#1E3F23]/18 bg-[#FAFCF8]/85 text-[#142016] shadow-sm hover:-translate-y-0.5 hover:border-[#356E39] hover:bg-white'
                }`}
              >
                <span>{cvDownloaded ? 'CV Ready (PDF)' : 'Download CV'}</span>
                <Download
                  className={`h-4 w-4 transition-transform duration-300 ${
                    cvDownloaded
                      ? isDark
                        ? 'text-[#8AC65A] scale-110'
                        : 'text-[#356E39] scale-110'
                      : 'group-hover:translate-y-0.5'
                  }`}
                />
              </button>
            </div>

            {/* Subtle Divider + CONNECT Social Strip */}
            <div
              className={`mt-10 border-t pt-7 ${
                isDark ? 'border-white/10' : 'border-[#142016]/10'
              }`}
            >
              <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-6">
                <span
                  className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
                    isDark ? 'text-[#829384]' : 'text-[#5E6F60]'
                  }`}
                >
                  Connect
                </span>

                <div className="flex items-center gap-3">
                  {[
                    {
                      label: 'Instagram',
                      icon: InstagramIcon,
                      href: '#instagram',
                    },
                    {
                      label: 'GitHub',
                      icon: GithubIcon,
                      href: '#github',
                    },
                    {
                      label: 'LinkedIn',
                      icon: LinkedinIcon,
                      href: '#linkedin',
                    },
                  ].map(({ label, icon: Icon, href }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      className={`group flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 ${
                        isDark
                          ? 'border-white/10 bg-[#141E16] text-[#C8D6C9] hover:-translate-y-0.5 hover:border-[#7BB34E] hover:text-[#8AC65A]'
                          : 'border-[#142016]/10 bg-[#FAFCF8] text-[#1E3F23] shadow-[0_4px_14px_-4px_rgba(20,32,22,0.08)] hover:-translate-y-0.5 hover:border-[#356E39] hover:text-[#356E39]'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Circular Portrait Medallion */}
          <div className="relative flex items-center justify-center lg:col-span-6 lg:justify-end lg:pr-10">
            <div className="relative h-[350px] w-[350px] sm:h-[430px] sm:w-[430px] xl:h-[460px] xl:w-[460px]">
              {/* Rotating Editorial SVG Orbit Ring */}
              <svg
                viewBox="0 0 500 500"
                className="pointer-events-none absolute -inset-5 h-[calc(100%+40px)] w-[calc(100%+40px)] animate-slow-spin opacity-65"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="orbitTextPath"
                    d="M 250, 250 m -232, 0 a 232,232 0 1,1 464,0 a 232,232 0 1,1 -464,0"
                  />
                </defs>
                <circle
                  cx="250"
                  cy="250"
                  r="238"
                  fill="none"
                  stroke={isDark ? 'rgba(184,226,146,0.2)' : 'rgba(47,104,54,0.2)'}
                  strokeWidth="1"
                  strokeDasharray="5 7"
                />
                <text
                  fill={isDark ? '#98B09A' : '#465D49'}
                  fontSize="10.5"
                  fontFamily="JetBrains Mono, monospace"
                  letterSpacing="4.2px"
                >
                  <textPath href="#orbitTextPath" startOffset="4%">
                    CREATIVE ENGINEERING • DESIGN SYSTEMS • WEB ARCHITECTURE •
                  </textPath>
                </text>
              </svg>

              {/* Circular Portrait Frame */}
              <div
                className={`relative h-full w-full overflow-hidden rounded-full border-[10px] transition-all duration-500 ${
                  isDark
                    ? 'border-[#18241A] bg-[#131D15] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]'
                    : 'border-[#FAFCF8] bg-[#DCE5D5] shadow-[0_28px_70px_-20px_rgba(24,48,28,0.26)]'
                }`}
              >
                <img
                  src="/profile-photo.jpeg"
                  alt="Foto profil Rizki"
                  className="h-full w-full scale-[1.04] object-cover object-[center_28%] transition-transform duration-700 hover:scale-110"
                />
                {/* Subtle Editorial Inner Vignette */}
                <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/10" />
              </div>

              {/* Small Top-Right Accent Pill on Circle */}
              <div
                className={`absolute top-5 right-3 z-20 flex items-center gap-2 rounded-full border px-3.5 py-1.5 backdrop-blur-md transition-colors ${
                  isDark
                    ? 'border-white/15 bg-[#141E16]/88 text-[#EEF3EC]'
                    : 'border-[#1E3F23]/12 bg-[#FAFCF8]/92 text-[#142016] shadow-md'
                }`}
              >
                <Sparkles
                  className={`h-3.5 w-3.5 ${
                    isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                  }`}
                />
                <span className="font-mono text-[11px] font-medium">
                  UI / Fullstack
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* ABOUT ME SECTION (02 / Editorial Botanical Bento) */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 pt-8 pb-16 sm:px-8 lg:pt-14 lg:pb-24"
      >
        {/* Top Subtle Section Rule */}
        <div
          className={`mb-14 h-px w-full ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-white/12 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#142016]/12 to-transparent'
          }`}
        />

        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span
                className={`font-mono text-xs uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                }`}
              >
                02 / About Me
              </span>
              <span
                className={`h-px w-10 ${
                  isDark ? 'bg-white/20' : 'bg-[#142016]/20'
                }`}
              />
              <span
                className={`font-mono text-xs ${
                  isDark ? 'text-[#92A394]' : 'text-[#5A6B5C]'
                }`}
              >
                Profile &amp; Philosophy
              </span>
            </div>

            <h2
              id="about-heading"
              className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
            >
              <span className="font-[var(--font-display)]">
                Merangkai logika kode menjadi{' '}
              </span>
              <span
                className={`inline-block pr-[0.12em] -mr-[0.08em] font-sans italic font-normal tracking-[-0.01em] ${
                  isDark
                    ? 'bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent'
                }`}
              >
                pengalaman digital
              </span>{' '}
              <span className="font-[var(--font-display)]">yang berkesan.</span>
            </h2>
          </div>

          {/* Location & Status Badge */}
          <div
            className={`inline-flex self-start items-center gap-3 rounded-2xl border px-4 py-3 lg:self-auto ${
              isDark
                ? 'border-white/10 bg-[#131C15]/80 text-[#C8D6C9]'
                : 'border-[#142016]/[0.08] bg-[#FAFCF8]/90 text-[#263829] shadow-sm'
            }`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                isDark
                  ? 'bg-[#7BB34E]/15 text-[#8AC65A]'
                  : 'bg-[#356E39]/10 text-[#356E39]'
              }`}
            >
              <MapPin className="h-4 w-4" />
            </span>
            <div>
              <p className="text-xs font-bold tracking-tight">
                Berbasis di Indonesia
              </p>
              <p
                className={`font-mono text-[11px] ${
                  isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                }`}
              >
                UTC+7 • Open for Collaboration
              </p>
            </div>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN (7 cols): Interactive Narrative Card + Key Metrics */}
          <div className="flex flex-col gap-6 lg:col-span-7">
            {/* Interactive Story / Principles / Journey Card */}
            <div
              className={`flex flex-1 flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl transition-colors sm:p-8 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.1)]'
              }`}
            >
              <div>
                {/* Switchable Pill Tabs */}
                <div
                  className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 ${
                    isDark
                      ? 'border-white/8 bg-[#0E1510]'
                      : 'border-[#142016]/[0.07] bg-[#EFF3EC]'
                  }`}
                >
                  {ABOUT_TABS.map((tab) => {
                    const isSelected = aboutTab === tab.key
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setAboutTab(tab.key)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? isDark
                              ? 'bg-[#7BB34E] text-[#0C120D] shadow-sm'
                              : 'bg-[#1E3F23] text-[#F7FAF5] shadow-sm'
                            : isDark
                              ? 'text-[#96A898] hover:text-[#EEF3EC]'
                              : 'text-[#556657] hover:text-[#142016]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    )
                  })}
                </div>

                {/* Active Tab Content */}
                <div className="mt-7">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                    {aboutTab === 'story' && (
                      <Compass
                        className={`h-3.5 w-3.5 ${
                          isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                        }`}
                      />
                    )}
                    {aboutTab === 'principles' && (
                      <Sparkles
                        className={`h-3.5 w-3.5 ${
                          isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                        }`}
                      />
                    )}
                    {aboutTab === 'education' && (
                      <BookOpen
                        className={`h-3.5 w-3.5 ${
                          isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                        }`}
                      />
                    )}
                    <span
                      className={isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'}
                    >
                      {currentAbout.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                    {currentAbout.title}
                  </h3>

                  <div
                    className={`mt-4 space-y-3.5 text-[15px] leading-[1.8] sm:text-base ${
                      isDark ? 'text-[#A2B1A4]' : 'text-[#4A5A4C]'
                    }`}
                  >
                    {currentAbout.paragraphs.map((paragraph, idx) => (
                      <p key={idx}>{paragraph}</p>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom Meta Highlights inside Narrative Card */}
              <div
                className={`mt-8 grid grid-cols-1 gap-4 border-t pt-6 sm:grid-cols-2 ${
                  isDark ? 'border-white/10' : 'border-[#142016]/10'
                }`}
              >
                {currentAbout.highlights.map((item) => (
                  <div key={item.label}>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        isDark ? 'text-[#7F9181]' : 'text-[#627364]'
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold tracking-tight">
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* 3-Column Numbers / Impact Strip */}
            <div className="grid grid-cols-3 gap-3.5 sm:gap-5">
              {[
                {
                  number: '3+',
                  label: 'Tahun Eksplorasi',
                  sub: 'Web Development',
                },
                {
                  number: '20+',
                  label: 'Proyek Selesai',
                  sub: 'UI & Web Apps',
                },
                {
                  number: '100%',
                  label: 'Komitmen Detail',
                  sub: 'Clean & Responsive',
                },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className={`rounded-3xl border p-4 transition-all duration-300 sm:p-6 ${
                    isDark
                      ? 'border-white/10 bg-[#131C15]/75 hover:border-[#7BB34E]/45'
                      : 'border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-sm hover:border-[#356E39]/40'
                  }`}
                >
                  <p
                    className={`font-[var(--font-display)] text-2xl font-extrabold tracking-tight sm:text-3xl ${
                      isDark ? 'text-[#9AD16B]' : 'text-[#255429]'
                    }`}
                  >
                    {stat.number}
                  </p>
                  <p className="mt-1.5 text-xs font-bold tracking-tight sm:text-sm">
                    {stat.label}
                  </p>
                  <p
                    className={`mt-0.5 hidden font-mono text-[11px] sm:block ${
                      isDark ? 'text-[#839485]' : 'text-[#627364]'
                    }`}
                  >
                    {stat.sub}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): Core Craft Pillars + Tech Stack Matrix */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* What I Do / Craft Pillars */}
            <div
              className={`rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/80'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.08)]'
              }`}
            >
              <div className="mb-5 flex items-center justify-between">
                <span
                  className={`font-mono text-xs uppercase tracking-[0.18em] ${
                    isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                  }`}
                >
                  Bidang Keahlian
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? 'text-[#7F9181]' : 'text-[#627364]'
                  }`}
                >
                  03 Pillars
                </span>
              </div>

              <div className="space-y-3.5">
                {CRAFT_PILLARS.map(({ icon: Icon, title, desc, tag }) => (
                  <div
                    key={title}
                    className={`group rounded-2xl border p-4 transition-all duration-300 ${
                      isDark
                        ? 'border-white/8 bg-[#0F1711]/80 hover:border-[#7BB34E]/45'
                        : 'border-[#142016]/[0.07] bg-[#F4F7F1]/85 hover:border-[#356E39]/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                          isDark
                            ? 'bg-[#1D2D20] text-[#9AD16B] group-hover:bg-[#7BB34E] group-hover:text-[#0C120D]'
                            : 'bg-[#1E3F23] text-[#F7FAF5] group-hover:bg-[#356E39]'
                        }`}
                      >
                        <Icon className="h-4.5 w-4.5" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h4 className="text-sm font-bold tracking-tight">
                            {title}
                          </h4>
                          <span
                            className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                              isDark
                                ? 'bg-white/[0.06] text-[#9EB2A0]'
                                : 'bg-[#356E39]/10 text-[#2A5A2E]'
                            }`}
                          >
                            {tag}
                          </span>
                        </div>
                        <p
                          className={`mt-1.5 text-xs leading-relaxed ${
                            isDark ? 'text-[#96A698]' : 'text-[#526354]'
                          }`}
                        >
                          {desc}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Tech Stack & Tools Card */}
            <div
              className={`flex flex-1 flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/80'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.08)]'
              }`}
            >
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <span
                    className={`font-mono text-xs uppercase tracking-[0.18em] ${
                      isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                    }`}
                  >
                    Tech Stack &amp; Tools
                  </span>
                  <span
                    className={`font-mono text-[11px] ${
                      isDark ? 'text-[#7F9181]' : 'text-[#627364]'
                    }`}
                  >
                    Daily Driver
                  </span>
                </div>

                <div className="flex flex-wrap gap-2">
                  {TECH_STACK.map((tech) => (
                    <span
                      key={tech}
                      className={`group inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs font-medium transition-all duration-200 hover:-translate-y-0.5 ${
                        isDark
                          ? 'border-white/10 bg-[#0E1510] text-[#D2E0D3] hover:border-[#7BB34E] hover:text-[#9AD16B]'
                          : 'border-[#142016]/10 bg-[#F4F7F1] text-[#1E3F23] hover:border-[#356E39] hover:bg-white hover:shadow-xs'
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-transform duration-200 group-hover:scale-110 ${
                          isDark ? 'bg-white/[0.05]' : 'bg-white/90 shadow-2xs'
                        }`}
                      >
                        <TechStackLogo
                          name={tech}
                          isDark={isDark}
                          className="h-3.5 w-3.5"
                        />
                      </span>
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Subtle CTA Footer inside Tech Card */}
              <div
                className={`mt-6 flex items-center justify-between border-t pt-4 ${
                  isDark ? 'border-white/10' : 'border-[#142016]/10'
                }`}
              >
                <span
                  className={`text-xs ${
                    isDark ? 'text-[#96A698]' : 'text-[#526354]'
                  }`}
                >
                  Ingin berdiskusi soal proyek?
                </span>
                <button
                  type="button"
                  onClick={() => setAiOpen(true)}
                  className={`inline-flex items-center gap-1 text-xs font-bold transition-colors cursor-pointer ${
                    isDark
                      ? 'text-[#9AD16B] hover:text-[#B8E292]'
                      : 'text-[#255429] hover:text-[#356E39]'
                  }`}
                >
                  <span>Tanya AI Rizki</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS SECTION (03 / Selected Works & Case Studies) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 pt-8 pb-16 sm:px-8 lg:pt-12 lg:pb-24"
      >
        {/* Top Subtle Section Rule */}
        <div
          className={`mb-14 h-px w-full ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-white/12 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#142016]/12 to-transparent'
          }`}
        />

        {/* Section Header + Category Filter Pills */}
        <div className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span
                className={`font-mono text-xs uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                }`}
              >
                03 / Selected Projects
              </span>
              <span
                className={`h-px w-10 ${
                  isDark ? 'bg-white/20' : 'bg-[#142016]/20'
                }`}
              />
              <span
                className={`font-mono text-xs ${
                  isDark ? 'text-[#92A394]' : 'text-[#5A6B5C]'
                }`}
              >
                Case Studies &amp; Works
              </span>
            </div>

            <h2
              id="projects-heading"
              className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
            >
              <span className="font-[var(--font-display)]">
                Karya pilihan yang memadukan{' '}
              </span>
              <span
                className={`inline-block pr-[0.12em] -mr-[0.08em] font-sans italic font-normal tracking-[-0.01em] ${
                  isDark
                    ? 'bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent'
                }`}
              >
                rekayasa presisi
              </span>{' '}
              <span className="font-[var(--font-display)]">
                dan estetika produk.
              </span>
            </h2>
          </div>

          {/* Interactive Category Switcher */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className={`inline-flex self-start flex-wrap gap-1.5 rounded-2xl border p-1.5 lg:self-auto ${
              isDark
                ? 'border-white/10 bg-[#131C15]/85'
                : 'border-[#142016]/[0.08] bg-[#EFF3EC]/90 shadow-sm'
            }`}
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = projectFilter === category.key
              const count =
                category.key === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) =>
                      p.categories.includes(category.key)
                    ).length
              return (
                <button
                  key={category.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setProjectFilter(category.key)}
                  className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    isSelected
                      ? isDark
                        ? 'bg-[#7BB34E] text-[#0C120D] shadow-sm'
                        : 'bg-[#1E3F23] text-[#F7FAF5] shadow-sm'
                      : isDark
                        ? 'text-[#96A898] hover:text-[#EEF3EC]'
                        : 'text-[#556657] hover:text-[#142016]'
                  }`}
                >
                  <span>{category.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                      isSelected
                        ? isDark
                          ? 'bg-black/15 text-[#0C120D]'
                          : 'bg-white/15 text-[#F7FAF5]'
                        : isDark
                          ? 'bg-white/[0.06] text-[#8FA191]'
                          : 'bg-[#142016]/[0.06] text-[#556657]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* FEATURED FLAGSHIP SPOTLIGHT (Shown on 'Semua Karya') */}
        {featuredProject && (
          <article
            className={`group mb-7 overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-300 ${
              isDark
                ? 'border-white/10 bg-[#131C15]/85 shadow-[0_22px_55px_-22px_rgba(0,0,0,0.78)] hover:border-[#7BB34E]/40'
                : 'border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_20px_50px_-22px_rgba(20,32,22,0.12)] hover:border-[#356E39]/35'
            }`}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12">
              {/* Left 7 Cols: Editorial Visual Frame */}
              <div className="relative overflow-hidden p-3 sm:p-4 lg:col-span-7 lg:p-5">
                <div
                  onClick={() => setSelectedProject(featuredProject)}
                  className={`relative aspect-[16/10] h-full w-full cursor-pointer overflow-hidden rounded-2xl border ${
                    isDark
                      ? 'border-white/10 bg-[#0E1510]'
                      : 'border-[#142016]/[0.08] bg-[#E8EFE3]'
                  }`}
                >
                  <img
                    src={featuredProject.image}
                    alt={`Pratinjau proyek ${featuredProject.title}`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />

                  {/* Floating Top-Left Featured Pill */}
                  <div className="absolute top-3.5 left-3.5 flex flex-wrap items-center gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] font-medium backdrop-blur-md ${
                        isDark
                          ? 'border-white/15 bg-[#0F1711]/88 text-[#B8E292]'
                          : 'border-[#142016]/10 bg-[#FAFCF8]/92 text-[#1E3F23] shadow-sm'
                      }`}
                    >
                      <Sparkles className="h-3 w-3" />
                      Featured Case Study
                    </span>
                    <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-1 font-mono text-[11px] text-white backdrop-blur-md">
                      {featuredProject.year}
                    </span>
                  </div>

                  {/* Bottom-Right Quick Inspect Prompt */}
                  <span className="absolute right-3.5 bottom-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-black/60 px-3 py-1.5 font-mono text-[11px] text-white opacity-95 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5">
                    <span>Lihat Detail</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>

              {/* Right 5 Cols: Structured Narrative & Metrics */}
              <div className="flex flex-col justify-between p-6 pt-3 sm:p-8 sm:pt-4 lg:col-span-5 lg:py-8 lg:pr-8 lg:pl-3">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.18em] ${
                        isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                      }`}
                    >
                      {featuredProject.index} / {featuredProject.badge}
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                      }`}
                    >
                      {featuredProject.role}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-[28px] leading-tight">
                    {featuredProject.title}
                  </h3>
                  <p
                    className={`mt-1 text-sm font-medium ${
                      isDark ? 'text-[#B5C5B7]' : 'text-[#355239]'
                    }`}
                  >
                    {featuredProject.subtitle}
                  </p>

                  <p
                    className={`mt-4 text-sm leading-[1.75] sm:text-[15px] ${
                      isDark ? 'text-[#9BA99C]' : 'text-[#4A5A4C]'
                    }`}
                  >
                    {featuredProject.summary}
                  </p>

                  {/* Impact Metric Mini-Grid */}
                  <div
                    className={`mt-5 grid grid-cols-3 gap-2.5 rounded-2xl border p-3.5 ${
                      isDark
                        ? 'border-white/8 bg-[#0E1510]/90'
                        : 'border-[#142016]/[0.07] bg-[#F3F7EF]'
                    }`}
                  >
                    {featuredProject.metrics.map((metric) => (
                      <div key={metric.label}>
                        <p
                          className={`font-[var(--font-display)] text-base font-extrabold sm:text-lg ${
                            isDark ? 'text-[#9AD16B]' : 'text-[#1E3F23]'
                          }`}
                        >
                          {metric.value}
                        </p>
                        <p
                          className={`mt-0.5 text-[11px] leading-snug ${
                            isDark ? 'text-[#88998A]' : 'text-[#58695A]'
                          }`}
                        >
                          {metric.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Tech Stack Capsules */}
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {featuredProject.stack.map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium ${
                          isDark
                            ? 'border-white/10 bg-[#0E1510] text-[#CBDACE]'
                            : 'border-[#142016]/10 bg-white text-[#233D26]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action Footer */}
                <div
                  className={`mt-6 flex flex-wrap items-center gap-3 border-t pt-5 ${
                    isDark ? 'border-white/10' : 'border-[#142016]/10'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(featuredProject)}
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'bg-[#7BB34E] text-[#0D160E] hover:bg-[#8CC45E]'
                        : 'bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]'
                    }`}
                  >
                    <span>Baca Studi Kasus</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleProjectExternalAction(
                        `Membuka pratinjau langsung: ${featuredProject.title}`
                      )
                    }
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      isDark
                        ? 'border-white/12 bg-white/[0.03] text-[#DCE6D9] hover:border-[#7BB34E]/50 hover:text-white'
                        : 'border-[#142016]/12 bg-white text-[#1E3F23] hover:border-[#356E39]'
                    }`}
                  >
                    <span>Live Demo</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      handleProjectExternalAction(
                        `Membuka repositori kode: ${featuredProject.title}`
                      )
                    }
                    aria-label={`Repositori GitHub ${featuredProject.title}`}
                    className={`ml-auto inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                      isDark
                        ? 'border-white/10 bg-[#0E1510] text-[#B8C8B9] hover:border-[#7BB34E] hover:text-[#9AD16B]'
                        : 'border-[#142016]/10 bg-[#F4F7F1] text-[#1E3F23] hover:border-[#356E39]'
                    }`}
                  >
                    <GithubIcon className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </article>
        )}

        {/* CURATED PROJECT BENTO GRID */}
        <div
          className={`grid grid-cols-1 gap-6 ${
            projectFilter === 'all'
              ? 'md:grid-cols-2 lg:grid-cols-3'
              : 'md:grid-cols-2'
          }`}
        >
          {gridProjects.map((project) => (
            <article
              key={project.id}
              className={`group flex flex-col justify-between overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/82 shadow-[0_18px_45px_-22px_rgba(0,0,0,0.75)] hover:border-[#7BB34E]/45'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_16px_42px_-22px_rgba(20,32,22,0.12)] hover:border-[#356E39]/40'
              }`}
            >
              <div>
                {/* Project Preview Frame */}
                <div className="p-3 pb-0">
                  <div
                    onClick={() => setSelectedProject(project)}
                    className={`relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-2xl border ${
                      isDark
                        ? 'border-white/8 bg-[#0E1510]'
                        : 'border-[#142016]/[0.07] bg-[#E8EFE3]'
                    }`}
                  >
                    <img
                      src={project.image}
                      alt={`Pratinjau proyek ${project.title}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

                    {/* Index & Year Overlay */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                      <span
                        className={`rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium backdrop-blur-md ${
                          isDark
                            ? 'border-white/15 bg-[#0F1711]/88 text-[#B8E292]'
                            : 'border-[#142016]/10 bg-[#FAFCF8]/92 text-[#1E3F23]'
                        }`}
                      >
                        {project.badge}
                      </span>
                      <span className="rounded-full border border-white/15 bg-black/55 px-2.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-md">
                        {project.year}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 pb-4">
                  <div className="flex items-center gap-2 font-mono text-[11px]">
                    <span
                      className={isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'}
                    >
                      {project.index}
                    </span>
                    <span
                      className={isDark ? 'text-white/25' : 'text-[#142016]/25'}
                    >
                      •
                    </span>
                    <span
                      className={isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'}
                    >
                      {project.role}
                    </span>
                  </div>

                  <h3 className="mt-2 text-xl font-bold tracking-tight">
                    {project.title}
                  </h3>
                  <p
                    className={`mt-2 text-[13.5px] leading-[1.7] ${
                      isDark ? 'text-[#9BA99C]' : 'text-[#4D5E4F]'
                    }`}
                  >
                    {project.summary}
                  </p>

                  {/* Tech Stack Pills */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className={`rounded-lg border px-2.5 py-0.5 font-mono text-[10.5px] ${
                          isDark
                            ? 'border-white/10 bg-[#0E1510] text-[#C5D4C7]'
                            : 'border-[#142016]/10 bg-[#F4F7F1] text-[#223C25]'
                        }`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Card Footer Actions */}
              <div
                className={`mx-6 mb-5 flex items-center justify-between border-t pt-4 ${
                  isDark ? 'border-white/10' : 'border-[#142016]/10'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                    isDark
                      ? 'text-[#9AD16B] hover:text-[#C0E89A]'
                      : 'text-[#1E3F23] hover:text-[#356E39]'
                  }`}
                >
                  <span>Studi Kasus</span>
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      handleProjectExternalAction(
                        `Membuka pratinjau langsung: ${project.title}`
                      )
                    }
                    aria-label={`Live demo ${project.title}`}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                      isDark
                        ? 'border-white/10 bg-[#0E1510] text-[#B8C8B9] hover:border-[#7BB34E] hover:text-white'
                        : 'border-[#142016]/10 bg-[#F4F7F1] text-[#233D26] hover:border-[#356E39]'
                    }`}
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleProjectExternalAction(
                        `Membuka repositori kode: ${project.title}`
                      )
                    }
                    aria-label={`Repositori GitHub ${project.title}`}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border transition-colors cursor-pointer ${
                      isDark
                        ? 'border-white/10 bg-[#0E1510] text-[#B8C8B9] hover:border-[#7BB34E] hover:text-white'
                        : 'border-[#142016]/10 bg-[#F4F7F1] text-[#233D26] hover:border-[#356E39]'
                    }`}
                  >
                    <GithubIcon className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* SUBTLE TOAST FEEDBACK FOR DEMO / REPO LINKS */}
        {previewNotice && (
          <div
            role="status"
            className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border px-4 py-2 font-mono text-xs shadow-lg backdrop-blur-xl ${
              isDark
                ? 'border-[#7BB34E]/40 bg-[#131C15]/95 text-[#D8F0C5]'
                : 'border-[#356E39]/30 bg-[#1E3F23] text-[#F7FAF5]'
            }`}
          >
            {previewNotice}
          </div>
        )}

        {/* BOTTOM ARCHIVE & COLLABORATION BANNER */}
        <div
          className={`mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border p-6 sm:flex-row sm:items-center sm:p-7 ${
            isDark
              ? 'border-white/10 bg-[#131C15]/75'
              : 'border-[#142016]/[0.08] bg-[#FAFCF8]/88 shadow-sm'
          }`}
        >
          <div className="flex items-start gap-4 sm:items-center">
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
                isDark
                  ? 'bg-[#7BB34E]/15 text-[#9AD16B]'
                  : 'bg-[#1E3F23] text-[#F7FAF5]'
              }`}
            >
              <GithubIcon className="h-5 w-5" />
            </span>
            <div>
              <h3 className="text-sm font-bold tracking-tight sm:text-base">
                Ingin melihat eksperimen UI &amp; kode open-source lainnya?
              </h3>
              <p
                className={`mt-0.5 text-xs sm:text-sm ${
                  isDark ? 'text-[#92A394]' : 'text-[#556657]'
                }`}
              >
                Tersedia lebih dari 20 repositori publik, komponen eksperimental,
                dan studi arsitektur frontend di GitHub.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() =>
                handleProjectExternalAction(
                  'Membuka arsip lengkap GitHub @rizki'
                )
              }
              className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'border-white/12 bg-white/[0.04] text-[#EEF3EC] hover:border-[#7BB34E]/50'
                  : 'border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]'
              }`}
            >
              <span>Lihat GitHub Archive</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setAiOpen(true)}
              className={`inline-flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                isDark
                  ? 'bg-[#7BB34E] text-[#0C120D] hover:bg-[#8CC45E]'
                  : 'bg-[#356E39]/12 text-[#1E3F23] hover:bg-[#356E39]/20'
              }`}
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Tanya Detail Proyek</span>
            </button>
          </div>
        </div>
      </section>

      {/* CONTACTS SECTION (04 / Collaboration & Direct Inquiry) */}
      <section
        id="contacts"
        aria-labelledby="contacts-heading"
        className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 pt-8 pb-16 sm:px-8 lg:pt-12 lg:pb-24"
      >
        {/* Top Subtle Section Rule */}
        <div
          className={`mb-14 h-px w-full ${
            isDark
              ? 'bg-gradient-to-r from-transparent via-white/12 to-transparent'
              : 'bg-gradient-to-r from-transparent via-[#142016]/12 to-transparent'
          }`}
        />

        {/* Section Header + Availability Status Card */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2.5">
              <span
                className={`font-mono text-xs uppercase tracking-[0.2em] ${
                  isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                }`}
              >
                04 / Contacts
              </span>
              <span
                className={`h-px w-10 ${
                  isDark ? 'bg-white/20' : 'bg-[#142016]/20'
                }`}
              />
              <span
                className={`font-mono text-xs ${
                  isDark ? 'text-[#92A394]' : 'text-[#5A6B5C]'
                }`}
              >
                Collaboration &amp; Inquiry
              </span>
            </div>

            <h2
              id="contacts-heading"
              className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
            >
              <span className="font-[var(--font-display)]">
                Mari wujudkan ide menjadi{' '}
              </span>
              <span
                className={`inline-block pr-[0.12em] -mr-[0.08em] font-sans italic font-normal tracking-[-0.01em] ${
                  isDark
                    ? 'bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent'
                    : 'bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent'
                }`}
              >
                produk digital
              </span>{' '}
              <span className="font-[var(--font-display)]">berikutnya.</span>
            </h2>
          </div>

          {/* Response Time & Availability Pill */}
          <div
            className={`inline-flex self-start items-center gap-3 rounded-2xl border px-4 py-3 lg:self-auto ${
              isDark
                ? 'border-white/10 bg-[#131C15]/80 text-[#C8D6C9]'
                : 'border-[#142016]/[0.08] bg-[#FAFCF8]/90 text-[#263829] shadow-sm'
            }`}
          >
            <span
              className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                isDark
                  ? 'bg-[#7BB34E]/15 text-[#8AC65A]'
                  : 'bg-[#356E39]/10 text-[#356E39]'
              }`}
            >
              <Clock className="h-4 w-4" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <span
                  className={`h-2 w-2 rounded-full animate-pulse ${
                    isDark ? 'bg-[#8AC65A]' : 'bg-[#356E39]'
                  }`}
                />
                <p className="text-xs font-bold tracking-tight">
                  Terbuka untuk Kolaborasi Baru
                </p>
              </div>
              <p
                className={`font-mono text-[11px] ${
                  isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                }`}
              >
                Respon rata-rata &lt; 24 jam • WIB
              </p>
            </div>
          </div>
        </div>

        {/* Asymmetric 12-Col Contact Bento Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT COLUMN (5 cols): Direct Email Card + Social Channels */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Direct Email Spotlight Card */}
            <div
              className={`rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/82 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.75)]'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.1)]'
              }`}
            >
              <div className="flex items-center justify-between">
                <span
                  className={`font-mono text-xs uppercase tracking-[0.18em] ${
                    isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                  }`}
                >
                  Kontak Langsung
                </span>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    isDark
                      ? 'bg-[#7BB34E]/15 text-[#9AD16B]'
                      : 'bg-[#1E3F23] text-[#F7FAF5]'
                  }`}
                >
                  <Mail className="h-4 w-4" />
                </span>
              </div>

              <p
                className={`mt-4 text-sm leading-relaxed ${
                  isDark ? 'text-[#9BA99C]' : 'text-[#4D5E4F]'
                }`}
              >
                Punya ide produk, butuh bantuan membangun antarmuka web modern,
                atau sekadar ingin menyapa? Kirimkan pesan kapan saja.
              </p>

              {/* Copyable Email Box */}
              <div
                className={`mt-5 flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                  isDark
                    ? 'border-white/10 bg-[#0E1510]'
                    : 'border-[#142016]/[0.08] bg-[#F2F6EE]'
                }`}
              >
                <div className="min-w-0">
                  <p
                    className={`font-mono text-[10px] uppercase tracking-wider ${
                      isDark ? 'text-[#7F9181]' : 'text-[#627364]'
                    }`}
                  >
                    Alamat Email
                  </p>
                  <p className="truncate font-mono text-sm font-semibold tracking-tight sm:text-[15px]">
                    {CONTACT_EMAIL}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    emailCopied
                      ? isDark
                        ? 'bg-[#7BB34E] text-[#0C120D]'
                        : 'bg-[#356E39] text-white'
                      : isDark
                        ? 'border border-white/12 bg-white/[0.05] text-[#DCE6D9] hover:border-[#7BB34E] hover:text-white'
                        : 'border border-[#142016]/12 bg-white text-[#1E3F23] shadow-2xs hover:border-[#356E39]'
                  }`}
                >
                  {emailCopied ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              {/* Location & Timezone Meta */}
              <div
                className={`mt-5 flex items-center justify-between border-t pt-4 text-xs ${
                  isDark
                    ? 'border-white/10 text-[#8FA191]'
                    : 'border-[#142016]/10 text-[#58695A]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-3.5 w-3.5" />
                  Jakarta, Indonesia
                </span>
                <span className="font-mono text-[11px]">Remote / Hybrid</span>
              </div>
            </div>

            {/* Social & Network Directory Card */}
            <div
              className={`flex-1 rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/82'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.08)]'
              }`}
            >
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`font-mono text-xs uppercase tracking-[0.18em] ${
                    isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                  }`}
                >
                  Jejaring Sosial
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? 'text-[#7F9181]' : 'text-[#627364]'
                  }`}
                >
                  03 Channels
                </span>
              </div>

              <div className="space-y-3">
                {[
                  {
                    label: 'GitHub',
                    handle: 'github.com/rizki',
                    note: 'Open-Source & Repositories',
                    icon: GithubIcon,
                  },
                  {
                    label: 'LinkedIn',
                    handle: 'linkedin.com/in/rizki',
                    note: 'Professional Network',
                    icon: LinkedinIcon,
                  },
                  {
                    label: 'Instagram',
                    handle: '@rizki.craft',
                    note: 'UI Explorations & Daily',
                    icon: InstagramIcon,
                  },
                ].map(({ label, handle, note, icon: Icon }) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() =>
                      handleProjectExternalAction(
                        `Membuka profil ${label}: ${handle}`
                      )
                    }
                    className={`group flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                      isDark
                        ? 'border-white/8 bg-[#0E1510]/85 hover:border-[#7BB34E]/45'
                        : 'border-[#142016]/[0.07] bg-[#F4F7F1]/85 hover:border-[#356E39]/40 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                          isDark
                            ? 'bg-[#1A281D] text-[#9AD16B] group-hover:bg-[#7BB34E] group-hover:text-[#0C120D]'
                            : 'bg-[#1E3F23] text-[#F7FAF5] group-hover:bg-[#356E39]'
                        }`}
                      >
                        <Icon className="h-[18px] w-[18px]" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-bold tracking-tight">
                          {label}{' '}
                          <span
                            className={`font-mono text-[11px] font-normal ${
                              isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                            }`}
                          >
                            • {note}
                          </span>
                        </p>
                        <p
                          className={`truncate font-mono text-xs ${
                            isDark ? 'text-[#B5C6B7]' : 'text-[#39503C]'
                          }`}
                        >
                          {handle}
                        </p>
                      </div>
                    </div>

                    <ArrowUpRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                        isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                      }`}
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN (7 cols): Interactive Project Brief / Message Card */}
          <div className="lg:col-span-7">
            <div
              className={`h-full rounded-3xl border p-6 backdrop-blur-xl sm:p-8 ${
                isDark
                  ? 'border-white/10 bg-[#131C15]/82 shadow-[0_22px_55px_-22px_rgba(0,0,0,0.75)]'
                  : 'border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_20px_50px_-22px_rgba(20,32,22,0.1)]'
              }`}
            >
              {contactSubmitted ? (
                <div className="flex h-full min-h-[380px] flex-col items-start justify-center py-6">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                      isDark
                        ? 'bg-[#7BB34E]/20 text-[#9AD16B]'
                        : 'bg-[#1E3F23] text-[#F7FAF5]'
                    }`}
                  >
                    <Check className="h-6 w-6" />
                  </span>

                  <p
                    className={`mt-5 font-mono text-xs uppercase tracking-[0.18em] ${
                      isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                    }`}
                  >
                    Pesan Siap Dikirim
                  </p>
                  <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    Terima kasih, {contactName}!
                  </h3>
                  <p
                    className={`mt-3 max-w-lg text-sm leading-relaxed sm:text-[15px] ${
                      isDark ? 'text-[#9BA99C]' : 'text-[#4A5A4C]'
                    }`}
                  >
                    Detail pesan mengenai{' '}
                    <span className="font-semibold">{contactTopic}</span> telah
                    dicatat. Saya akan meninjau pesan Anda melalui{' '}
                    <span className="font-mono text-xs">{contactEmail}</span>{' '}
                    atau Anda dapat langsung meneruskannya lewat aplikasi email.
                  </p>

                  <div className="mt-7 flex flex-wrap items-center gap-3">
                    <a
                      href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                        `[${contactTopic}] Kolaborasi dari ${contactName}`
                      )}&body=${encodeURIComponent(
                        `Halo Rizki,\n\nNama: ${contactName}\nEmail: ${contactEmail}\nTopik: ${contactTopic}\n\n${contactMessage}`
                      )}`}
                      className={`inline-flex items-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-semibold transition-all duration-200 ${
                        isDark
                          ? 'bg-[#7BB34E] text-[#0D160E] hover:bg-[#8CC45E]'
                          : 'bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]'
                      }`}
                    >
                      <Mail className="h-4 w-4" />
                      <span>Buka di Aplikasi Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleResetContactForm}
                      className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3.5 text-xs font-semibold transition-colors cursor-pointer ${
                        isDark
                          ? 'border-white/12 bg-white/[0.04] text-[#DCE6D9] hover:border-[#7BB34E]'
                          : 'border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]'
                      }`}
                    >
                      <span>Tulis Pesan Baru</span>
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleContactSubmit}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span
                        className={`font-mono text-xs uppercase tracking-[0.18em] ${
                          isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                        }`}
                      >
                        Formulir Diskusi Proyek
                      </span>
                      <span
                        className={`font-mono text-[11px] ${
                          isDark ? 'text-[#7F9181]' : 'text-[#627364]'
                        }`}
                      >
                        Brief Singkat
                      </span>
                    </div>

                    <h3 className="mt-2.5 text-xl font-bold tracking-tight sm:text-2xl">
                      Ceritakan kebutuhan atau ide kolaborasi Anda.
                    </h3>

                    {/* Topic Selector Pills */}
                    <div className="mt-5">
                      <p
                        className={`mb-2.5 font-mono text-[11px] uppercase tracking-wider ${
                          isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                        }`}
                      >
                        Topik Kolaborasi
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {CONTACT_TOPICS.map((topic) => {
                          const active = contactTopic === topic
                          return (
                            <button
                              key={topic}
                              type="button"
                              onClick={() => setContactTopic(topic)}
                              className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                                active
                                  ? isDark
                                    ? 'border-[#7BB34E] bg-[#7BB34E] text-[#0C120D]'
                                  : 'border-[#1E3F23] bg-[#1E3F23] text-[#F7FAF5]'
                                  : isDark
                                    ? 'border-white/10 bg-[#0E1510] text-[#9EB0A0] hover:border-[#7BB34E]/45 hover:text-[#EEF3EC]'
                                    : 'border-[#142016]/10 bg-[#F4F7F1] text-[#455747] hover:border-[#356E39]/45 hover:bg-white'
                              }`}
                            >
                              {topic}
                            </button>
                          )
                        })}
                      </div>
                    </div>

                    {/* Name & Email Inputs */}
                    <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className={`mb-1.5 block font-mono text-[11px] uppercase tracking-wider ${
                            isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                          }`}
                        >
                          Nama Anda
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Nama lengkap atau tim"
                          className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors ${
                            isDark
                              ? 'border-white/10 bg-[#0E1510] text-[#EEF3EC] placeholder:text-[#667768] focus:border-[#7BB34E]'
                              : 'border-[#142016]/12 bg-[#F4F7F1]/80 text-[#142016] placeholder:text-[#7A8B7C] focus:border-[#356E39] focus:bg-white'
                          }`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className={`mb-1.5 block font-mono text-[11px] uppercase tracking-wider ${
                            isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                          }`}
                        >
                          Email Balasan
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="nama@perusahaan.com"
                          className={`w-full rounded-2xl border px-4 py-3 text-sm outline-none transition-colors ${
                            isDark
                              ? 'border-white/10 bg-[#0E1510] text-[#EEF3EC] placeholder:text-[#667768] focus:border-[#7BB34E]'
                              : 'border-[#142016]/12 bg-[#F4F7F1]/80 text-[#142016] placeholder:text-[#7A8B7C] focus:border-[#356E39] focus:bg-white'
                          }`}
                        />
                      </div>
                    </div>

                    {/* Message Textarea */}
                    <div className="mt-4">
                      <label
                        htmlFor="contact-message"
                        className={`mb-1.5 block font-mono text-[11px] uppercase tracking-wider ${
                          isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                        }`}
                      >
                        Detail Pesan
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        required
                        value={contactMessage}
                        onChange={(e) => setContactMessage(e.target.value)}
                        placeholder="Ceritakan secara singkat tujuan proyek, ruang lingkup, atau jadwal yang direncanakan..."
                        className={`w-full resize-none rounded-2xl border px-4 py-3 text-sm leading-relaxed outline-none transition-colors ${
                          isDark
                            ? 'border-white/10 bg-[#0E1510] text-[#EEF3EC] placeholder:text-[#667768] focus:border-[#7BB34E]'
                            : 'border-[#142016]/12 bg-[#F4F7F1]/80 text-[#142016] placeholder:text-[#7A8B7C] focus:border-[#356E39] focus:bg-white'
                        }`}
                      />
                    </div>
                  </div>

                  {/* Submit Row */}
                  <div
                    className={`mt-6 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center ${
                      isDark ? 'border-white/10' : 'border-[#142016]/10'
                    }`}
                  >
                    <p
                      className={`font-mono text-[11px] ${
                        isDark ? 'text-[#839485]' : 'text-[#627364]'
                      }`}
                    >
                      Data Anda aman &amp; hanya digunakan untuk membalas pesan.
                    </p>

                    <button
                      type="submit"
                      className={`group inline-flex items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer ${
                        isDark
                          ? 'bg-[#7BB34E] text-[#0D160E] shadow-[0_14px_34px_-10px_rgba(123,179,78,0.35)] hover:-translate-y-0.5 hover:bg-[#8CC45E]'
                          : 'bg-[#1E3F23] text-[#F7FAF5] shadow-[0_16px_34px_-12px_rgba(30,63,35,0.4)] hover:-translate-y-0.5 hover:bg-[#356E39]'
                      }`}
                    >
                      <span>Kirim Pesan</span>
                      <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* EDITORIAL FOOTER */}
        <footer
          className={`mt-16 flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center ${
            isDark ? 'border-white/10' : 'border-[#142016]/10'
          }`}
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-[var(--font-display)] text-sm font-extrabold tracking-[-0.03em]">
              PORTFOLIO
              <span className={isDark ? 'text-[#7BB34E]' : 'text-[#356E39]'}>
                .
              </span>
            </span>
            <span className={isDark ? 'text-white/20' : 'text-[#142016]/20'}>
              •
            </span>
            <p
              className={`text-xs ${
                isDark ? 'text-[#88998A]' : 'text-[#5A6B5C]'
              }`}
            >
              © 2025 Rizki. Dirancang &amp; dibangun dengan ketelitian di
              Indonesia.
            </p>
          </div>

          <button
            type="button"
            onClick={() => handleNavigate('Home')}
            className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-medium transition-all duration-200 cursor-pointer ${
              isDark
                ? 'border-white/10 bg-[#131C15]/80 text-[#B8C8B9] hover:border-[#7BB34E] hover:text-white'
                : 'border-[#142016]/10 bg-[#FAFCF8] text-[#233D26] hover:border-[#356E39]'
            }`}
          >
            <span>Kembali ke Atas</span>
            <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </footer>
      </section>

      {/* INTERACTIVE PROJECT CASE STUDY MODAL */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={() => setSelectedProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border p-5 sm:p-7 ${
              isDark
                ? 'border-white/12 bg-[#121B14] text-[#EEF3EC] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)]'
                : 'border-[#142016]/10 bg-[#FAFCF8] text-[#142016] shadow-[0_30px_80px_-20px_rgba(20,32,22,0.35)]'
            }`}
          >
            {/* Modal Top Bar */}
            <div className="mb-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-2.5 font-mono text-xs">
                <span
                  className={isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'}
                >
                  PROJECT {selectedProject.index}
                </span>
                <span className="opacity-30">/</span>
                <span className="opacity-75">{selectedProject.badge}</span>
                <span className="opacity-30">•</span>
                <span className="opacity-75">{selectedProject.year}</span>
              </div>

              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Tutup detail studi kasus"
                className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
                  isDark
                    ? 'border-white/12 bg-white/5 text-[#EEF3EC] hover:bg-white/12'
                    : 'border-[#142016]/10 bg-[#142016]/[0.04] text-[#142016] hover:bg-[#142016]/[0.1]'
                }`}
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Showcase Image */}
            <div
              className={`overflow-hidden rounded-2xl border ${
                isDark ? 'border-white/10' : 'border-[#142016]/10'
              }`}
            >
              <img
                src={selectedProject.image}
                alt={`Tampilan penuh ${selectedProject.title}`}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            {/* Title & Role */}
            <div className="mt-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <div>
                <h3
                  id="case-study-title"
                  className="text-2xl font-extrabold tracking-tight sm:text-3xl"
                >
                  {selectedProject.title}
                </h3>
                <p
                  className={`mt-1 text-sm font-medium ${
                    isDark ? 'text-[#A9BCA9]' : 'text-[#355239]'
                  }`}
                >
                  {selectedProject.subtitle}
                </p>
              </div>
              <span
                className={`self-start rounded-full border px-3 py-1 font-mono text-[11px] ${
                  isDark
                    ? 'border-[#7BB34E]/30 bg-[#7BB34E]/10 text-[#B8E292]'
                    : 'border-[#356E39]/25 bg-[#356E39]/10 text-[#1E3F23]'
                }`}
              >
                {selectedProject.role}
              </span>
            </div>

            {/* Challenge & Solution 2-Col Breakdown */}
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                className={`rounded-2xl border p-4 ${
                  isDark
                    ? 'border-white/8 bg-[#0D140F]'
                    : 'border-[#142016]/[0.07] bg-[#F3F7EF]'
                }`}
              >
                <p
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                  }`}
                >
                  Tantangan Produk
                </p>
                <p
                  className={`mt-2 text-xs leading-relaxed sm:text-[13.5px] ${
                    isDark ? 'text-[#A2B1A4]' : 'text-[#4A5A4C]'
                  }`}
                >
                  {selectedProject.challenge}
                </p>
              </div>

              <div
                className={`rounded-2xl border p-4 ${
                  isDark
                    ? 'border-white/8 bg-[#0D140F]'
                    : 'border-[#142016]/[0.07] bg-[#F3F7EF]'
                }`}
              >
                <p
                  className={`font-mono text-[11px] uppercase tracking-wider ${
                    isDark ? 'text-[#8AC65A]' : 'text-[#356E39]'
                  }`}
                >
                  Solusi &amp; Arsitektur
                </p>
                <p
                  className={`mt-2 text-xs leading-relaxed sm:text-[13.5px] ${
                    isDark ? 'text-[#A2B1A4]' : 'text-[#4A5A4C]'
                  }`}
                >
                  {selectedProject.solution}
                </p>
              </div>
            </div>

            {/* Metrics Strip */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              {selectedProject.metrics.map((metric) => (
                <div
                  key={metric.label}
                  className={`rounded-2xl border p-3.5 text-center ${
                    isDark
                      ? 'border-white/8 bg-[#0D140F]'
                      : 'border-[#142016]/[0.07] bg-white'
                  }`}
                >
                  <p
                    className={`font-[var(--font-display)] text-lg font-extrabold sm:text-xl ${
                      isDark ? 'text-[#9AD16B]' : 'text-[#1E3F23]'
                    }`}
                  >
                    {metric.value}
                  </p>
                  <p
                    className={`mt-0.5 text-[11px] ${
                      isDark ? 'text-[#8B9C8D]' : 'text-[#5A6B5C]'
                    }`}
                  >
                    {metric.label}
                  </p>
                </div>
              ))}
            </div>

            {/* Modal Footer: Stack + Buttons */}
            <div
              className={`mt-6 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center ${
                isDark ? 'border-white/10' : 'border-[#142016]/10'
              }`}
            >
              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                      isDark
                        ? 'border-white/10 bg-[#0D140F] text-[#CBDACE]'
                        : 'border-[#142016]/10 bg-[#F3F7EF] text-[#1E3F23]'
                    }`}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex shrink-0 items-center gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    handleProjectExternalAction(
                      `Membuka repositori kode: ${selectedProject.title}`
                    )
                  }
                  className={`inline-flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isDark
                      ? 'border-white/12 bg-white/[0.04] text-[#EEF3EC] hover:border-[#7BB34E]'
                      : 'border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]'
                  }`}
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  <span>Source Code</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    handleProjectExternalAction(
                      `Membuka pratinjau langsung: ${selectedProject.title}`
                    )
                  }
                  className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                    isDark
                      ? 'bg-[#7BB34E] text-[#0C120D] hover:bg-[#8CC45E]'
                      : 'bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]'
                  }`}
                >
                  <span>Kunjungi Demo</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BOTTOM-RIGHT FLOATING AI ASSISTANT BUTTON + INTERACTIVE POPOVER */}
      <div className="fixed right-5 bottom-5 z-40 sm:right-7 sm:bottom-7">
        {aiOpen && (
          <div
            className={`mb-4 w-[320px] overflow-hidden rounded-3xl border backdrop-blur-xl transition-all sm:w-[350px] ${
              isDark
                ? 'border-white/12 bg-[#131C15]/95 text-[#EEF3EC] shadow-[0_24px_60px_-12px_rgba(0,0,0,0.8)]'
                : 'border-[#142016]/10 bg-[#FAFCF8]/95 text-[#142016] shadow-[0_24px_60px_-15px_rgba(20,32,22,0.22)]'
            }`}
          >
            {/* Popover Header */}
            <div
              className={`flex items-center justify-between border-b px-5 py-3.5 ${
                isDark ? 'border-white/10' : 'border-[#142016]/8'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#356E39] text-white">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <div>
                  <p className="text-xs font-bold tracking-tight">
                    Rizki AI Concierge
                  </p>
                  <p
                    className={`font-mono text-[10px] ${
                      isDark ? 'text-[#8FA191]' : 'text-[#5A6B5C]'
                    }`}
                  >
                    Interactive Portfolio Guide
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setAiOpen(false)}
                aria-label="Close AI chat"
                className="rounded-lg p-1 opacity-70 transition-opacity hover:opacity-100 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="max-h-56 space-y-2.5 overflow-y-auto px-4 py-3.5 text-xs leading-relaxed">
              {chatHistory.map((item, index) => (
                <div
                  key={index}
                  className={`flex ${
                    item.sender === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 ${
                      item.sender === 'user'
                        ? 'bg-[#356E39] text-white'
                        : isDark
                          ? 'bg-white/[0.06] text-[#DCE6D9]'
                          : 'bg-[#1E3F23]/[0.06] text-[#1C2C1E]'
                    }`}
                  >
                    {item.text}
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Suggestion Chips */}
            <div className="flex flex-wrap gap-1.5 px-4 pb-2.5">
              {AI_SUGGESTIONS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => handleAskQuestion(prompt)}
                  className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors cursor-pointer ${
                    isDark
                      ? 'border-white/10 bg-white/[0.03] text-[#B8C8B9] hover:border-[#7BB34E] hover:text-white'
                      : 'border-[#142016]/10 bg-white text-[#3F5142] hover:border-[#356E39] hover:text-[#356E39]'
                  }`}
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault()
                handleAskQuestion(chatInput)
              }}
              className={`flex items-center gap-2 border-t px-3.5 py-2.5 ${
                isDark ? 'border-white/10' : 'border-[#142016]/8'
              }`}
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Tanya sesuatu tentang Rizki..."
                className="w-full bg-transparent text-xs outline-none placeholder:opacity-50"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1E3F23] text-white transition-colors hover:bg-[#356E39] cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
              </button>
            </form>
          </div>
        )}

        {/* Floating Trigger Button with "AI" Badge */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => setAiOpen((prev) => !prev)}
            aria-label="Open AI Portfolio Assistant"
            className={`group relative flex h-14 w-14 items-center justify-center rounded-full transition-all duration-300 cursor-pointer ${
              isDark
                ? 'bg-[#7BB34E] text-[#0D160E] shadow-[0_14px_34px_-6px_rgba(0,0,0,0.7)] hover:scale-105 hover:bg-[#8CC45E]'
                : 'bg-[#1E3F23] text-[#F7FAF5] shadow-[0_16px_34px_-8px_rgba(20,42,24,0.45)] hover:scale-105 hover:bg-[#356E39]'
            }`}
          >
            <MessageSquareText className="h-6 w-6 transition-transform duration-300 group-hover:-rotate-6" />
            <span
              className={`absolute -top-1 -right-1 rounded-full border px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none shadow-sm ${
                isDark
                  ? 'border-white/15 bg-[#142016] text-[#B8E292]'
                  : 'border-[#1E3F23]/12 bg-[#FAFCF8] text-[#1E3F23]'
              }`}
            >
              AI
            </span>
          </button>
        </div>
      </div>
    </div>
  )
}
