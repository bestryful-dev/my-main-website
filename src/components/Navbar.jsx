// src/components/Navbar.jsx
import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { Globe, List, Moon, Sun, WhatsappLogo, X } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { useTheme } from "../context/ThemeContext";
import { buildWhatsAppLink, COMPANY } from "../data/companyData";

const NAV_ITEMS = [
  { id: "services", href: "#services", label: { en: "Services", ar: "الخدمات" } },
  { id: "samples", href: "#samples", label: { en: "Samples", ar: "نماذج الأعمال" } },
  { id: "pricing", href: "#pricing", label: { en: "Pricing", ar: "الباقات والأسعار" } },
  { id: "contact", href: "#contact", label: { en: "Contact", ar: "تواصل" } },
];

export default function Navbar({ activeSection = "top", onNavigate }) {
  const { lang, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const reduceMotion = useReducedMotion();
  const [open, setOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 30,
    restDelta: 0.001,
  });

  const handleLinkClick = (e, id) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
    setOpen(false);
  };

  const waStartUrl = buildWhatsAppLink(
    t({
      en: "Hello Bestryful Soft, I'd like to discuss building a project.",
      ar: "مرحباً Bestryful Soft، أرغب في الاستفسار عن بناء مشروع جديد.",
    })
  );

  return (
    <header className="sticky top-0 z-40 border-b border-slate-900/10 bg-[#EEF2F7]/95 transition-colors md:bg-[#EEF2F7]/85 md:backdrop-blur-xl dark:border-white/10 dark:bg-[#09090B]/95 md:dark:bg-[#09090B]/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand */}
        <a
          href="#top"
          onClick={(e) => handleLinkClick(e, "top")}
          className="inline-flex min-h-[44px] items-center gap-3"
        >
          <img
            src="/bestryful-logo.png"
            alt={COMPANY.name}
            className="h-9 w-9 rounded-xl object-cover ring-1 ring-black/10 dark:ring-white/15"
          />
          <span className="flex flex-col leading-tight">
            <span className="font-heading text-sm font-bold text-slate-900 dark:text-white">
              {COMPANY.name}
            </span>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-400">
              {t({ en: "Web & Software Studio", ar: "للبرمجيات وحلول الويب" })}
            </span>
          </span>
        </a>

        {/* Desktop Nav with Smooth Active Pill */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive =
              activeSection === item.id ||
              (item.id === "pricing" && activeSection === "process");
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative inline-flex min-h-[44px] items-center rounded-xl px-3.5 text-sm font-semibold transition-colors ${
                  isActive
                    ? "text-[#2563EB] dark:text-[#60A5FA]"
                    : "text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="desktop-nav-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 420, damping: 32 }
                    }
                    className="absolute inset-0 rounded-xl bg-[#2563EB]/10 dark:bg-white/[0.08]"
                  />
                )}
                <span className="relative z-10">{t(item.label)}</span>
              </a>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => toggleTheme(e)}
            aria-label={t({ en: "Toggle theme", ar: "تبديل المظهر" })}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-slate-800 transition-colors hover:border-[#2563EB] dark:border-white/10 dark:bg-[#0E131D] dark:text-slate-100"
          >
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={t({ en: "Switch to Arabic", ar: "Switch to English" })}
            className="inline-flex h-11 items-center gap-1.5 rounded-xl border border-slate-900/10 bg-white px-3 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] dark:border-white/10 dark:bg-[#0E131D] dark:text-slate-100"
          >
            <Globe size={16} className="text-[#2563EB]" />
            <span>{lang === "ar" ? "EN" : "عربي"}</span>
          </button>

          <a
            href={waStartUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden min-h-[44px] items-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#1D4ED8] sm:inline-flex"
          >
            <WhatsappLogo size={17} weight="fill" />
            <span>{t({ en: "Get a Quote", ar: "اطلب مشروعك" })}</span>
          </a>

          <button
            type="button"
            onClick={() => setOpen((p) => !p)}
            aria-expanded={open}
            aria-label={t({ en: "Open menu", ar: "فتح القائمة" })}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-900/10 bg-white text-slate-900 md:hidden dark:border-white/10 dark:bg-[#0E131D] dark:text-white"
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            aria-label="Mobile"
            className="overflow-hidden border-t border-slate-900/10 bg-[#F7F8FA] px-4 py-3 md:hidden dark:border-white/10 dark:bg-[#07090F]"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive =
                  activeSection === item.id ||
                  (item.id === "pricing" && activeSection === "process");
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.id)}
                    className={`inline-flex min-h-[44px] items-center rounded-xl px-3 text-base font-semibold transition-colors ${
                      isActive
                        ? "bg-[#2563EB]/10 text-[#2563EB] dark:bg-white/[0.08] dark:text-[#60A5FA]"
                        : "text-slate-800 hover:bg-slate-900/5 dark:text-slate-100 dark:hover:bg-white/5"
                    }`}
                  >
                    {t(item.label)}
                  </a>
                );
              })}
              <a
                href={waStartUrl}
                target="_blank"
                rel="noreferrer"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-sm font-semibold text-white"
              >
                <WhatsappLogo size={18} weight="fill" />
                <span>{t({ en: "Chat on WhatsApp", ar: "تواصل عبر واتساب" })}</span>
              </a>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* Subtle Scroll Progress Line */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: smoothProgress }}
        className="bg-brand-gradient h-[2px] origin-start"
      />
    </header>
  );
}