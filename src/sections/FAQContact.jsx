// src/sections/FAQContact.jsx
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  Check,
  Copy,
  EnvelopeSimple,
  MapPin,
  Minus,
  PaperPlaneTilt,
  Plus,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { buildWhatsAppLink, COMPANY, FAQS } from "../data/companyData";

export default function FAQContact() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [openFaq, setOpenFaq] = useState(0);
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);
  const [waHint, setWaHint] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(COMPANY.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${COMPANY.email}`;
    }
  };

  const handleWhatsApp = () => {
    if (!message.trim()) {
      setWaHint(true);
      document.getElementById("company-message")?.focus();
      return;
    }
    setWaHint(false);
    const text = [name ? `Name: ${name}` : null, message.trim()]
      .filter(Boolean)
      .join("\n\n");
    window.open(buildWhatsAppLink(text), "_blank", "noopener,noreferrer");
  };

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      name ? `Inquiry from ${name} — Bestryful Soft` : "Project Inquiry — Bestryful Soft"
    );
    window.location.href = `mailto:${COMPANY.email}?subject=${subject}&body=${encodeURIComponent(
      message.trim()
    )}`;
  };

  const quickWaUrl = buildWhatsAppLink(
    t({
      en: "Hello Bestryful Soft, I have a question about a website or store.",
      ar: "مرحباً Bestryful Soft، لدي استفسار بخصوص تصميم موقع أو متجر.",
    })
  );

  return (
    <footer id="contact" className="mx-auto max-w-6xl px-4 pb-14 pt-16 sm:px-6 sm:pt-24">
      <div className="grid gap-12 lg:grid-cols-12">
        {/* FAQ Column */}
        <div className="lg:col-span-6">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            {t({ en: "Common Questions", ar: "الأسئلة الشائعة" })}
          </p>
          <h2 className="font-heading mt-2 text-3xl font-bold text-slate-900 dark:text-white">
            {t({ en: "Answers before you start.", ar: "إجابات واضحة قبل البدء." })}
          </h2>

          <div className="mt-6 divide-y divide-slate-900/10 overflow-hidden rounded-2xl border border-slate-900/10 bg-white dark:divide-white/10 dark:border-white/10 dark:bg-[#0E131D]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={idx}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-start text-sm font-semibold text-slate-900 sm:text-base dark:text-white"
                  >
                    <span>{t(item.q)}</span>
                    <span className="shrink-0 text-[#2563EB]">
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
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-6">
          <div className="rounded-3xl border border-slate-900/10 bg-white p-6 shadow-xl shadow-slate-900/5 sm:p-8 dark:border-white/10 dark:bg-[#0E131D] dark:shadow-black/40">
            <h3 className="font-heading text-2xl font-bold text-slate-900 dark:text-white">
              {t({ en: "Start your project today.", ar: "ابدأ مشروعك اليوم." })}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
              {t({
                en: "Send your idea directly to WhatsApp or Email for a fast quote.",
                ar: "أرسل فكرتك مباشرة عبر واتساب أو البريد الإلكتروني للحصول على عرض سعر سريع.",
              })}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2.5 text-xs text-slate-600 dark:text-slate-300">
              <span className="inline-flex items-center gap-1.5">
                <MapPin size={15} className="text-[#2563EB]" />
                {t(COMPANY.location)}
              </span>

              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-slate-900/10 px-3 font-mono text-xs hover:border-[#2563EB] dark:border-white/10"
              >
                {copied ? <Check size={14} className="text-[#2563EB]" /> : <Copy size={14} />}
                <span>{COMPANY.email}</span>
              </button>
            </div>

            <form onSubmit={handleEmailSubmit} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="company-name"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t({ en: "Your Name / Business", ar: "الاسم أو اسم الشركة" })}
                </label>
                <input
                  id="company-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t({ en: "e.g., Sana'a Clinic / Ahmed", ar: "مثال: متجر النخبة / أحمد" })}
                  className="mt-1.5 min-h-[44px] w-full rounded-xl border border-slate-900/15 bg-slate-50 px-4 py-2 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none dark:border-white/15 dark:bg-[#07090F] dark:text-white"
                />
              </div>

              <div>
                <label
                  htmlFor="company-message"
                  className="block text-xs font-semibold text-slate-600 dark:text-slate-300"
                >
                  {t({ en: "Project Details", ar: "تفاصيل المشروع المطلوب" })}
                </label>
                <textarea
                  id="company-message"
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (waHint) setWaHint(false);
                  }}
                  placeholder={t({
                    en: "Tell us what you need (e.g. $150 Executive Portfolio, E-Commerce Store, Logo)...",
                    ar: "اكتب ما تحتاجه (مثلاً: بورتفوليو 150$، متجر إلكتروني، موقع شركة، شعار)...",
                  })}
                  className="mt-1.5 w-full rounded-xl border border-slate-900/15 bg-slate-50 px-4 py-3 text-sm text-slate-900 focus:border-[#2563EB] focus:outline-none dark:border-white/15 dark:bg-[#07090F] dark:text-white"
                />
                {waHint && (
                  <p className="mt-1.5 text-xs text-amber-500">
                    {t({
                      en: "Please write your project details above first.",
                      ar: "يرجى كتابة تفاصيل المشروع أولاً.",
                    })}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={handleWhatsApp}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-[#07090F] transition-transform hover:scale-[1.01]"
                >
                  <WhatsappLogo size={19} weight="fill" />
                  <span>{t({ en: "Send via WhatsApp", ar: "إرسال عبر واتساب" })}</span>
                </button>

                <button
                  type="submit"
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:border-white/15 dark:bg-white dark:text-[#07090F]"
                >
                  <PaperPlaneTilt size={16} />
                  <span>{t({ en: "Email", ar: "البريد" })}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Footer bottom bar */}
      <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-slate-900/10 pt-6 text-xs text-slate-500 sm:flex-row dark:border-white/10 dark:text-slate-400">
        <p>
          © {new Date().getFullYear()} {COMPANY.name} — {t(COMPANY.motto)}
        </p>
        <div className="flex items-center gap-4">
          <a
            href={COMPANY.founderPortfolio}
            target="_blank"
            rel="noreferrer"
            className="hover:text-[#2563EB]"
          >
            {t({ en: "Founder Portfolio", ar: "بورتفوليو المؤسس" })}
          </a>
          <a href={`mailto:${COMPANY.email}`} className="inline-flex items-center gap-1 hover:text-[#2563EB]">
            <EnvelopeSimple size={14} />
            <span>{COMPANY.email}</span>
          </a>
        </div>
      </div>

      {/* Floating Mobile Quick WhatsApp Pill */}
      <a
        href={quickWaUrl}
        target="_blank"
        rel="noreferrer"
        aria-label={t({ en: "Chat on WhatsApp", ar: "تواصل عبر واتساب" })}
        className="fixed bottom-4 end-4 z-30 inline-flex h-13 w-13 items-center justify-center rounded-full bg-[#25D366] text-[#07090F] shadow-xl shadow-black/30 transition-transform active:scale-95 md:hidden"
      >
        <WhatsappLogo size={26} weight="fill" />
      </a>
    </footer>
  );
}