interface ToastNoticeProps {
  notice: string | null;
  isDark: boolean;
}

export function ToastNotice({ notice, isDark }: ToastNoticeProps) {
  if (!notice) return null;

  return (
    <div
      role="status"
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full border px-4 py-2 font-mono text-xs shadow-lg backdrop-blur-xl ${
        isDark
          ? "border-[#7BB34E]/40 bg-[#131C15]/95 text-[#D8F0C5]"
          : "border-[#356E39]/30 bg-[#1E3F23] text-[#F7FAF5]"
      }`}
    >
      {notice}
    </div>
  );
}
