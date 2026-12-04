// src/sections/Samples.jsx
import { ArrowUpRight } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { SAMPLES } from "../data/companyData";

export default function Samples({ onSelectSample }) {
  const { t } = useLanguage();

  return (
    <section
      id="samples"
      className="border-y border-slate-900/10 bg-slate-900/[0.02] px-4 py-16 sm:px-6 sm:py-20 dark:border-white/10 dark:bg-white/[0.015]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
              {t({ en: "Live Proof", ar: "نماذج حية من أعمالنا" })}
            </p>
            <h2 className="font-heading mt-2 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
              {t({
                en: "Real samples across every tier.",
                ar: "نماذج حقيقية توضح مستوى كل باقة.",
              })}
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            {t({
              en: "Test any live sample directly on your phone to feel our loading speed and craftsmanship.",
              ar: "تصفح أي نموذج مباشرة على جوالك لتختبر سرعة الفتح وجودة التصميم بنفسك.",
            })}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {SAMPLES.map((sample) => (
            <article
              key={sample.id}
              className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-900/10 bg-white transition-all hover:-translate-y-0.5 hover:border-[#2563EB]/60 dark:border-white/10 dark:bg-[#0E131D]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectSample(sample)}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-900/10 bg-slate-900 dark:border-white/10"
                >
                  <img
                    src={sample.image}
                    alt={t(sample.title)}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="absolute start-3 top-3 rounded-full bg-slate-950/85 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-sm">
                    {t(sample.tierLabel)}
                  </span>
                </button>

                <div className="p-5 sm:p-6">
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    {t(sample.title)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {t(sample.summary)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {sample.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-900/10 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border-t border-slate-900/10 px-5 py-3.5 sm:px-6 dark:border-white/10">
                <button
                  type="button"
                  onClick={() => onSelectSample(sample)}
                  className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  {t({ en: "Preview Details", ar: "معاينة التفاصيل" })}
                </button>

                <a
                  href={sample.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-900/10 px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] dark:border-white/15 dark:text-white"
                >
                  <span>{t({ en: "Open Live", ar: "فتح الموقع" })}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}