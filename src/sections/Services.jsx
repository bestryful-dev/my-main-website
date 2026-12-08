// src/sections/Services.jsx
import { Globe, Sparkle, Storefront, UserCircle } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { SERVICES } from "../data/companyData";

const ICONS = {
  "ecommerce-ai": Storefront,
  portfolios: UserCircle,
  "company-systems": Globe,
  "launch-media": Sparkle,
};

export default function Services() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="scroll-mt-16 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="grid gap-10 lg:grid-cols-12">
        {/* Sticky Editorial Summary Column */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
              <span dir="ltr" className="font-mono">01</span>
              {" · "}
              {t({ en: "CAPABILITIES", ar: "القدرات والحلول" })}
            </p>
            <h2 className="font-heading mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl dark:text-white">
              {t({
                en: "Everything you need to launch and scale.",
                ar: "كل ما تحتاجه للإطلاق والنمو الرقمي تحت سقف واحد.",
              })}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-400">
              {t({
                en: "From lightweight single-page showcases to real-time MERN platforms and brand assets—built cleanly without bloated templates.",
                ar: "من الصفحات الشخصية فائقة الخفة إلى أنظمة MERN اللحظية والهوية البصرية—برمجة نظيفة بعيداً عن القوالب الثقيلة.",
              })}
            </p>
          </div>
        </div>

        {/* Hairline-Structured Services List */}
        <div className="studio-card divide-y divide-slate-900/8 overflow-hidden rounded-3xl lg:col-span-8 dark:divide-white/8">
          {SERVICES.map((service, idx) => {
            const Icon = ICONS[service.id] || Globe;
            return (
              <article
                key={service.id}
                className="flex flex-col gap-4 p-6 transition-colors hover:bg-slate-900/[0.015] sm:flex-row sm:items-start sm:gap-6 sm:p-7 dark:hover:bg-white/[0.02]"
              >
                <div className="flex items-center justify-between sm:flex-col sm:items-center sm:gap-2">
                  <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-900/10 bg-slate-50 text-[#2563EB] dark:border-white/10 dark:bg-white/[0.04] dark:text-[#60A5FA]">
                    <Icon size={22} weight="duotone" />
                  </div>
                  <span className="font-mono text-[11px] text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                <div className="flex-1">
                  <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                    {t(service.title)}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                    {t(service.description)}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-md border border-slate-900/10 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}