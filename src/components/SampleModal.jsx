// src/components/SampleModal.jsx
import { useEffect } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowUpRight, FileText, WhatsappLogo, X } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { buildWhatsAppLink } from "../data/companyData";

export default function SampleModal({ sample, onClose }) {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!sample) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [sample, onClose]);

  const orderUrl = sample
    ? buildWhatsAppLink(
        t({
          en: `Hello Bestryful Soft, I'd like to order a project similar to "${sample.title.en}" (${sample.packageTitle.en}).`,
          ar: `مرحباً Bestryful Soft، أرغب في طلب موقع بمستوى "${sample.title.ar}" (${sample.packageTitle.ar}).`,
        })
      )
    : "#";

  return (
    <AnimatePresence>
      {sample && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="sample-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-6"
        >
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90svh] w-full max-w-2xl overflow-y-auto overscroll-contain rounded-t-3xl border border-slate-900/10 bg-[#F8F9FB] p-5 text-slate-900 shadow-2xl sm:rounded-3xl sm:p-7 dark:border-white/10 dark:bg-[#111115] dark:text-white"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-900/10 pb-4 dark:border-white/10">
              <div>
                <p className="font-mono text-xs font-semibold text-[#2563EB]">
                  {t(sample.tierLabel)}
                </p>
                <h3
                  id="sample-modal-title"
                  className="font-heading mt-1 text-2xl font-bold"
                >
                  {t(sample.title)}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label={t({ en: "Close", ar: "إغلاق" })}
                className="inline-flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full border border-slate-900/10 bg-white text-slate-900 hover:border-[#2563EB] dark:border-white/10 dark:bg-white/5 dark:text-white"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-slate-900/10 bg-slate-900 dark:border-white/10">
              <img
                src={sample.image}
                alt={t(sample.title)}
                className="aspect-[16/9] w-full object-cover object-top"
              />
            </div>

            <p className="mt-5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
              {t(sample.summary)}
            </p>

            <div className="mt-4 flex flex-wrap gap-2">
              {sample.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-full border border-slate-900/10 bg-white px-3 py-1 font-mono text-xs text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-slate-200"
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap gap-3 border-t border-slate-900/10 pt-5 dark:border-white/10">
              <a
                href={orderUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-5 text-sm font-bold text-[#07090F] transition-transform hover:scale-[1.01]"
              >
                <WhatsappLogo size={18} weight="fill" />
                <span>{t({ en: "Order Similar Package", ar: "اطلب باقة مشابهة" })}</span>
              </a>

              {sample.cvUrl && (
                <a
                  href={sample.cvUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-900/15 bg-white px-4 text-sm font-semibold text-slate-900 hover:border-[#2563EB] dark:border-white/15 dark:bg-white/5 dark:text-white"
                >
                  <FileText size={16} />
                  <span>{t({ en: "Founder CV", ar: "السيرة الذاتية" })}</span>
                </a>
              )}

              <a
                href={sample.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-xl border border-slate-900/15 bg-white px-5 text-sm font-semibold text-slate-900 hover:border-[#2563EB] dark:border-white/15 dark:bg-white/5 dark:text-white"
              >
                <span>{t({ en: "Open Live Demo", ar: "فتح الموقع المباشر" })}</span>
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}