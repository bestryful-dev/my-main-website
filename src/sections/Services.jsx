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
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mb-10 max-w-2xl">
        <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[#2563EB]">
          {t({ en: "What We Build", ar: "خدماتنا وحلولنا" })}
        </p>
        <h2 className="font-heading mt-2 text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
          {t({
            en: "Everything you need to launch and grow online.",
            ar: "كل ما تحتاجه لإطلاق حضورك الرقمي ونمو مبيعاتك.",
          })}
        </h2>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {SERVICES.map((service) => {
          const Icon = ICONS[service.id] || Globe;
          return (
            <article
              key={service.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-900/10 bg-white p-6 transition-colors hover:border-[#2563EB]/50 dark:border-white/10 dark:bg-[#0E131D]"
            >
              <div>
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#2563EB]/10 text-[#2563EB] dark:text-[#60A5FA]">
                  <Icon size={23} weight="duotone" />
                </div>

                <h3 className="font-heading mt-4 text-xl font-bold text-slate-900 dark:text-white">
                  {t(service.title)}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-slate-300">
                  {t(service.description)}
                </p>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-lg border border-slate-900/10 bg-slate-50 px-2.5 py-1 font-mono text-[11px] text-slate-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-slate-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}