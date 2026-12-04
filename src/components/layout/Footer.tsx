import { ArrowUp } from "lucide-react";
import type { NavItem } from "../../types/portfolio";

interface FooterProps {
  isDark: boolean;
  onNavigate: (item: NavItem) => void;
}

export function Footer({ isDark, onNavigate }: FooterProps) {
  return (
    <footer
      className={`mt-16 flex flex-col items-start justify-between gap-4 border-t pt-8 sm:flex-row sm:items-center ${
        isDark ? "border-white/10" : "border-[#142016]/10"
      }`}
    >
      <div className="flex flex-wrap items-center gap-3">
        <span className="font-[var(--font-display)] text-sm font-extrabold tracking-[-0.03em]">
          PORTFOLIO
          <span className={isDark ? "text-[#7BB34E]" : "text-[#356E39]"}>.</span>
        </span>
        <span className={isDark ? "text-white/20" : "text-[#142016]/20"}>•</span>
        <p className={`text-xs ${isDark ? "text-[#88998A]" : "text-[#5A6B5C]"}`}>
          © 2026 Kurniawanargaa. Dirancang &amp; dibangun dengan ketelitian di Indonesia.
        </p>
      </div>

      <button
        type="button"
        onClick={() => onNavigate("Home")}
        className={`group inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] font-medium transition-all duration-200 cursor-pointer ${
          isDark
            ? "border-white/10 bg-[#131C15]/80 text-[#B8C8B9] hover:border-[#7BB34E] hover:text-white"
            : "border-[#142016]/10 bg-[#FAFCF8] text-[#233D26] hover:border-[#356E39]"
        }`}
      >
        <span>Kembali ke Atas</span>
        <ArrowUp className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
      </button>
    </footer>
  );
}
