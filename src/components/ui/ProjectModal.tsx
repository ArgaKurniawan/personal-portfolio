import { ExternalLink, X } from "lucide-react";
import { GithubIcon } from "../icons/Icons";
import type { ProjectItem } from "../../types/portfolio";

interface ProjectModalProps {
  project: ProjectItem | null;
  isDark: boolean;
  onClose: () => void;
  onExternalAction: (label: string) => void;
}

export function ProjectModal({ project, isDark, onClose, onExternalAction }: ProjectModalProps) {
  if (!project) return null;
  const selectedProject = project;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="case-study-title"
      onClick={() => onClose()}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-3 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className={`relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-2xl border p-4 sm:max-h-[90vh] sm:rounded-3xl sm:p-7 ${
          isDark
            ? "border-white/12 bg-[#121B14] text-[#EEF3EC] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.9)]"
            : "border-[#142016]/10 bg-[#FAFCF8] text-[#142016] shadow-[0_30px_80px_-20px_rgba(20,32,22,0.35)]"
        }`}
      >
        {/* Modal Top Bar */}
        <div className="mb-3.5 flex items-center justify-between gap-3 sm:mb-4 sm:gap-4">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-mono text-[11px] sm:gap-2.5 sm:text-xs">
            <span className={isDark ? "text-[#8AC65A]" : "text-[#356E39]"}>
              PROJECT {selectedProject.index}
            </span>
            <span className="opacity-30">/</span>
            <span className="opacity-75">{selectedProject.badge}</span>
            <span className="opacity-30">•</span>
            <span className="opacity-75">{selectedProject.year}</span>
          </div>

          <button
            type="button"
            onClick={() => onClose()}
            aria-label="Tutup detail studi kasus"
            className={`flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer ${
              isDark
                ? "border-white/12 bg-white/5 text-[#EEF3EC] hover:bg-white/12"
                : "border-[#142016]/10 bg-[#142016]/[0.04] text-[#142016] hover:bg-[#142016]/[0.1]"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Showcase Image */}
        <div
          className={`flex items-center justify-center overflow-hidden rounded-2xl border ${
            isDark ? "border-white/10 bg-[#0E1510]" : "border-[#142016]/10 bg-[#E8EFE3]"
          }`}
        >
          <img
            src={selectedProject.image}
            alt={`Tampilan penuh ${selectedProject.title}`}
            className="aspect-[16/10] w-full object-contain p-2 sm:p-3"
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
              className={`mt-1 text-sm font-medium ${isDark ? "text-[#A9BCA9]" : "text-[#355239]"}`}
            >
              {selectedProject.subtitle}
            </p>
          </div>
          <span
            className={`self-start rounded-full border px-3 py-1 font-mono text-[11px] ${
              isDark
                ? "border-[#7BB34E]/30 bg-[#7BB34E]/10 text-[#B8E292]"
                : "border-[#356E39]/25 bg-[#356E39]/10 text-[#1E3F23]"
            }`}
          >
            {selectedProject.role}
          </span>
        </div>

        {/* Challenge & Solution 2-Col Breakdown */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div
            className={`rounded-2xl border p-4 ${
              isDark ? "border-white/8 bg-[#0D140F]" : "border-[#142016]/[0.07] bg-[#F3F7EF]"
            }`}
          >
            <p
              className={`font-mono text-[11px] uppercase tracking-wider ${
                isDark ? "text-[#8AC65A]" : "text-[#356E39]"
              }`}
            >
              Tantangan Produk
            </p>
            <p
              className={`mt-2 text-xs leading-relaxed sm:text-[13.5px] ${
                isDark ? "text-[#A2B1A4]" : "text-[#4A5A4C]"
              }`}
            >
              {selectedProject.challenge}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-4 ${
              isDark ? "border-white/8 bg-[#0D140F]" : "border-[#142016]/[0.07] bg-[#F3F7EF]"
            }`}
          >
            <p
              className={`font-mono text-[11px] uppercase tracking-wider ${
                isDark ? "text-[#8AC65A]" : "text-[#356E39]"
              }`}
            >
              Solusi &amp; Arsitektur
            </p>
            <p
              className={`mt-2 text-xs leading-relaxed sm:text-[13.5px] ${
                isDark ? "text-[#A2B1A4]" : "text-[#4A5A4C]"
              }`}
            >
              {selectedProject.solution}
            </p>
          </div>
        </div>

        {/* Metrics Strip */}
        <div className="mt-4 grid grid-cols-3 gap-2 sm:gap-3">
          {selectedProject.metrics.map((metric) => (
            <div
              key={metric.label}
              className={`rounded-xl border p-2.5 text-center sm:rounded-2xl sm:p-3.5 ${
                isDark ? "border-white/8 bg-[#0D140F]" : "border-[#142016]/[0.07] bg-white"
              }`}
            >
              <p
                className={`font-[var(--font-display)] text-base font-extrabold sm:text-xl ${
                  isDark ? "text-[#9AD16B]" : "text-[#1E3F23]"
                }`}
              >
                {metric.value}
              </p>
              <p
                className={`mt-0.5 text-[10px] leading-tight sm:text-[11px] ${
                  isDark ? "text-[#8B9C8D]" : "text-[#5A6B5C]"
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
            isDark ? "border-white/10" : "border-[#142016]/10"
          }`}
        >
          <div className="flex flex-wrap gap-1.5">
            {selectedProject.stack.map((tech) => (
              <span
                key={tech}
                className={`rounded-lg border px-2.5 py-1 font-mono text-[11px] ${
                  isDark
                    ? "border-white/10 bg-[#0D140F] text-[#CBDACE]"
                    : "border-[#142016]/10 bg-[#F3F7EF] text-[#1E3F23]"
                }`}
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:shrink-0 sm:items-center">
            {selectedProject.repoUrl.startsWith("http") ? (
              <a
                href={selectedProject.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                  isDark
                    ? "border-white/12 bg-white/[0.04] text-[#EEF3EC] hover:border-[#7BB34E]"
                    : "border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]"
                }`}
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Source Code</span>
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onExternalAction(`Repositori GitHub untuk ${selectedProject.title} bersifat privat atau segera dirilis.`)
                }
                className={`inline-flex items-center justify-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                  isDark
                    ? "border-white/12 bg-white/[0.04] text-[#EEF3EC] hover:border-[#7BB34E]"
                    : "border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]"
                }`}
              >
                <GithubIcon className="h-3.5 w-3.5" />
                <span>Source Code</span>
              </button>
            )}

            {selectedProject.liveUrl.startsWith("http") ? (
              <a
                href={selectedProject.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                  isDark
                    ? "bg-[#7BB34E] text-[#0C120D] hover:bg-[#8CC45E]"
                    : "bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]"
                }`}
              >
                <span>Kunjungi Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : (
              <button
                type="button"
                onClick={() =>
                  onExternalAction(`Pratinjau langsung untuk ${selectedProject.title} akan segera hadir!`)
                }
                className={`inline-flex items-center justify-center gap-2 rounded-xl px-3.5 py-2.5 text-xs font-semibold transition-colors cursor-pointer sm:px-4 ${
                  isDark
                    ? "bg-[#7BB34E] text-[#0C120D] hover:bg-[#8CC45E]"
                    : "bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]"
                }`}
              >
                <span>Kunjungi Demo</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
