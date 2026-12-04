// src/sections/Process.jsx
import { useLanguage } from "../context/LanguageContext";
import { PROCESS_STEPS } from "../data/companyData";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className="border-y border-slate-900/10 bg-slate-900/[0.02] px-4 py-16 sm:px-6 sm:py-20 dark:border-white/10 dark:bg-white/[0.015]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 max-w-2xl">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
            {t({ en: "How We Work", ar: "آلية العمل" })}
          </p>
          <h2 className="font-heading mt-2 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            {t({
              en: "From WhatsApp chat to live launch in 4 steps.",
              ar: "من محادثة واتساب إلى إطلاق موقعك في 4 خطوات.",
            })}
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <article
              key={step.num}
              className="rounded-2xl border border-slate-900/10 bg-white p-5 dark:border-white/10 dark:bg-[#0E131D]"
            >
              <span className="font-mono text-xs font-bold text-[#2563EB]">
                {step.num}
              </span>
              <h3 className="font-heading mt-3 text-lg font-bold text-slate-900 dark:text-white">
                {t(step.title)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {t(step.desc)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}