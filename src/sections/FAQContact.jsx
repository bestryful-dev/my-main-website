// src/sections/FAQContact.jsx
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowUpRight,
  ChatCircleDots,
  Check,
  Clock,
  Copy,
  EnvelopeSimple,
  House,
  Layout,
  MapPin,
  Minus,
  PaperPlaneTilt,
  Phone,
  Plus,
  Tag,
  TerminalWindow,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import {
  BRIEF_OPTIONS,
  buildWhatsAppLink,
  COMPANY,
  FAQS,
  FOUNDER,
} from "../data/companyData";

export default function FAQContact({ activeSection = "top", onNavigate }) {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const [openFaq, setOpenFaq] = useState(0);
  const [selectedType, setSelectedType] = useState("store");
  const [selectedBudget, setSelectedBudget] = useState("180-350");
  const [selectedAddons, setSelectedAddons] = useState([]);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copiedField, setCopiedField] = useState(null);
  const [founderImgMissing, setFounderImgMissing] = useState(false);

  const handleCopy = async (value, field) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1800);
    } catch {
      if (field === "email") window.location.href = `mailto:${value}`;
    }
  };

  const toggleAddon = (id) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const composeBrief = () => {
    const typeObj = BRIEF_OPTIONS.types.find((item) => item.id === selectedType);
    const budgetObj = BRIEF_OPTIONS.budgets.find((item) => item.id === selectedBudget);
    const addonLabels = BRIEF_OPTIONS.addons
      .filter((item) => selectedAddons.includes(item.id))
      .map((item) => item[lang] || item.en);

    if (lang === "ar") {
      return [
        "مرحباً Bestryful Soft، أرغب في بدء مشروع جديد:",
        name.trim() ? `• الاسم / النشاط: ${name.trim()}` : null,
        typeObj ? `• نوع المشروع: ${typeObj.ar}` : null,
        budgetObj ? `• الميزانية التقديرية: ${budgetObj.ar}` : null,
        addonLabels.length ? `• إضافات مطلوبة: ${addonLabels.join("، ")}` : null,
        message.trim() ? `• تفاصيل إضافية: ${message.trim()}` : null,
      ]
        .filter(Boolean)
        .join("\n");
    }

    return [
      "Hello Bestryful Soft, I'd like to start a new project:",
      name.trim() ? `• Name / Business: ${name.trim()}` : null,
      typeObj ? `• Project Type: ${typeObj.en}` : null,
      budgetObj ? `• Budget Range: ${budgetObj.en}` : null,
      addonLabels.length ? `• Add-ons: ${addonLabels.join(", ")}` : null,
      message.trim() ? `• Notes: ${message.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleWhatsApp = () => {
    window.open(buildWhatsAppLink(composeBrief()), "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name.trim()
        ? `Project Brief from ${name.trim()} — Bestryful Soft`
        : "New Project Brief — Bestryful Soft"
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${encodeURIComponent(
      composeBrief()
    )}`;
  };

  const quickWaUrl = buildWhatsAppLink(
    t({
      en: "Hello Bestryful Soft, I have a question about a website or store.",
      ar: "مرحباً Bestryful Soft، لدي استفسار بخصوص تصميم موقع أو متجر.",
    })
  );

  const mobileNavTab =
    activeSection === "samples"
      ? "samples"
      : activeSection === "pricing" || activeSection === "process"
      ? "pricing"
      : activeSection === "contact"
      ? "contact"
      : "top";

  const handleDockTap = (e, id) => {
    if (!onNavigate) return;
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer
      id="contact"
      className="scroll-mt-16 mx-auto max-w-6xl px-4 pb-28 pt-16 sm:px-6 md:pb-14 sm:pt-24"
    >
      <div className="grid gap-12 lg:grid-cols-12">
        {/* FAQ Column */}
        <div className="lg:col-span-5">
          <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            <span dir="ltr" className="font-mono">05</span>
            {" · "}
            {t({ en: "FAQ", ar: "الأسئلة الشائعة" })}
          </p>
          <h2 className="font-heading mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white">
            {t({ en: "Answers before you start.", ar: "إجابات واضحة قبل البدء." })}
          </h2>

          <div className="studio-card mt-6 divide-y divide-slate-900/8 overflow-hidden rounded-2xl dark:divide-white/8">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-slate-950 sm:text-base dark:text-white"
                  >
                    <span>{t(item.q)}</span>
                    <span className="shrink-0 text-[#2563EB] dark:text-[#60A5FA]">
                      {isOpen ? <Minus size={18} /> : <Plus size={18} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={reduceMotion ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="overflow-hidden"
                      >
                        <p className="px-5 pb-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                          {t(item.a)}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Direct Studio Contact Details */}
          <div className="studio-card mt-5 rounded-2xl p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                {t({
                  en: "Available for new projects",
                  ar: "متاحون لاستقبال مشاريع جديدة",
                })}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
                <Clock size={14} />
                {t({ en: "Sana'a Time", ar: "بتوقيت صنعاء" })}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleCopy(COMPANY.whatsappDisplay, "phone")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/10 bg-slate-50 px-3.5 font-mono text-xs text-slate-800 transition-colors hover:border-[#2563EB] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
              >
                <Phone size={14} className="text-[#2563EB]" />
                <span dir="ltr">{COMPANY.whatsappDisplay}</span>
                {copiedField === "phone" ? (
                  <Check size={14} className="text-emerald-500" />
                ) : (
                  <Copy size={13} className="text-slate-400" />
                )}
              </button>

              <button
                type="button"
                onClick={() => handleCopy(COMPANY.email, "email")}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-900/10 bg-slate-50 px-3.5 font-mono text-xs text-slate-800 transition-colors hover:border-[#2563EB] dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
              >
                <EnvelopeSimple size={14} className="text-[#2563EB]" />
                <span dir="ltr">{COMPANY.email}</span>
                {copiedField === "email" ? (
                  <Check size={14} className="text-emerald-500" />
                ) : (
                  <Copy size={13} className="text-slate-400" />
                )}
              </button>
            </div>

            <p className="mt-3 inline-flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <MapPin size={14} className="text-[#2563EB]" />
              {t(COMPANY.location)}
            </p>
          </div>
        </div>

        {/* Interactive Project Brief Builder */}
        <div className="lg:col-span-7">
          <div className="studio-card rounded-3xl p-6 sm:p-8">
            <h3 className="font-heading text-2xl font-bold text-slate-950 dark:text-white">
              {t({
                en: "Build your project brief in 15 seconds.",
                ar: "جهّز ملخص مشروعك في 15 ثانية.",
              })}
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-slate-300">
              {t({
                en: "Tap what you need below and send it straight to WhatsApp or Email.",
                ar: "اختر ما تحتاجه بالأسفل ثم أرسله مباشرة عبر واتساب أو البريد للحصول على عرض سعر.",
              })}
            </p>

            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-5">
              {/* 1. Project Type Pills */}
              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t({ en: "1. What are we building?", ar: "1. ما نوع المشروع؟" })}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {BRIEF_OPTIONS.types.map((item) => {
                    const active = selectedType === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedType(item.id)}
                        className={`min-h-[44px] rounded-xl border px-3.5 text-xs font-semibold transition-all ${
                          active
                            ? "border-[#2563EB] bg-[#2563EB] text-white shadow-xs"
                            : "border-slate-900/12 bg-slate-50 text-slate-700 hover:border-slate-900/25 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/25"
                        }`}
                      >
                        {t(item)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Budget Range Pills */}
              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t({ en: "2. Estimated Budget", ar: "2. الميزانية المتوقعة" })}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {BRIEF_OPTIONS.budgets.map((item) => {
                    const active = selectedBudget === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedBudget(item.id)}
                        className={`min-h-[44px] rounded-xl border px-3.5 font-mono text-xs font-semibold transition-all ${
                          active
                            ? "border-slate-950 bg-slate-950 text-white dark:border-white dark:bg-white dark:text-slate-950"
                            : "border-slate-900/12 bg-slate-50 text-slate-700 hover:border-slate-900/25 dark:border-white/12 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/25"
                        }`}
                      >
                        {t(item)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Optional Add-ons */}
              <div>
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  {t({
                    en: "3. Optional Extras (tap to include)",
                    ar: "3. إضافات اختيارية (اضغط للتحديد)",
                  })}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {BRIEF_OPTIONS.addons.map((item) => {
                    const active = selectedAddons.includes(item.id);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => toggleAddon(item.id)}
                        className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border px-3.5 text-xs font-medium transition-all ${
                          active
                            ? "border-[#0EA5E9] bg-[#0EA5E9]/12 text-[#0284C7] dark:text-[#38BDF8]"
                            : "border-slate-900/10 bg-transparent text-slate-600 hover:border-slate-900/25 dark:border-white/10 dark:text-slate-400 dark:hover:border-white/25"
                        }`}
                      >
                        {active && <Check size={13} weight="bold" />}
                        <span>{t(item)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Name + Optional Note */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="company-name"
                    className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {t({ en: "Your Name / Business", ar: "الاسم أو اسم النشاط التجاري" })}
                  </label>
                  <input
                    id="company-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t({
                      en: "e.g., Sana'a Clinic / Ahmed",
                      ar: "مثال: متجر النخبة / أحمد",
                    })}
                    className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-900/12 bg-slate-50 px-4 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-[#09090B] dark:text-white"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="company-message"
                    className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                  >
                    {t({
                      en: "Extra Notes (Optional)",
                      ar: "ملاحظات إضافية (اختياري)",
                    })}
                  </label>
                  <textarea
                    id="company-message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder={t({
                      en: "Any links, examples, or target launch date...",
                      ar: "أي تفاصيل أخرى أو موعد إطلاق مفضل...",
                    })}
                    className="mt-1.5 w-full rounded-xl border border-slate-900/12 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none dark:border-white/12 dark:bg-[#09090B] dark:text-white"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-[#07090F] transition-transform hover:scale-[1.01]"
                >
                  <WhatsappLogo size={20} weight="fill" />
                  <span>{t({ en: "Send Brief via WhatsApp", ar: "إرسال الملخص عبر واتساب" })}</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-slate-950 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:border-white/15 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <PaperPlaneTilt size={16} />
                  <span>{t({ en: "Email", ar: "البريد" })}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Founder & End-to-End Developer Credits Card */}
      <section
        aria-label={t({ en: "Founder Credits", ar: "المطور والمؤسس" })}
        className="studio-card mt-14 overflow-hidden rounded-3xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
            {/* Portrait Slot (Add your portrait to public/images/founder.jpg) */}
            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-slate-900/10 bg-[#2563EB]/10 dark:border-white/15">
              {!founderImgMissing ? (
                <img
                  src={FOUNDER.avatar}
                  alt={t(FOUNDER.name)}
                  onError={() => setFounderImgMissing(true)}
                  className="h-full w-full object-cover object-top"
                />
              ) : (
                <div className="bg-brand-gradient flex h-full w-full items-center justify-center font-heading text-xl font-extrabold text-white">
                  MA
                </div>
              )}
            </div>

            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#2563EB]/10 px-3 py-1 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                <TerminalWindow size={14} weight="bold" />
                <span>{t({ en: "Engineered End-to-End By", ar: "تطوير وإشراف هندسي متكامل" })}</span>
              </div>

              <h3 className="font-heading mt-2.5 text-xl font-bold text-slate-950 sm:text-2xl dark:text-white">
                {t(FOUNDER.name)}
              </h3>
              <p className="text-xs font-semibold text-slate-600 sm:text-sm dark:text-slate-300">
                {t(FOUNDER.role)}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t(FOUNDER.bio)}
              </p>

              <div className="mt-3.5 flex flex-wrap gap-1.5">
                {FOUNDER.stack.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-900/10 bg-[#EEF2F7] px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="flex shrink-0">
            <a
              href={FOUNDER.portfolioUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-brand-gradient inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl px-6 text-xs font-bold text-white shadow-md shadow-blue-600/20 transition-opacity hover:opacity-95 sm:w-auto"
            >
              <span>{t({ en: "Visit My Portfolio", ar: "زيارة البورتفوليو الخاص بي" })}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </section>

      {/* Footer bottom bar */}
      <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-slate-900/10 pt-6 text-xs text-slate-500 sm:flex-row dark:border-white/10 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {COMPANY.name} — {t(COMPANY.motto)}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <a
            href={COMPANY.founderPortfolio}
            target="_blank"
            rel="noreferrer"
            className="font-medium hover:text-[#2563EB]"
          >
            {t({
              en: "Mansoor Al-emad — Founder Portfolio",
              ar: "بورتفوليو المؤسس — منصور العماد",
            })}
          </a>
          <a
            href={`mailto:${COMPANY.email}`}
            className="inline-flex items-center gap-1 hover:text-[#2563EB]"
          >
            <EnvelopeSimple size={14} />
            <span dir="ltr">{COMPANY.email}</span>
          </a>
        </div>
      </div>

      {/* Synced & Animated Mobile Bottom App Navigation */}
      <nav
        aria-label={t({ en: "Quick mobile navigation", ar: "شريط التنقل السريع" })}
        className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-5 border-t border-slate-900/10 bg-white/95 px-1.5 py-1.5 shadow-[0_-8px_28px_rgba(15,23,42,0.10)] backdrop-blur-xl md:hidden dark:border-white/10 dark:bg-[#111115]/95"
      >
        {[
          { id: "top", href: "#top", icon: House, label: { en: "Home", ar: "الرئيسية" } },
          { id: "samples", href: "#samples", icon: Layout, label: { en: "Works", ar: "الأعمال" } },
          { id: "pricing", href: "#pricing", icon: Tag, label: { en: "Prices", ar: "الأسعار" } },
          { id: "contact", href: "#contact", icon: ChatCircleDots, label: { en: "Contact", ar: "تواصل" } },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = mobileNavTab === tab.id;
          return (
            <motion.a
              key={tab.id}
              href={tab.href}
              onClick={(e) => handleDockTap(e, tab.id)}
              whileTap={reduceMotion ? undefined : { scale: 0.9 }}
              className={`relative flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-semibold transition-colors ${
                isActive
                  ? "text-[#2563EB] dark:text-[#60A5FA]"
                  : "text-slate-600 dark:text-slate-400"
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobile-dock-pill"
                  transition={
                    reduceMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 460, damping: 32 }
                  }
                  className="absolute inset-x-1.5 inset-y-0.5 rounded-2xl bg-[#2563EB]/10 dark:bg-[#2563EB]/20"
                />
              )}
              <motion.span
                animate={reduceMotion ? undefined : { scale: isActive ? 1.08 : 1 }}
                transition={{ duration: 0.16 }}
                className="relative z-10"
              >
                <Icon size={20} weight={isActive ? "fill" : "regular"} />
              </motion.span>
              <span className="relative z-10">{t(tab.label)}</span>
            </motion.a>
          );
        })}

        <motion.a
          href={quickWaUrl}
          target="_blank"
          rel="noreferrer"
          whileTap={reduceMotion ? undefined : { scale: 0.9 }}
          className="flex min-h-[50px] flex-col items-center justify-center gap-0.5 rounded-2xl text-[11px] font-bold text-[#16A34A] dark:text-[#4ADE80]"
        >
          <WhatsappLogo size={20} weight="fill" />
          <span>{t({ en: "WhatsApp", ar: "واتساب" })}</span>
        </motion.a>
      </nav>
    </footer>
  );
}