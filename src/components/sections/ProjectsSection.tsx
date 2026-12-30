import { ArrowRight, ArrowUpRight, ExternalLink, Sparkles } from "lucide-react";
import { GithubIcon } from "../icons/Icons";
import { TechStackLogo } from "../common/TechStackLogo";
import { FadeInView } from "../common/FadeInView";
import { PROJECT_CATEGORIES, PROJECTS } from "../../data/portfolioData";
import type { ProjectCategoryKey, ProjectItem } from "../../types/portfolio";

interface ProjectsSectionProps {
  isDark: boolean;
  projectFilter: ProjectCategoryKey;
  setProjectFilter: (filter: ProjectCategoryKey) => void;
  previewNotice: string | null;
  onSelectProject: (project: ProjectItem) => void;
  onExternalAction: (label: string) => void;
}

export function ProjectsSection({
  isDark,
  projectFilter,
  setProjectFilter,
  previewNotice,
  onSelectProject,
  onExternalAction,
}: ProjectsSectionProps) {
  const displayProjects =
    projectFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(projectFilter));

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative z-10 mx-auto max-w-6xl scroll-mt-24 px-5 pt-8 pb-16 sm:px-8 lg:pt-12 lg:pb-24"
    >
      {/* Top Subtle Section Rule */}
      <div
        className={`mb-14 h-px w-full ${
          isDark
            ? "bg-gradient-to-r from-transparent via-white/12 to-transparent"
            : "bg-gradient-to-r from-transparent via-[#142016]/12 to-transparent"
        }`}
      />

      {/* Section Header + Category Filter Pills */}
      <FadeInView className="mb-12 flex flex-col justify-between gap-7 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              className={`font-mono text-xs uppercase tracking-[0.2em] ${
                isDark ? "text-[#8AC65A]" : "text-[#356E39]"
              }`}
            >
              03 / Selected Projects
            </span>
            <span className={`h-px w-10 ${isDark ? "bg-white/20" : "bg-[#142016]/20"}`} />
            <span className={`font-mono text-xs ${isDark ? "text-[#92A394]" : "text-[#5A6B5C]"}`}>
              Case Studies &amp; Works
            </span>
          </div>

          <h2
            id="projects-heading"
            className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
          >
            <span className="font-[var(--font-display)]">Karya pilihan yang memadukan </span>
            <span
              className={`inline-block pr-[0.12em] -mr-[0.08em] font-sans italic font-normal tracking-[-0.01em] ${
                isDark
                  ? "bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent"
                  : "bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent"
              }`}
            >
              rekayasa presisi
            </span>{" "}
            <span className="font-[var(--font-display)]">dan estetika produk.</span>
          </h2>
        </div>

        {/* Interactive Category Switcher */}
        <div
          role="tablist"
          aria-label="Filter kategori proyek"
          className={`inline-flex self-start flex-wrap gap-1.5 rounded-2xl border p-1.5 lg:self-auto ${
            isDark
              ? "border-white/10 bg-[#131C15]/85"
              : "border-[#142016]/[0.08] bg-[#EFF3EC]/90 shadow-sm"
          }`}
        >
          {PROJECT_CATEGORIES.map((category) => {
            const isSelected = projectFilter === category.key;
            const count =
              category.key === "all"
                ? PROJECTS.length
                : PROJECTS.filter((p) => (p.categories as readonly string[]).includes(category.key))
                    .length;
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
                      ? "bg-[#7BB34E] text-[#0C120D] shadow-sm"
                      : "bg-[#1E3F23] text-[#F7FAF5] shadow-sm"
                    : isDark
                      ? "text-[#96A898] hover:text-[#EEF3EC]"
                      : "text-[#556657] hover:text-[#142016]"
                }`}
              >
                <span>{category.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] leading-none ${
                    isSelected
                      ? isDark
                        ? "bg-black/15 text-[#0C120D]"
                        : "bg-white/15 text-[#F7FAF5]"
                      : isDark
                        ? "bg-white/[0.06] text-[#8FA191]"
                        : "bg-[#142016]/[0.06] text-[#556657]"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </FadeInView>

      {/* FEATURED FLAGSHIP SPOTLIGHT */}
      {displayProjects.length > 0 && (
        <div className="mb-7 flex flex-col gap-7">
          {displayProjects.map((project, idx) => (
            <FadeInView key={project.id} delay={0.05 + idx * 0.08}>
              <article
                className={`group overflow-hidden rounded-3xl border backdrop-blur-xl transition-all duration-300 ${
                  isDark
                    ? "border-white/10 bg-[#131C15]/85 shadow-[0_22px_55px_-22px_rgba(0,0,0,0.78)] hover:border-[#7BB34E]/40"
                    : "border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_20px_50px_-22px_rgba(20,32,22,0.12)] hover:border-[#356E39]/35"
                }`}
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  {/* Left 7 Cols: Editorial Visual Frame */}
                  <div className="relative overflow-hidden p-3 sm:p-4 lg:col-span-7 lg:p-5">
                    <div
                      onClick={() => onSelectProject(project)}
                      className={`relative aspect-[16/10] h-full w-full cursor-pointer overflow-hidden rounded-2xl border ${
                        isDark ? "border-white/10 bg-[#0E1510]" : "border-[#142016]/[0.08] bg-[#E8EFE3]"
                      }`}
                    >
                      <img
                        src={project.image}
                        alt={`Pratinjau proyek ${project.title}`}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-70" />

                      {/* Floating Top-Left Featured Pill */}
                      <div className="absolute top-2.5 left-2.5 flex flex-wrap items-center gap-1.5 sm:top-3.5 sm:left-3.5 sm:gap-2">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium backdrop-blur-md sm:gap-1.5 sm:px-3 sm:py-1 sm:text-[11px] ${
                            isDark
                              ? "border-white/15 bg-[#0F1711]/88 text-[#B8E292]"
                              : "border-[#142016]/10 bg-[#FAFCF8]/92 text-[#1E3F23] shadow-sm"
                          }`}
                        >
                          <Sparkles className="h-2.5 w-2.5 sm:h-3 sm:w-3" />
                          Featured Case Study
                        </span>
                        <span className="rounded-full border border-white/15 bg-black/55 px-2 py-0.5 font-mono text-[10px] text-white backdrop-blur-md sm:px-2.5 sm:py-1 sm:text-[11px]">
                          {project.year}
                        </span>
                      </div>

                      {/* Bottom-Right Quick Inspect Prompt */}
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-full border border-white/20 bg-black/60 px-2.5 py-1 font-mono text-[10px] text-white opacity-95 backdrop-blur-md transition-transform duration-300 group-hover:-translate-y-0.5 sm:right-3.5 sm:bottom-3.5 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[11px]">
                        <span>Lihat Detail</span>
                        <ArrowUpRight className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                      </span>
                    </div>
                  </div>

                  {/* Right 5 Cols: Structured Narrative & Metrics */}
                  <div className="flex flex-col justify-between p-5 pt-2 sm:p-8 sm:pt-4 lg:col-span-5 lg:py-8 lg:pr-8 lg:pl-3">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                        <span
                          className={`font-mono text-xs uppercase tracking-[0.18em] ${
                            isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                          }`}
                        >
                          {project.index} / {project.badge}
                        </span>
                        <span
                          className={`font-mono text-[11px] ${
                            isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"
                          }`}
                        >
                          {project.role}
                        </span>
                      </div>

                      <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-[28px] leading-tight">
                        {project.title}
                      </h3>
                      <p
                        className={`mt-1 text-sm font-medium ${
                          isDark ? "text-[#B5C5B7]" : "text-[#355239]"
                        }`}
                      >
                        {project.subtitle}
                      </p>

                      <p
                        className={`mt-4 text-sm leading-[1.75] sm:text-[15px] ${
                          isDark ? "text-[#9BA99C]" : "text-[#4A5A4C]"
                        }`}
                      >
                        {project.summary}
                      </p>

                      {/* Impact Metric Mini-Grid */}
                      <div
                        className={`mt-5 grid grid-cols-3 gap-2 rounded-2xl border p-3 sm:gap-2.5 sm:p-3.5 ${
                          isDark
                            ? "border-white/8 bg-[#0E1510]/90"
                            : "border-[#142016]/[0.07] bg-[#F3F7EF]"
                        }`}
                      >
                        {project.metrics.map((metric) => (
                          <div key={metric.label}>
                            <p
                              className={`font-[var(--font-display)] text-sm font-extrabold sm:text-lg ${
                                isDark ? "text-[#9AD16B]" : "text-[#1E3F23]"
                              }`}
                            >
                              {metric.value}
                            </p>
                            <p
                              className={`mt-0.5 text-[10px] leading-snug sm:text-[11px] ${
                                isDark ? "text-[#88998A]" : "text-[#58695A]"
                              }`}
                            >
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Tech Stack Capsules */}
                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] font-medium ${
                              isDark
                                ? "border-white/10 bg-[#0E1510] text-[#CBDACE]"
                                : "border-[#142016]/10 bg-white text-[#233D26]"
                            }`}
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Footer */}
                    <div
                      className={`mt-6 flex flex-wrap items-center gap-2.5 border-t pt-5 sm:gap-3 ${
                        isDark ? "border-white/10" : "border-[#142016]/10"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className={`inline-flex items-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer sm:px-4 ${
                          isDark
                            ? "bg-[#7BB34E] text-[#0D160E] hover:bg-[#8CC45E]"
                            : "bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]"
                        }`}
                      >
                        <span>Baca Studi Kasus</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>

                      {project.liveUrl.startsWith("http") ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                            isDark
                              ? "border-white/12 bg-white/[0.03] text-[#DCE6D9] hover:border-[#7BB34E]/50 hover:text-white"
                              : "border-[#142016]/12 bg-white text-[#1E3F23] hover:border-[#356E39]"
                          }`}
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onExternalAction(`Pratinjau langsung untuk ${project.title} akan segera hadir!`)
                          }
                          className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                            isDark
                              ? "border-white/12 bg-white/[0.03] text-[#DCE6D9] hover:border-[#7BB34E]/50 hover:text-white"
                              : "border-[#142016]/12 bg-white text-[#1E3F23] hover:border-[#356E39]"
                          }`}
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </button>
                      )}

                      {project.repoUrl.startsWith("http") ? (
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Repositori GitHub ${project.title}`}
                          className={`ml-auto inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                            isDark
                              ? "border-white/10 bg-[#0E1510] text-[#B8C8B9] hover:border-[#7BB34E] hover:text-[#9AD16B]"
                              : "border-[#142016]/10 bg-[#F4F7F1] text-[#1E3F23] hover:border-[#356E39]"
                          }`}
                        >
                          <GithubIcon className="h-4 w-4" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() =>
                            onExternalAction(`Repositori GitHub untuk ${project.title} bersifat privat atau segera dirilis.`)
                          }
                          aria-label={`Repositori GitHub ${project.title}`}
                          className={`ml-auto inline-flex h-9 w-9 items-center justify-center rounded-xl border transition-colors cursor-pointer ${
                            isDark
                              ? "border-white/10 bg-[#0E1510] text-[#B8C8B9] hover:border-[#7BB34E] hover:text-[#9AD16B]"
                              : "border-[#142016]/10 bg-[#F4F7F1] text-[#1E3F23] hover:border-[#356E39]"
                          }`}
                        >
                          <GithubIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </article>
            </FadeInView>
          ))}
        </div>
      )}

      {/* BOTTOM ARCHIVE & COLLABORATION BANNER */}

      {/* SUBTLE TOAST FEEDBACK FOR DEMO / REPO LINKS */}
      {previewNotice && (
        <div
          role="status"
          className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border px-4 py-2 font-mono text-xs shadow-lg backdrop-blur-xl ${
            isDark
              ? "border-[#7BB34E]/40 bg-[#131C15]/95 text-[#D8F0C5]"
              : "border-[#356E39]/30 bg-[#1E3F23] text-[#F7FAF5]"
          }`}
        >
          {previewNotice}
        </div>
      )}

      {/* BOTTOM ARCHIVE & COLLABORATION BANNER */}
      <div
        className={`mt-10 flex flex-col items-start justify-between gap-5 rounded-3xl border p-6 sm:flex-row sm:items-center sm:p-7 ${
          isDark
            ? "border-white/10 bg-[#131C15]/75"
            : "border-[#142016]/[0.08] bg-[#FAFCF8]/88 shadow-sm"
        }`}
      >
        <div className="flex items-start gap-4 sm:items-center">
          <span
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl ${
              isDark ? "bg-[#7BB34E]/15 text-[#9AD16B]" : "bg-[#1E3F23] text-[#F7FAF5]"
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
                isDark ? "text-[#92A394]" : "text-[#556657]"
              }`}
            >
              Jelajahi berbagai repositori proyek, komponen UI, serta eksplorasi kode frontend
              lainnya langsung di GitHub.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="https://github.com/ArgaKurniawan"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 rounded-2xl border px-4 py-2.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
              isDark
                ? "border-white/12 bg-white/[0.04] text-[#EEF3EC] hover:border-[#7BB34E]/50"
                : "border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]"
            }`}
          >
            <span>Lihat GitHub Archive</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
