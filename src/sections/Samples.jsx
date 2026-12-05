// src/sections/Samples.jsx
import { ArrowUpRight, CheckCircle, FileText, Sparkle } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { SAMPLES } from "../data/companyData";

export default function Samples({ onSelectSample }) {
  const { lang, t } = useLanguage();

  const flagship = SAMPLES.find((item) => item.featured) || SAMPLES[0];
  const others = SAMPLES.filter((item) => item.id !== flagship.id);
  const flagshipHighlights = flagship.highlights?.[lang] || flagship.highlights?.en || [];

  return (
    <section
      id="samples"
      className="border-y border-slate-900/10 bg-slate-900/[0.015] px-4 py-16 sm:px-6 sm:py-24 dark:border-white/10 dark:bg-white/[0.012]"
    >
      <div className="mx-auto max-w-6xl">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              <span dir="ltr" className="font-mono">02</span>
              {" · "}
              {t({ en: "SELECTED WORKS (05)", ar: "أعمالنا المختارة (05)" })}
            </p>
            <h2 className="font-heading mt-2 text-2xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {t({
                en: "Five live builds across stores, apps & portfolios.",
                ar: "5 مشاريع حية بين المتاجر والتطبيقات والبورتفوليو.",
              })}
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600 dark:text-slate-400">
            {t({
              en: "Open any live project on your phone to test real loading speed, RTL typography, and user experience.",
              ar: "افتح أي مشروع على جوالك لتجربة السرعة الحقيقية وجودة التصميم العربي والإنجليزي بنفسك.",
            })}
          </p>
        </div>

        {/* MOBILE VIEW (< md): Horizontal Swipeable Project Cards (Inspired by Wanderly) */}
        <div className="no-scrollbar -mx-4 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 md:hidden">
          {SAMPLES.map((sample) => (
            <article
              key={sample.id}
              className="studio-card w-[82vw] max-w-[310px] shrink-0 snap-start overflow-hidden rounded-3xl"
            >
              <button
                type="button"
                onClick={() => onSelectSample(sample)}
                className="relative block aspect-[4/3] w-full overflow-hidden bg-slate-950 text-start"
              >
                <img
                  src={sample.image}
                  alt={t(sample.title)}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/30"
                />
                <span
                  className={`absolute start-3 top-3 rounded-full px-3 py-1 text-xs font-semibold text-white backdrop-blur-md ${
                    sample.featured
                      ? "bg-[#2563EB]"
                      : sample.isFounder
                      ? "bg-slate-950/85 ring-1 ring-white/25"
                      : "bg-slate-950/75"
                  }`}
                >
                  {t(sample.tierLabel)}
                </span>

                <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                  <h3 className="font-heading text-base font-bold leading-snug">
                    {t(sample.title)}
                  </h3>
                </div>
              </button>

              <div className="flex items-center justify-between gap-2 p-3.5">
                <button
                  type="button"
                  onClick={() => onSelectSample(sample)}
                  className="inline-flex min-h-[44px] items-center text-xs font-bold text-[#2563EB] dark:text-[#60A5FA]"
                >
                  {t({ en: "Preview Details", ar: "التفاصيل" })}
                </button>
                <a
                  href={sample.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-900/12 px-3.5 text-xs font-semibold text-slate-800 dark:border-white/12 dark:text-white"
                >
                  <span>{t({ en: "Open Live", ar: "فتح الموقع" })}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* DESKTOP VIEW (>= md): #1 Top Full-Width Flagship Showcase */}
        <div className="hidden md:block">
        <article className="studio-card group mb-6 overflow-hidden rounded-3xl">
          <div className="grid lg:grid-cols-12">
            <button
              type="button"
              onClick={() => onSelectSample(flagship)}
              className="relative block aspect-[16/10] w-full overflow-hidden bg-slate-950 lg:col-span-7 lg:aspect-auto lg:min-h-[360px]"
            >
              <img
                src={flagship.image}
                alt={t(flagship.title)}
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/25"
              />
              <span className="bg-brand-gradient absolute start-4 top-4 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11px] font-bold text-white shadow-md">
                <Sparkle size={13} weight="fill" />
                {t(flagship.tierLabel)}
              </span>
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <h3 className="font-heading text-2xl font-bold text-slate-950 sm:text-3xl dark:text-white">
                  {t(flagship.title)}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {t(flagship.summary)}
                </p>

                {flagshipHighlights.length > 0 && (
                  <ul className="mt-5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
                    {flagshipHighlights.map((hl) => (
                      <li
                        key={hl}
                        className="flex items-center gap-2 text-xs font-medium text-slate-700 sm:text-sm dark:text-slate-200"
                      >
                        <CheckCircle size={16} weight="fill" className="shrink-0 text-[#0EA5E9]" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                )}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {flagship.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-900/10 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-900/8 pt-5 dark:border-white/8">
                <a
                  href={flagship.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-brand-gradient inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl px-4 text-xs font-bold text-white shadow-sm transition-opacity hover:opacity-95"
                >
                  <span>{t({ en: "Visit Live Store", ar: "تصفح المتجر الحي" })}</span>
                  <ArrowUpRight size={15} />
                </a>
                <button
                  type="button"
                  onClick={() => onSelectSample(flagship)}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-900/12 px-4 text-xs font-semibold text-slate-800 hover:border-[#2563EB] dark:border-white/12 dark:text-white"
                >
                  {t({ en: "Case Details", ar: "التفاصيل" })}
                </button>
              </div>
            </div>
          </div>
        </article>

        {/* #2 – #5 Balanced 2x2 Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {others.map((sample) => (
            <article
              key={sample.id}
              className="studio-card group flex flex-col justify-between overflow-hidden rounded-2xl"
            >
              <div>
                <button
                  type="button"
                  onClick={() => onSelectSample(sample)}
                  className="relative block aspect-[16/10] w-full overflow-hidden border-b border-slate-900/8 bg-slate-950 dark:border-white/8"
                >
                  <img
                    src={sample.image}
                    alt={t(sample.title)}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-black/55 to-transparent"
                  />
                  <span
                    className={`absolute start-3 top-3 rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-white backdrop-blur-md ${
                      sample.isFounder ? "bg-[#2563EB]/90" : "bg-slate-950/80"
                    }`}
                  >
                    {t(sample.tierLabel)}
                  </span>
                </button>

                <div className="p-5 sm:p-6">
                  <h3 className="font-heading text-xl font-bold text-slate-950 dark:text-white">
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-900/8 px-5 py-3.5 sm:px-6 dark:border-white/8">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectSample(sample)}
                    className="inline-flex min-h-[44px] items-center text-xs font-semibold text-[#2563EB] hover:underline dark:text-[#60A5FA]"
                  >
                    {t({ en: "Preview Details", ar: "معاينة التفاصيل" })}
                  </button>

                  {sample.cvUrl && (
                    <a
                      href={sample.cvUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex min-h-[44px] items-center gap-1 text-xs font-semibold text-slate-600 hover:text-slate-950 dark:text-slate-300 dark:hover:text-white"
                    >
                      <FileText size={14} />
                      <span>{t({ en: "Founder CV", ar: "سيرة المؤسس" })}</span>
                    </a>
                  )}
                </div>

                <a
                  href={sample.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1 rounded-xl border border-slate-900/12 px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:border-[#2563EB] dark:border-white/12 dark:text-white"
                >
                  <span>{t({ en: "Open Live", ar: "فتح الموقع" })}</span>
                  <ArrowUpRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </div>
        </div>
      </div>
    </section>
  );
}