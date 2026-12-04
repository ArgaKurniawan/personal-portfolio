import React from "react";
import { ArrowUpRight, Check, Clock, Copy, Mail, MapPin, Send } from "lucide-react";
import { InstagramIcon, GithubIcon, LinkedinIcon } from "../icons/Icons";
import { Footer } from "../layout/Footer";
import { FadeInView } from "../common/FadeInView";
import { CONTACT_TOPICS, CONTACT_EMAIL } from "../../data/portfolioData";
import type { NavItem } from "../../types/portfolio";

interface ContactsSectionProps {
  isDark: boolean;
  emailCopied: boolean;
  onCopyEmail: () => void;
  contactTopic: string;
  setContactTopic: (topic: string) => void;
  contactName: string;
  setContactName: (name: string) => void;
  contactEmail: string;
  setContactEmail: (email: string) => void;
  contactMessage: string;
  setContactMessage: (msg: string) => void;
  contactSubmitted: boolean;
  contactSending: boolean;
  contactError: string | null;
  onSubmitContact: (e: React.FormEvent<HTMLFormElement>) => void;
  onResetContact: () => void;
  onNavigate: (item: NavItem) => void;
  onExternalAction: (label: string) => void;
}

export function ContactsSection({
  isDark,
  emailCopied,
  onCopyEmail,
  contactTopic,
  setContactTopic,
  contactName,
  setContactName,
  contactEmail,
  setContactEmail,
  contactMessage,
  setContactMessage,
  contactSubmitted,
  contactSending,
  contactError,
  onSubmitContact,
  onResetContact,
  onNavigate,
  onExternalAction,
}: ContactsSectionProps) {
  return (
    <section
      id="contacts"
      aria-labelledby="contacts-heading"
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

      {/* Section Header + Availability Status Card */}
      <FadeInView className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-2xl">
          <div className="mb-4 inline-flex items-center gap-2.5">
            <span
              className={`font-mono text-xs uppercase tracking-[0.2em] ${
                isDark ? "text-[#8AC65A]" : "text-[#356E39]"
              }`}
            >
              04 / Contacts
            </span>
            <span className={`h-px w-10 ${isDark ? "bg-white/20" : "bg-[#142016]/20"}`} />
            <span className={`font-mono text-xs ${isDark ? "text-[#92A394]" : "text-[#5A6B5C]"}`}>
              Collaboration &amp; Inquiry
            </span>
          </div>

          <h2
            id="contacts-heading"
            className="text-3xl font-extrabold leading-[1.12] tracking-[-0.03em] sm:text-4xl lg:text-[44px]"
          >
            <span className="font-[var(--font-display)]">Mari wujudkan ide menjadi </span>
            <span
              className={`inline-block pr-[0.12em] -mr-[0.08em] font-sans italic font-normal tracking-[-0.01em] ${
                isDark
                  ? "bg-gradient-to-r from-[#EEF3EC] via-[#B4DC88] to-[#6CA844] bg-clip-text text-transparent"
                  : "bg-gradient-to-r from-[#142016] via-[#2B5E30] to-[#68993D] bg-clip-text text-transparent"
              }`}
            >
              produk digital
            </span>{" "}
            <span className="font-[var(--font-display)]">berikutnya.</span>
          </h2>
        </div>

        {/* Response Time & Availability Pill */}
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
            <Clock className="h-4 w-4" />
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span
                className={`h-2 w-2 rounded-full animate-pulse ${
                  isDark ? "bg-[#8AC65A]" : "bg-[#356E39]"
                }`}
              />
              <p className="text-xs font-bold tracking-tight">Terbuka untuk Kolaborasi Baru</p>
            </div>
            <p className={`font-mono text-[11px] ${isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"}`}>
              Respon rata-rata &lt; 24 jam • WIB
            </p>
          </div>
        </div>
      </FadeInView>

      {/* Asymmetric 12-Col Contact Bento Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* LEFT COLUMN (5 cols): Direct Email Card + Social Channels */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          {/* Direct Email Spotlight Card */}
          <FadeInView
            delay={0.05}
            className={`rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
              isDark
                ? "border-white/10 bg-[#131C15]/82 shadow-[0_20px_50px_-22px_rgba(0,0,0,0.75)]"
                : "border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.1)]"
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-mono text-xs uppercase tracking-[0.18em] ${
                  isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                }`}
              >
                Kontak Langsung
              </span>
              <span
                className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                  isDark ? "bg-[#7BB34E]/15 text-[#9AD16B]" : "bg-[#1E3F23] text-[#F7FAF5]"
                }`}
              >
                <Mail className="h-4 w-4" />
              </span>
            </div>

            <p
              className={`mt-4 text-sm leading-relaxed ${
                isDark ? "text-[#9BA99C]" : "text-[#4D5E4F]"
              }`}
            >
              Punya ide produk, butuh bantuan membangun antarmuka web modern, atau sekadar ingin
              menyapa? Kirimkan pesan kapan saja.
            </p>

            {/* Copyable Email Box */}
            <div
              className={`mt-5 flex items-center justify-between gap-3 rounded-2xl border p-3.5 ${
                isDark ? "border-white/10 bg-[#0E1510]" : "border-[#142016]/[0.08] bg-[#F2F6EE]"
              }`}
            >
              <div className="min-w-0">
                <p
                  className={`font-mono text-[10px] uppercase tracking-wider ${
                    isDark ? "text-[#7F9181]" : "text-[#627364]"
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
                onClick={onCopyEmail}
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                  emailCopied
                    ? isDark
                      ? "bg-[#7BB34E] text-[#0C120D]"
                      : "bg-[#356E39] text-white"
                    : isDark
                      ? "border border-white/12 bg-white/[0.05] text-[#DCE6D9] hover:border-[#7BB34E] hover:text-white"
                      : "border border-[#142016]/12 bg-white text-[#1E3F23] shadow-2xs hover:border-[#356E39]"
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
                isDark ? "border-white/10 text-[#8FA191]" : "border-[#142016]/10 text-[#58695A]"
              }`}
            >
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5" />
                Bekasi, Jawa Barat
              </span>
              <span className="font-mono text-[11px]">Remote / Hybrid</span>
            </div>
          </FadeInView>

          {/* Social & Network Directory Card */}
          <FadeInView
            delay={0.1}
            className={`flex-1 rounded-3xl border p-6 backdrop-blur-xl sm:p-7 ${
              isDark
                ? "border-white/10 bg-[#131C15]/82"
                : "border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_18px_45px_-20px_rgba(20,32,22,0.08)]"
            }`}
          >
            <div className="mb-4 flex items-center justify-between">
              <span
                className={`font-mono text-xs uppercase tracking-[0.18em] ${
                  isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                }`}
              >
                Jejaring Sosial
              </span>
              <span
                className={`font-mono text-[11px] ${isDark ? "text-[#7F9181]" : "text-[#627364]"}`}
              >
                03 Channels
              </span>
            </div>

            <div className="space-y-3">
              {[
                {
                  label: "GitHub",
                  handle: "https://github.com/ArgaKurniawan",
                  note: "Open-Source & Repositories",
                  icon: GithubIcon,
                },
                {
                  label: "LinkedIn",
                  handle: "https://www.linkedin.com/in/arga-kurniawan/",
                  note: "Professional Network",
                  icon: LinkedinIcon,
                },
                {
                  label: "Instagram",
                  handle: "https://www.instagram.com/arrrr.zip/",
                  note: "UI Explorations & Daily",
                  icon: InstagramIcon,
                },
              ].map(({ label, handle, note, icon: Icon }) => (
                <a
                  key={label}
                  href={handle}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group flex w-full items-center justify-between rounded-2xl border p-3.5 text-left transition-all duration-200 cursor-pointer ${
                    isDark
                      ? "border-white/8 bg-[#0E1510]/85 hover:border-[#7BB34E]/45"
                      : "border-[#142016]/[0.07] bg-[#F4F7F1]/85 hover:border-[#356E39]/40 hover:bg-white"
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                        isDark
                          ? "bg-[#1A281D] text-[#9AD16B] group-hover:bg-[#7BB34E] group-hover:text-[#0C120D]"
                          : "bg-[#1E3F23] text-[#F7FAF5] group-hover:bg-[#356E39]"
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-bold tracking-tight">
                        {label}{" "}
                        <span
                          className={`font-mono text-[11px] font-normal ${
                            isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"
                          }`}
                        >
                          • {note}
                        </span>
                      </p>
                      <p
                        className={`truncate font-mono text-xs ${
                          isDark ? "text-[#B5C6B7]" : "text-[#39503C]"
                        }`}
                      >
                        {handle}
                      </p>
                    </div>
                  </div>

                  <ArrowUpRight
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                    }`}
                  />
                </a>
              ))}
            </div>
          </FadeInView>
        </div>

        {/* RIGHT COLUMN (7 cols): Interactive Project Brief / Message Card */}
        <FadeInView delay={0.15} className="lg:col-span-7">
          <div
            className={`h-full rounded-3xl border p-6 backdrop-blur-xl sm:p-8 ${
              isDark
                ? "border-white/10 bg-[#131C15]/82 shadow-[0_22px_55px_-22px_rgba(0,0,0,0.75)]"
                : "border-[#142016]/[0.08] bg-[#FAFCF8]/92 shadow-[0_20px_50px_-22px_rgba(20,32,22,0.1)]"
            }`}
          >
            {contactSubmitted ? (
              <div className="flex h-full min-h-[380px] flex-col items-start justify-center py-6">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                    isDark ? "bg-[#7BB34E]/20 text-[#9AD16B]" : "bg-[#1E3F23] text-[#F7FAF5]"
                  }`}
                >
                  <Check className="h-6 w-6" />
                </span>

                <p
                  className={`mt-5 font-mono text-xs uppercase tracking-[0.18em] ${
                    isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                  }`}
                >
                  Pesan Terkirim
                </p>
                <h3 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                  Terima kasih, {contactName}!
                </h3>
                <p
                  className={`mt-3 max-w-lg text-sm leading-relaxed sm:text-[15px] ${
                    isDark ? "text-[#9BA99C]" : "text-[#4A5A4C]"
                  }`}
                >
                  Pesan Anda mengenai <span className="font-semibold">{contactTopic}</span> telah
                  berhasil dikirim ke inbox saya. Saya akan membalas melalui{" "}
                  <span className="font-mono text-xs">{contactEmail}</span> dalam waktu &lt; 24 jam.
                </p>

                <div className="mt-7 flex w-full flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                  <a
                    href={`mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(
                      `[${contactTopic}] Kolaborasi dari ${contactName}`,
                    )}&body=${encodeURIComponent(
                      `Halo Arga,\n\nNama: ${contactName}\nEmail: ${contactEmail}\nTopik: ${contactTopic}\n\n${contactMessage}`,
                    )}`}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-xs font-semibold transition-all duration-200 sm:w-auto ${
                      isDark
                        ? "bg-[#7BB34E] text-[#0D160E] hover:bg-[#8CC45E]"
                        : "bg-[#1E3F23] text-[#F7FAF5] hover:bg-[#356E39]"
                    }`}
                  >
                    <Mail className="h-4 w-4" />
                    <span>Buka di Aplikasi Email</span>
                  </a>

                  <button
                    type="button"
                    onClick={onResetContact}
                    className={`inline-flex w-full items-center justify-center gap-2 rounded-2xl border px-5 py-3.5 text-xs font-semibold transition-colors cursor-pointer sm:w-auto ${
                      isDark
                        ? "border-white/12 bg-white/[0.04] text-[#DCE6D9] hover:border-[#7BB34E]"
                        : "border-[#142016]/12 bg-white text-[#142016] hover:border-[#356E39]"
                    }`}
                  >
                    <span>Tulis Pesan Baru</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmitContact} className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`font-mono text-xs uppercase tracking-[0.18em] ${
                        isDark ? "text-[#8AC65A]" : "text-[#356E39]"
                      }`}
                    >
                      Formulir Diskusi Proyek
                    </span>
                    <span
                      className={`font-mono text-[11px] ${
                        isDark ? "text-[#7F9181]" : "text-[#627364]"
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
                        isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"
                      }`}
                    >
                      Topik Kolaborasi
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {CONTACT_TOPICS.map((topic) => {
                        const active = contactTopic === topic;
                        return (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setContactTopic(topic)}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                              active
                                ? isDark
                                  ? "border-[#7BB34E] bg-[#7BB34E] text-[#0C120D]"
                                  : "border-[#1E3F23] bg-[#1E3F23] text-[#F7FAF5]"
                                : isDark
                                  ? "border-white/10 bg-[#0E1510] text-[#9EB0A0] hover:border-[#7BB34E]/45 hover:text-[#EEF3EC]"
                                  : "border-[#142016]/10 bg-[#F4F7F1] text-[#455747] hover:border-[#356E39]/45 hover:bg-white"
                            }`}
                          >
                            {topic}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Name & Email Inputs */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className={`mb-1.5 block font-mono text-[11px] uppercase tracking-wider ${
                          isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"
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
                            ? "border-white/10 bg-[#0E1510] text-[#EEF3EC] placeholder:text-[#667768] focus:border-[#7BB34E]"
                            : "border-[#142016]/12 bg-[#F4F7F1]/80 text-[#142016] placeholder:text-[#7A8B7C] focus:border-[#356E39] focus:bg-white"
                        }`}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className={`mb-1.5 block font-mono text-[11px] uppercase tracking-wider ${
                          isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"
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
                            ? "border-white/10 bg-[#0E1510] text-[#EEF3EC] placeholder:text-[#667768] focus:border-[#7BB34E]"
                            : "border-[#142016]/12 bg-[#F4F7F1]/80 text-[#142016] placeholder:text-[#7A8B7C] focus:border-[#356E39] focus:bg-white"
                        }`}
                      />
                    </div>
                  </div>

                  {/* Message Textarea */}
                  <div className="mt-4">
                    <label
                      htmlFor="contact-message"
                      className={`mb-1.5 block font-mono text-[11px] uppercase tracking-wider ${
                        isDark ? "text-[#8FA191]" : "text-[#5A6B5C]"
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
                          ? "border-white/10 bg-[#0E1510] text-[#EEF3EC] placeholder:text-[#667768] focus:border-[#7BB34E]"
                          : "border-[#142016]/12 bg-[#F4F7F1]/80 text-[#142016] placeholder:text-[#7A8B7C] focus:border-[#356E39] focus:bg-white"
                      }`}
                    />
                  </div>
                </div>

                {/* Error Banner */}
                {contactError && (
                  <div
                    role="alert"
                    className={`mt-4 rounded-2xl border px-4 py-3 text-xs leading-relaxed ${
                      isDark
                        ? "border-red-500/30 bg-red-500/10 text-red-200"
                        : "border-red-600/20 bg-red-50 text-red-800"
                    }`}
                  >
                    {contactError}
                  </div>
                )}

                {/* Submit Row */}
                <div
                  className={`mt-6 flex flex-col justify-between gap-4 border-t pt-5 sm:flex-row sm:items-center ${
                    isDark ? "border-white/10" : "border-[#142016]/10"
                  }`}
                >
                  <p
                    className={`font-mono text-[11px] ${
                      isDark ? "text-[#839485]" : "text-[#627364]"
                    }`}
                  >
                    Data Anda aman &amp; hanya digunakan untuk membalas pesan.
                  </p>

                  <button
                    type="submit"
                    disabled={contactSending}
                    className={`group inline-flex w-full items-center justify-center gap-2.5 rounded-2xl px-7 py-3.5 text-sm font-semibold tracking-tight transition-all duration-300 cursor-pointer disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto ${
                      isDark
                        ? "bg-[#7BB34E] text-[#0D160E] shadow-[0_14px_34px_-10px_rgba(123,179,78,0.35)] hover:-translate-y-0.5 hover:bg-[#8CC45E]"
                        : "bg-[#1E3F23] text-[#F7FAF5] shadow-[0_16px_34px_-12px_rgba(30,63,35,0.4)] hover:-translate-y-0.5 hover:bg-[#356E39]"
                    }`}
                  >
                    <span>{contactSending ? "Mengirim..." : "Kirim Pesan"}</span>
                    <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </FadeInView>
      </div>

      <FadeInView delay={0.1}>
        <Footer isDark={isDark} onNavigate={onNavigate} />
      </FadeInView>
    </section>
  );
}
