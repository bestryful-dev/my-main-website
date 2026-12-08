// src/sections/Pricing.jsx
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, Star, WhatsappLogo } from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { buildWhatsAppLink, PRICING_TABS } from "../data/companyData";

export default function Pricing() {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeTab, setActiveTab] = useState("portfolios");

  const currentTab =
    PRICING_TABS.find((tab) => tab.id === activeTab) || PRICING_TABS[0];

  return (
    <section
      id="pricing"
      className="scroll-mt-16 mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="text-center">
        <p className="text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
          <span dir="ltr" className="font-mono">03</span>
          {" · "}
          {t({ en: "TRANSPARENT PACKAGES", ar: "الباقات والأسعار التنافسية" })}
        </p>
        <h2 className="font-heading mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl dark:text-white">
          {t({
            en: "Clear packages tailored to your budget.",
            ar: "باقات واضحة تناسب كل مشروع وميزانية.",
          })}
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-sm text-slate-600 sm:text-base dark:text-slate-400">
          {t({
            en: "Choose a category below and order directly on WhatsApp with clear scope and milestone payments.",
            ar: "اختر الفئة المناسبة واضغط لطلب الباقة مباشرة عبر واتساب بخطوات واضحة وبدون رسوم مخفية.",
          })}
        </p>

        {/* Segmented Pill Tabs with Smooth Sliding Pill */}
        <div
          role="tablist"
          aria-label={t({ en: "Pricing categories", ar: "فئات الباقات" })}
          className="mt-8 inline-flex flex-wrap justify-center gap-1.5 rounded-2xl border border-slate-900/10 bg-[#E3E9F2] p-1.5 dark:border-white/10 dark:bg-white/[0.04]"
        >
          {PRICING_TABS.map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[44px] rounded-xl px-4 py-2 text-xs font-semibold transition-colors sm:px-5 sm:text-sm ${
                  active
                    ? "text-slate-950 dark:text-white"
                    : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricing-tab-pill"
                    transition={
                      reduceMotion
                        ? { duration: 0 }
                        : { type: "spring", stiffness: 450, damping: 34 }
                    }
                    className="absolute inset-0 rounded-xl bg-white shadow-xs dark:bg-[#1E202B]"
                  />
                )}
                <span className="relative z-10">{t(tab.label)}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Cards Grid */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentTab.id}
          initial={reduceMotion ? false : { opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-10 grid gap-6 lg:grid-cols-3"
        >
          {currentTab.plans.map((plan) => {
            const features = plan.features[lang] || plan.features.en;
            const waOrderUrl = buildWhatsAppLink(
              t({
                en: `Hello Bestryful Soft, I'd like to order the "${plan.name.en}" package (${plan.price}).`,
                ar: `مرحباً Bestryful Soft، أرغب في طلب باقة "${plan.name.ar}" (${plan.price}).`,
              })
            );

            return (
              <article
                key={plan.id}
                className={`studio-card relative flex flex-col justify-between rounded-3xl p-6 sm:p-7 ${
                  plan.popular ? "ring-1 ring-[#2563EB]/70" : ""
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 start-6 inline-flex items-center gap-1 rounded-full bg-[#2563EB] px-3 py-1 text-[11px] font-bold text-white shadow">
                    <Star size={12} weight="fill" />
                    {t({ en: "Most Popular", ar: "الأكثر طلباً" })}
                  </span>
                )}

                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-heading text-xl font-bold text-slate-900 dark:text-white">
                        {t(plan.name)}
                      </h3>
                      <p className="mt-1 text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]">
                        {t(plan.sampleRef)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-y border-slate-900/10 py-4 dark:border-white/10">
                    <span
                      dir="ltr"
                      className="font-mono text-3xl font-extrabold tabular-nums text-slate-900 sm:text-4xl dark:text-white"
                    >
                      {plan.price}
                    </span>
                    <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                      {t(plan.priceNote)}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm text-slate-600 dark:text-slate-300">
                    {features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5">
                        <Check
                          size={17}
                          weight="bold"
                          className="mt-0.5 shrink-0 text-[#2563EB]"
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waOrderUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`mt-8 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-xl px-5 text-sm font-bold transition-colors ${
                    plan.popular
                      ? "bg-[#2563EB] text-white hover:bg-[#1D4ED8]"
                      : "border border-slate-900/15 bg-slate-900 text-white hover:bg-slate-800 dark:border-white/15 dark:bg-white dark:text-[#07090F] dark:hover:bg-slate-200"
                  }`}
                >
                  <WhatsappLogo size={18} weight="fill" />
                  <span>
                    {t({ en: "Order on WhatsApp", ar: "اطلب الباقة عبر واتساب" })}
                  </span>
                </a>
              </article>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* Transparent Payment & Ownership Note */}
      <p className="mt-8 text-center text-xs leading-relaxed text-slate-500 sm:text-sm dark:text-slate-400">
        {t({
          en: "Milestone payments: deposit to start, balance after live preview approval. Domains & paid cloud hosting are billed transparently at cost if needed.",
          ar: "الدفع على دفعتين: دفعة أولى للبدء والباقي بعد المعاينة الحية والاعتماد. تكلفة النطاق (.com) والاستضافة المدفوعة تُحسب بسعرها الفعلي عند الحاجة.",
        })}
      </p>
    </section>
  );
}