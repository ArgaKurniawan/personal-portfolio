import { ArrowUpRight, BookOpen, Check, Compass, MapPin, Sparkles } from "lucide-react";
import { TechStackLogo } from "../common/TechStackLogo";
import { FadeInView } from "../common/FadeInView";
import { ABOUT_TABS, CRAFT_PILLARS, TECH_STACK } from "../../data/portfolioData";
import type { AboutTabKey, NavItem } from "../../types/portfolio";

interface AboutSectionProps {
  isDark: boolean;
  aboutTab: AboutTabKey;
  setAboutTab: (tab: AboutTabKey) => void;
  onNavigate: (item: NavItem) => void;
}

export function AboutSection({
  isDark,
  aboutTab,
  setAboutTab,
  onNavigate,
}: AboutSectionProps) {
  const currentAbout = ABOUT_TABS.find((tab) => tab.key === aboutTab) ?? ABOUT_TABS[0];

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 pt-8 pb-16 sm:px-8 lg:pt-14 lg:pb-24"
    >
      {/* Top Subtle Section Rule */}
      <div
        className={`mb-14 h-px w-full ${
          isDark
            ? "bg-gradient-to-r from-transparent via-white/12 to-transparent"
            : "bg-gradient-to-r from-transparent via-[#142016]/12 to-transparent"
        }`}
      />

      {/* Section Header */}
      <FadeInView className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              className={`font-mono text-xs uppercase tracking-[0.2em] ${
                isDark ? "text-[#8AC65A]" : "text-[#356E39]"
              }`}
            >
              02 / About Me
            </span>
            <span className={`h-px w-10 ${isDark ? "bg-white/20" : "bg-[#142016]/20"}`} />
            <span className={`font-mono text-xs ${isDark ? "text-[#92A394]" : "text-[#5A6B5C]"}`}>
              Profile &amp; Philosophy
            </span>
          </div>

          <h2
            id="about-heading"
            className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
          >
            <span className="font-[var(--font-display)]">Merangkai logika kode menjadi </span>
            <span
              className={`inline-block pr-[0.12em] -mr-[0.08em] font-sans italic font-normal tracking-[-0.01em] ${
                isDark
                  ? "bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent"
                  : "bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent"
              }`}
            >
              pengalaman digital
            </span>{" "}
            <span className="font-[var(--font-display)]">yang berkesan.</span>
          </h2>
        </div>

        {/* Location & Status Badge */}
        <div
          className={`inline-flex self-start items-center gap-3 rounded-2xl border px-4 py-3 lg:self-auto ${
            isDark
              ? "border-white/10 bg-[#131C15]/80 text-[#C8D6C9]"
              : "border-[#142016]/[0.08] bg-[#FAFCF8]/90 text-[#263829] shadow-sm"
          }`}
        >
          <span
            className={`flex h-9 w-9 items-center justify-center rounded-xl ${
              isDark ? "bg-[#7BB34E]/15 text-[#8AC65A]" : "bg-[#356E39]/10 text-[#356E39]"
            }`}
          >
            <MapPin className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-bold tracking-tight">Berbasis di Indonesia</p>
            <p className={`font-mono text-[11px] ${isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"}`}>
              UTC+7 • Open for Collaboration
            </p>
          </div>
        </div>
      </FadeInView>

      {/* Asymmetric Editorial Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (7 cols): Interactive Narrative Card + Key Metrics */}
        <div className="flex flex-col gap-6 lg:col-span-7">
          {/* Interactive Story / Principles / Journey Card */}
          <FadeInView delay={0.05} className="flex flex-1 flex-col">
            <div
              className={`flex flex-1 flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl transition-colors sm:p-8 ${
                isDark
                  ? "border-white/10 bg-[#131C15]/80 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]"
                  : "border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.1)]"
              }`}
            >
              <div>
                {/* Switchable Pill Tabs */}
                <div
                  className={`inline-flex flex-wrap gap-1.5 rounded-2xl border p-1.5 ${
                    isDark ? "border-white/8 bg-[#0E1510]" : "border-[#142016]/[0.07] bg-[#EFF3EC]"
                  }`}
                >
                  {ABOUT_TABS.map((tab) => {
                    const isSelected = aboutTab === tab.key;
                    return (
                      <button
                        key={tab.key}
                        type="button"
                        onClick={() => setAboutTab(tab.key)}
                        className={`rounded-xl px-3.5 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? isDark
                              ? "bg-[#7BB34E] text-[#0C120D] shadow-sm"
                              : "bg-[#1E3F23] text-[#F7FAF5] shadow-sm"
                            : isDark
                              ? "text-[#96A898] hover:text-[#EEF3EC]"
                              : "text-[#556657] hover:text-[#142016]"
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>

                {/* Active Tab Content */}
                <div className="mt-7">
                  <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em]">
                    {aboutTab === "story" && (
                      <Compass
                        className={`h-3.5 w-3.5 ${isDark ? "text-[#8AC65A]" : "text-[#356E39]"}`}
                      />
                    )}
                    {aboutTab === "principles" && (
                      <Sparkles
                        className={`h-3.5 w-3.5 ${isDark ? "text-[#8AC65A]" : "text-[#356E39]"}`}
                      />
                    )}
                    {aboutTab === "education" && (
                      <BookOpen
                        className={`h-3.5 w-3.5 ${isDark ? "text-[#8AC65A]" : "text-[#356E39]"}`}
                      />
                    )}
                    <span className={isDark ? "text-[#8AC65A]" : "text-[#356E39]"}>
                      {currentAbout.eyebrow}
                    </span>
                  </div>

                  <h3 className="mt-2.5 text-xl font-bold leading-snug tracking-tight sm:text-2xl">
                    {currentAbout.title}
                  </h3>

                  <div
                    className={`mt-4 space-y-3.5 text-[15px] leading-[1.8] sm:text-base ${
                      isDark ? "text-[#A2B1A4]" : "text-[#4A5A4C]"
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
                  isDark ? "border-white/10" : "border-[#142016]/10"
                }`}
              >
                {currentAbout.highlights.map((item) => (
                  <div key={item.label}>
                    <p
                      className={`font-mono text-[11px] uppercase tracking-wider ${
                        isDark ? "text-[#7F9181]" : "text-[#627364]"
                      }`}
                    >
                      {item.label}
                    </p>
                    <p className="mt-1 text-sm font-bold tracking-tight">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </FadeInView>

          {/* 3-Column Numbers / Impact Strip */}
          <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
            {[
              {
                number: "2+",
                label: "Tahun Eksplorasi",
                sub: "Web Development",
              },
              {
                number: "3+",
                label: "Proyek Selesai",
                sub: "UI & Web Apps",
              },
              {
                number: "100%",
                label: "Komitmen Detail",
                sub: "Clean & Responsive",
              },
            ].map((stat, idx) => (
              <FadeInView
                key={stat.label}
                delay={0.1 + idx * 0.05}
                className={`rounded-2xl border p-3.5 transition-all duration-300 sm:rounded-3xl sm:p-6 ${
                  isDark
                    ? "border-white/10 bg-[#131C15]/75 hover:border-[#7BB34E]/45"
                    : "border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-sm hover:border-[#356E39]/40"
                }`}
              >
                <p
                  className={`font-[var(--font-display)] text-xl font-extrabold tracking-tight sm:text-3xl ${
                    isDark ? "text-[#9AD16B]" : "text-[#255429]"
                  }`}
                >
                  {stat.number}
                </p>
                <p className="mt-1 text-[11px] font-bold leading-snug tracking-tight sm:mt-1.5 sm:text-sm">
                  {stat.label}
                </p>
                <p
                  className={`mt-0.5 hidden font-mono text-[11px] sm:block ${
                    isDark ? "text-[#839485]" : "text-[#627364]"
                  }`}
                >
                  {stat.sub}
                </p>
              </FadeInView>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN (5 cols): Core Craft Pillars + Tech Stack Matrix */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* What I Do / Craft Pillars */}
          <FadeInView
            delay={0.15}
            className={`rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
              isDark
                ? "border-white/10 bg-[#131C15]/80"
                : "border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.08)]"
            }`}
          >
            <div className="mb-5 flex items-center justify-between">
              <span
                className={`font-mono text-xs uppercase tracking-[0.18em] ${
                  isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                }`}
              >
                Bidang Keahlian
              </span>
              <span
                className={`font-mono text-[11px] ${isDark ? "text-[#7F9181]" : "text-[#627364]"}`}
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
                      ? "border-white/8 bg-[#0F1711]/80 hover:border-[#7BB34E]/45"
                      : "border-[#142016]/[0.07] bg-[#F4F7F1]/85 hover:border-[#356E39]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex items-start gap-3.5">
                    <div
                      className={`mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-300 ${
                        isDark
                          ? "bg-[#1D2D20] text-[#9AD16B] group-hover:bg-[#7BB34E] group-hover:text-[#0C120D]"
                          : "bg-[#1E3F23] text-[#F7FAF5] group-hover:bg-[#356E39]"
                      }`}
                    >
                      <Icon className="h-4.5 w-4.5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4 className="text-sm font-bold tracking-tight">{title}</h4>
                        <span
                          className={`shrink-0 rounded-full px-2 py-0.5 font-mono text-[10px] ${
                            isDark
                              ? "bg-white/[0.06] text-[#9EB2A0]"
                              : "bg-[#356E39]/10 text-[#2A5A2E]"
                          }`}
                        >
                          {tag}
                        </span>
                      </div>
                      <p
                        className={`mt-1.5 text-xs leading-relaxed ${
                          isDark ? "text-[#96A698]" : "text-[#526354]"
                        }`}
                      >
                        {desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </FadeInView>

          {/* Tech Stack & Tools Card */}
          <FadeInView
            delay={0.2}
            className={`flex flex-1 flex-col justify-between rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
              isDark
                ? "border-white/10 bg-[#131C15]/80"
                : "border-[#142016]/[0.08] bg-[#FAFCF8]/90 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.08)]"
            }`}
          >
            <div>
              <div className="mb-4 flex items-center justify-between">
                <span
                  className={`font-mono text-xs uppercase tracking-[0.18em] ${
                    isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                  }`}
                >
                  Tech Stack &amp; Tools
                </span>
                <span
                  className={`font-mono text-[11px] ${
                    isDark ? "text-[#7F9181]" : "text-[#627364]"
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
                        ? "border-white/10 bg-[#0E1510] text-[#D2E0D3] hover:border-[#7BB34E] hover:text-[#9AD16B]"
                        : "border-[#142016]/10 bg-[#F4F7F1] text-[#1E3F23] hover:border-[#356E39] hover:bg-white hover:shadow-xs"
                    }`}
                  >
                    <span
                      className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md transition-transform duration-200 group-hover:scale-110 ${
                        isDark ? "bg-white/[0.05]" : "bg-white/90 shadow-2xs"
                      }`}
                    >
                      <TechStackLogo name={tech} isDark={isDark} className="h-3.5 w-3.5" />
                    </span>
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Subtle CTA Footer inside Tech Card */}
            <div
              className={`mt-6 flex flex-wrap items-center justify-between gap-2 border-t pt-4 ${
                isDark ? "border-white/10" : "border-[#142016]/10"
              }`}
            >
              <span className={`text-xs ${isDark ? "text-[#96A698]" : "text-[#526354]"}`}>
                Ingin berdiskusi soal proyek?
              </span>
              <button
                type="button"
                onClick={() => onNavigate("Contacts")}
                className={`inline-flex items-center gap-1 text-xs font-bold transition-colors cursor-pointer ${
                  isDark
                    ? "text-[#9AD16B] hover:text-[#B8E292]"
                    : "text-[#255429] hover:text-[#356E39]"
                }`}
              >
                <span>Hubungi Saya</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </FadeInView>
        </div>
      </div>
    </section>
  );
}
