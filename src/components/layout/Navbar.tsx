import React from "react";
import { Download, Check, Moon, Sun } from "lucide-react";
import { NAV_ITEMS, type NavItem } from "../../types/portfolio";

interface NavbarProps {
  isDark: boolean;
  setIsDark: React.Dispatch<React.SetStateAction<boolean>>;
  activeNav: NavItem;
  onNavigate: (item: NavItem) => void;
  onDownloadCv: () => void;
  cvDownloaded: boolean;
}

export function Navbar({
  isDark,
  setIsDark,
  activeNav,
  onNavigate,
  onDownloadCv,
  cvDownloaded,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 mx-auto max-w-6xl px-5 pt-5 sm:px-8">
      <nav
        aria-label="Primary Navigation"
        className={`flex items-center justify-between rounded-full border px-5 py-3 backdrop-blur-xl transition-all duration-300 sm:px-8 sm:py-3.5 ${
          isDark
            ? "border-white/10 bg-[#131C15]/85 shadow-[0_18px_50px_-15px_rgba(0,0,0,0.75)]"
            : "border-[#142016]/[0.08] bg-[#FAFCF8]/88 shadow-[0_16px_40px_-16px_rgba(20,32,22,0.1)]"
        }`}
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onNavigate("Home");
          }}
          className="group flex items-center gap-2.5"
        >
          <img
            src="/midorii1.png"
            alt="Arga Portfolio Logo"
            className="h-8 w-auto object-contain transition-transform duration-300 group-hover:scale-105 sm:h-9"
          />
        </a>

        {/* Center Links */}
        <ul className="hidden items-center gap-1 md:flex lg:gap-2">
          {NAV_ITEMS.map((item) => {
            const active = activeNav === item;
            return (
              <li key={item}>
                <button
                  type="button"
                  onClick={() => onNavigate(item)}
                  className={`relative rounded-full px-4 py-1.5 text-sm font-medium transition-all duration-200 cursor-pointer ${
                    active
                      ? isDark
                        ? "bg-[#4E8B41]/25 text-[#D8F0C5] font-semibold"
                        : "bg-[#1E3F23] text-[#F7FAF5] font-semibold"
                      : isDark
                        ? "text-[#96A898] hover:text-[#EEF3EC]"
                        : "text-[#556657] hover:text-[#142016]"
                  }`}
                >
                  {item}
                </button>
              </li>
            );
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
                ? "border-white/12 bg-white/5 text-[#C5E39B] hover:bg-white/12"
                : "border-[#142016]/10 bg-[#142016]/[0.04] text-[#1E3F23] hover:bg-[#142016]/[0.09]"
            }`}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </header>
  );
}
