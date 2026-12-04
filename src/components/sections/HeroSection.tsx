import { ArrowRight, ArrowUpRight, Check, Download, Sparkles } from "lucide-react";
import { InstagramIcon, GithubIcon, LinkedinIcon } from "../icons/Icons";
import { FadeInView } from "../common/FadeInView";
import type { NavItem } from "../../types/portfolio";

interface HeroSectionProps {
  isDark: boolean;
  displayedRole: string;
  onNavigate: (item: NavItem) => void;
  onDownloadCv: () => void;
  cvDownloaded: boolean;
}

export function HeroSection({
  isDark,
  displayedRole,
  onNavigate,
  onDownloadCv,
  cvDownloaded,
}: HeroSectionProps) {
  return (
    <main
      id="home"
      className="relative z-10 mx-auto flex min-h-[calc(100vh-80px)] max-w-6xl items-center px-5 py-8 sm:min-h-[calc(100vh-92px)] sm:px-8 sm:py-12 lg:py-16"
    >
      <div className="grid w-full grid-cols-1 items-center gap-10 sm:gap-14 lg:grid-cols-12 lg:gap-8">
        {/* LEFT COLUMN: Editorial Introduction, CTA Pair & Connect Strip */}
        <FadeInView className="lg:col-span-6 xl:col-span-6" delay={0.05}>
          {/* Eyebrow Index */}
          <div className="mb-5 inline-flex items-center gap-2.5">
            <span
              className={`font-mono text-xs uppercase tracking-[0.2em] ${
                isDark ? "text-[#8AC65A]" : "text-[#356E39]"
              }`}
            >
              01 / My digital space
            </span>
            <span className={`h-px w-10 ${isDark ? "bg-white/20" : "bg-[#142016]/20"}`} />
            <span className={`font-mono text-xs ${isDark ? "text-[#92A394]" : "text-[#5A6B5C]"}`}>
              Edition &apos;26
            </span>
          </div>

          {/* Main Display Title */}
          <h1 className="text-[42px] font-extrabold leading-[1.06] tracking-[-0.035em] sm:text-6xl xl:text-[68px]">
            <span className="font-[var(--font-display)]">Hi, I&apos;m </span>
            <span className="relative inline-block">
              <span
                className={`inline-block pr-[0.12em] font-sans italic font-normal tracking-[-0.01em] ${
                  isDark
                    ? "bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent"
                    : "bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent"
                }`}
              >
                Arga
              </span>
            </span>
          </h1>

          {/* Dynamic Typewriter Role Line */}
          <div className="mt-3 flex min-h-[34px] items-center text-lg font-semibold tracking-[-0.015em] sm:mt-3.5 sm:min-h-[38px] sm:text-2xl">
            <span className={isDark ? "text-[#DCE6D9]" : "text-[#203323]"}>{displayedRole}</span>
            <span
              className={`ml-1 inline-block h-5 w-[2.5px] animate-caret sm:h-6 ${
                isDark ? "bg-[#8AC65A]" : "bg-[#356E39]"
              }`}
            />
          </div>

          {/* Editorial Bio Paragraph */}
          <p
            className={`mt-4 max-w-xl text-[15px] leading-[1.72] sm:mt-5 sm:text-[17px] sm:leading-[1.75] ${
              isDark ? "text-[#9BA99C]" : "text-[#4A5A4C]"
            }`}
          >
            Halo! Saya merancang dan membangun antarmuka digital yang terasa hidup, presisi, dan
            berkarakter. Bagi saya, setiap baris kode adalah perpaduan antara rekayasa perangkat
            lunak yang tangguh dan estetika desain yang meninggalkan kesan mendalam.
          </p>

          {/* Primary & Secondary Action Buttons */}
          <div className="mt-7 grid grid-cols-2 gap-3 sm:mt-8 sm:flex sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => onNavigate("Projects")}
              className={`group inline-flex items-center justify-center gap-2 rounded-2xl px-4 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer sm:gap-3 sm:px-7 sm:py-4 ${
                isDark
                  ? "bg-[#7BB34E] text-[#0D160E] shadow-[0_14px_34px_-10px_rgba(123,179,78,0.35)] hover:-translate-y-0.5 hover:bg-[#8CC45E]"
                  : "bg-[#1E3F23] text-[#F7FAF5] shadow-[0_16px_34px_-12px_rgba(30,63,35,0.42)] hover:-translate-y-0.5 hover:bg-[#356E39]"
              }`}
            >
              <span>Explore Work</span>
              <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <a
              href="/CV-Arga-Kurniawan.pdf"
              target="_blank"
              rel="noopener noreferrer"
              onClick={onDownloadCv}
              className={`group inline-flex items-center justify-center gap-2 rounded-2xl border px-4 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer sm:gap-3 sm:px-7 sm:py-4 ${
                isDark
                  ? "border-white/15 bg-white/[0.03] text-[#EEF3EC] hover:-translate-y-0.5 hover:border-[#7BB34E]/60 hover:bg-white/[0.07]"
                  : "border-[#1E3F23]/18 bg-[#FAFCF8]/85 text-[#142016] shadow-sm hover:-translate-y-0.5 hover:border-[#356E39] hover:bg-white"
              }`}
            >
              <span>{cvDownloaded ? "CV Ready (PDF)" : "Download CV"}</span>
              <Download
                className={`h-4 w-4 shrink-0 transition-transform duration-300 ${
                  cvDownloaded
                    ? isDark
                      ? "text-[#8AC65A] scale-110"
                      : "text-[#356E39] scale-110"
                    : "group-hover:translate-y-0.5"
                }`}
              />
            </a>
          </div>

          {/* Subtle Divider + CONNECT Social Strip */}
          <div
            className={`mt-10 border-t pt-7 ${isDark ? "border-white/10" : "border-[#142016]/10"}`}
          >
            <div className="flex flex-col gap-3.5 sm:flex-row sm:items-center sm:gap-6">
              <span
                className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
                  isDark ? "text-[#829384]" : "text-[#5E6F60]"
                }`}
              >
                Connect
              </span>

              <div className="flex items-center gap-3">
                {[
                  {
                    label: "Instagram",
                    icon: InstagramIcon,
                    href: "https://www.instagram.com/arrrr.zip/",
                  },
                  {
                    label: "GitHub",
                    icon: GithubIcon,
                    href: "https://github.com/ArgaKurniawan",
                  },
                  {
                    label: "LinkedIn",
                    icon: LinkedinIcon,
                    href: "https://www.linkedin.com/in/arga-kurniawan",
                  },
                ].map(({ label, icon: Icon, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className={`group flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isDark
                        ? "border-white/10 bg-[#141E16] text-[#C8D6C9] hover:-translate-y-0.5 hover:border-[#7BB34E] hover:text-[#8AC65A]"
                        : "border-[#142016]/10 bg-[#FAFCF8] text-[#1E3F23] shadow-[0_4px_14px_-4px_rgba(20,32,22,0.08)] hover:-translate-y-0.5 hover:border-[#356E39] hover:text-[#356E39]"
                    }`}
                  >
                    <Icon className="h-[18px] w-[18px] transition-transform duration-200 group-hover:scale-110" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </FadeInView>

        {/* RIGHT COLUMN: Circular Portrait Medallion */}
        <FadeInView
          className="relative flex items-center justify-center py-3 sm:py-0 lg:col-span-6 lg:justify-end lg:pr-10"
          delay={0.2}
        >
          <div className="relative h-[250px] w-[250px] min-[390px]:h-[290px] min-[390px]:w-[290px] sm:h-[430px] sm:w-[430px] xl:h-[460px] xl:w-[460px]">
            {/* Rotating Editorial SVG Orbit Ring */}
            <svg
              viewBox="0 0 500 500"
              className="pointer-events-none absolute -inset-3.5 h-[calc(100%+28px)] w-[calc(100%+28px)] animate-slow-spin opacity-65 sm:-inset-5 sm:h-[calc(100%+40px)] sm:w-[calc(100%+40px)]"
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
                stroke={isDark ? "rgba(184,226,146,0.2)" : "rgba(47,104,54,0.2)"}
                strokeWidth="1"
                strokeDasharray="5 7"
              />
              <text
                fill={isDark ? "#98B09A" : "#465D49"}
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
              className={`relative h-full w-full overflow-hidden rounded-full border-[7px] transition-all duration-500 sm:border-[10px] ${
                isDark
                  ? "border-[#18241A] bg-[#131D15] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.85)]"
                  : "border-[#FAFCF8] bg-[#DCE5D5] shadow-[0_28px_70px_-20px_rgba(24,48,28,0.26)]"
              }`}
            >
              <img
                src="/profile-photo.jpeg"
                alt="Foto profil Arga"
                className="h-full w-full scale-[1.04] object-cover object-[center_28%] transition-transform duration-700 hover:scale-110"
              />
              {/* Subtle Editorial Inner Vignette */}
              <div className="pointer-events-none absolute inset-0 rounded-full ring-1 ring-inset ring-black/10" />
            </div>

            {/* Small Top-Right Accent Pill on Circle */}
            <div
              className={`absolute top-2 right-0 z-20 flex items-center gap-1.5 rounded-full border px-2.5 py-1 backdrop-blur-md transition-colors sm:top-5 sm:right-3 sm:gap-2 sm:px-3.5 sm:py-1.5 ${
                isDark
                  ? "border-white/15 bg-[#141E16]/88 text-[#EEF3EC]"
                  : "border-[#1E3F23]/12 bg-[#FAFCF8]/92 text-[#142016] shadow-md"
              }`}
            >
              <Sparkles className={`h-3 w-3 sm:h-3.5 sm:w-3.5 ${isDark ? "text-[#8AC65A]" : "text-[#356E39]"}`} />
              <span className="font-mono text-[10px] font-medium sm:text-[11px]">UI / Fullstack</span>
            </div>
          </div>
        </FadeInView>
      </div>
    </main>
  );
}
