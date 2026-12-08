// src/sections/Process.jsx
import { useLanguage } from "../context/LanguageContext";
import { PROCESS_STEPS } from "../data/companyData";

export default function Process() {
  const { t } = useLanguage();

  return (
    <section
      id="process"
      className="scroll-mt-16 border-y border-slate-900/10 bg-[#E5EBF3]/65 px-4 py-16 sm:px-6 sm:py-24 dark:border-white/10 dark:bg-white/[0.018]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              <span dir="ltr" className="font-mono">04</span>
              {" · "}
              {t({ en: "WORKFLOW", ar: "آلية التنفيذ" })}
            </p>
            <h2 className="font-heading mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {t({
                en: "From WhatsApp chat to live launch in 4 steps.",
                ar: "من محادثة واتساب إلى إطلاق موقعك في 4 خطوات.",
              })}
            </h2>
          </div>
        </div>

        <div className="studio-card grid divide-y divide-slate-900/8 overflow-hidden rounded-3xl sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-white/8">
          {PROCESS_STEPS.map((step) => (
            <article key={step.num} className="p-6 sm:p-7">
              <div className="flex items-center justify-between">
                <span className="text-brand-gradient font-mono text-sm font-bold">
                  {step.num}
                </span>
                <span className="h-1.5 w-1.5 rounded-full bg-slate-300 dark:bg-white/20" />
              </div>
              <h3 className="font-heading mt-4 text-lg font-bold text-slate-950 dark:text-white">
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