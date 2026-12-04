import { useEffect, useState } from "react";
import { Navbar } from "./components/layout/Navbar";
import { HeroSection } from "./components/sections/HeroSection";
import { AboutSection } from "./components/sections/AboutSection";
import { ProjectsSection } from "./components/sections/ProjectsSection";
import { ContactsSection } from "./components/sections/ContactsSection";
import { ProjectModal } from "./components/ui/ProjectModal";
import { ROLES, CONTACT_TOPICS, CONTACT_EMAIL } from "./data/portfolioData";
import type {
  NavItem,
  AboutTabKey,
  ProjectCategoryKey,
  ProjectItem,
} from "./types/portfolio";

export default function App() {
  const [isDark, setIsDark] = useState(false);
  const [activeNav, setActiveNav] = useState<NavItem>("Home");
  const [aboutTab, setAboutTab] = useState<AboutTabKey>("story");
  const [projectFilter, setProjectFilter] = useState<ProjectCategoryKey>("all");
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [previewNotice, setPreviewNotice] = useState<string | null>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [cvDownloaded, setCvDownloaded] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);
  const [contactTopic, setContactTopic] = useState<string>(CONTACT_TOPICS[0]);
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactSending, setContactSending] = useState(false);
  const [contactError, setContactError] = useState<string | null>(null);

  // Typewriter effect on role subtitle
  useEffect(() => {
    const currentFullRole = ROLES[roleIndex];
    const typingSpeed = isDeleting ? 35 : 68;

    const timer = setTimeout(() => {
      if (!isDeleting && displayedRole === currentFullRole) {
        setTimeout(() => setIsDeleting(true), 1800);
        return;
      }

      if (isDeleting && displayedRole === "") {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % ROLES.length);
        return;
      }

      setDisplayedRole(currentFullRole.slice(0, displayedRole.length + (isDeleting ? -1 : 1)));
    }, typingSpeed);

    return () => clearTimeout(timer);
  }, [displayedRole, isDeleting, roleIndex]);

  // Sync active navbar item on scroll across Home, About, Projects & Contacts
  useEffect(() => {
    const handleScroll = () => {
      const contactsEl = document.getElementById("contacts");
      const projectsEl = document.getElementById("projects");
      const aboutEl = document.getElementById("about");
      const triggerLine = window.innerHeight * 0.42;
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 80;

      if (nearBottom || (contactsEl && contactsEl.getBoundingClientRect().top <= triggerLine)) {
        setActiveNav("Contacts");
      } else if (projectsEl && projectsEl.getBoundingClientRect().top <= triggerLine) {
        setActiveNav("Projects");
      } else if (aboutEl && aboutEl.getBoundingClientRect().top <= triggerLine) {
        setActiveNav("About");
      } else {
        setActiveNav("Home");
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close project case study modal on Escape & lock background scroll
  useEffect(() => {
    if (!selectedProject) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedProject(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  const handleNavigate = (item: NavItem) => {
    setActiveNav(item);
    if (item === "Home") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.getElementById(item.toLowerCase());
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDownloadCv = () => {
    setCvDownloaded(true);
    setTimeout(() => setCvDownloaded(false), 2400);
  };

  const handleProjectExternalAction = (label: string) => {
    setPreviewNotice(label);
    setTimeout(() => {
      setPreviewNotice((current) => (current === label ? null : current));
    }, 2600);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard?.writeText(CONTACT_EMAIL);
    } catch {
      // Clipboard fallback still shows confirmation UI
    }
    setEmailCopied(true);
    setTimeout(() => setEmailCopied(false), 2400);
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactMessage.trim()) {
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY as string | undefined;
    if (!accessKey) {
      setContactError(
        `Layanan kirim otomatis belum dikonfigurasi (VITE_WEB3FORMS_ACCESS_KEY). Silakan kirim langsung ke ${CONTACT_EMAIL}.`,
      );
      return;
    }

    setContactSending(true);
    setContactError(null);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,
          subject: `[${contactTopic}] Pesan Portofolio dari ${contactName.trim()}`,
          from_name: contactName.trim(),
          name: contactName.trim(),
          email: contactEmail.trim(),
          topic: contactTopic,
          message: contactMessage.trim(),
        }),
      });

      const result = (await response.json()) as { success?: boolean; message?: string };
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Gagal mengirim pesan.");
      }

      setContactSubmitted(true);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Terjadi kesalahan saat mengirim pesan.";
      setContactError(`${message} Silakan coba lagi atau kirim langsung ke ${CONTACT_EMAIL}.`);
    } finally {
      setContactSending(false);
    }
  };

  const handleResetContactForm = () => {
    setContactSubmitted(false);
    setContactError(null);
    setContactName("");
    setContactEmail("");
    setContactMessage("");
  };

  return (
    <div
      className={`relative min-h-screen overflow-x-clip transition-colors duration-500 selection:bg-[#356E39] selection:text-white ${
        isDark ? "bg-[#0C120D] text-[#EEF3EC]" : "bg-[#F4F6F0] text-[#142016]"
      }`}
    >
      {/* Architectural Ambient Background & Subtle Grid */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage: `linear-gradient(to right, ${
              isDark ? "#d9ead3" : "#142016"
            } 1px, transparent 1px), linear-gradient(to bottom, ${
              isDark ? "#d9ead3" : "#142016"
            } 1px, transparent 1px)`,
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className={`absolute -top-36 right-[10%] h-[520px] w-[520px] rounded-full blur-[130px] transition-opacity duration-500 ${
            isDark ? "bg-[#4E8B41]/20 opacity-90" : "bg-[#6F9E46]/24 opacity-85"
          }`}
        />
        <div
          className={`absolute bottom-[-140px] left-[6%] h-[420px] w-[420px] rounded-full blur-[120px] transition-opacity duration-500 ${
            isDark ? "bg-[#2E5930]/22 opacity-80" : "bg-[#C5D8AE]/55 opacity-90"
          }`}
        />
      </div>

      <Navbar
        isDark={isDark}
        setIsDark={setIsDark}
        activeNav={activeNav}
        onNavigate={handleNavigate}
        onDownloadCv={handleDownloadCv}
        cvDownloaded={cvDownloaded}
      />

      <HeroSection
        isDark={isDark}
        displayedRole={displayedRole}
        onNavigate={handleNavigate}
        onDownloadCv={handleDownloadCv}
        cvDownloaded={cvDownloaded}
      />

      <AboutSection
        isDark={isDark}
        aboutTab={aboutTab}
        setAboutTab={setAboutTab}
        onNavigate={handleNavigate}
      />

      <ProjectsSection
        isDark={isDark}
        projectFilter={projectFilter}
        setProjectFilter={setProjectFilter}
        previewNotice={previewNotice}
        onSelectProject={setSelectedProject}
        onExternalAction={handleProjectExternalAction}
      />

      <ContactsSection
        isDark={isDark}
        emailCopied={emailCopied}
        onCopyEmail={handleCopyEmail}
        contactTopic={contactTopic}
        setContactTopic={setContactTopic}
        contactName={contactName}
        setContactName={setContactName}
        contactEmail={contactEmail}
        setContactEmail={setContactEmail}
        contactMessage={contactMessage}
        setContactMessage={setContactMessage}
        contactSubmitted={contactSubmitted}
        contactSending={contactSending}
        contactError={contactError}
        onSubmitContact={handleContactSubmit}
        onResetContact={handleResetContactForm}
        onNavigate={handleNavigate}
        onExternalAction={handleProjectExternalAction}
      />

      <ProjectModal
        project={selectedProject}
        isDark={isDark}
        onClose={() => setSelectedProject(null)}
        onExternalAction={handleProjectExternalAction}
      />
    </div>
  );
}
