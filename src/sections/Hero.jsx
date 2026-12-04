// src/sections/Hero.jsx
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  CheckCircle,
  Lightning,
  Translate,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { buildWhatsAppLink, COMPANY } from "../data/companyData";

export default function Hero() {
  const { t } = useLanguage();
  const reduceMotion = useReducedMotion();

  const waConsultUrl = buildWhatsAppLink(
    t({
      en: "Hello Bestryful Soft, I want a free consultation for my website/store.",
      ar: "مرحباً Bestryful Soft، أرغب في استشارة مجانية لموقع أو متجر إلكتروني.",
    })
  );

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-900/10 px-4 pb-16 pt-12 sm:px-6 sm:pb-24 sm:pt-20 dark:border-white/10"
    >
      {/* Lightweight CSS ambient glow (0ms lag on mobile) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-1/2 h-[380px] w-[620px] -translate-x-1/2 rounded-full bg-[#2563EB]/12 blur-[120px] dark:bg-[#2563EB]/18"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: "easeOut" }}
        className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12"
      >
        {/* Left: Clear Value Proposition */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2563EB]/25 bg-[#2563EB]/10 px-3.5 py-1.5 text-xs font-semibold text-[#2563EB] dark:text-[#60A5FA]">
            <Lightning size={15} weight="fill" />
            <span>
              {t({
                en: "Engineered for Yemen's networks & global speed",
                ar: "مواقع مصممة للفتح الفوري على إنترنت اليمن والعالم",
              })}
            </span>
          </div>

          <h1 className="font-heading mt-5 text-4xl font-extrabold leading-tight text-slate-900 sm:text-5xl lg:text-6xl dark:text-white">
            {t({
              en: "Fast websites, smart online stores & custom software.",
              ar: "نبني مواقع سريعة، متاجر ذكية، وأنظمة برمجية تنمّي أعمالك.",
            })}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {t({
              en: "Bestryful Soft turns your business into a fast, bilingual digital presence—from $50 starter portfolios to AI-powered e-commerce stores, domains, logos, and promo videos.",
              ar: "في بيستريفول سوفت نحوّل فكرتك إلى حضور رقمي احترافي وسريع التصفح—بدءاً من البورتفوليو الشخصي بـ 50$ وحتى المتاجر الإلكترونية المدعومة بالذكاء الاصطناعي والهوية الكاملة.",
            })}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#pricing"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-[#2563EB]/25 transition-colors hover:bg-[#1D4ED8]"
            >
              <span>{t({ en: "View Packages & Prices", ar: "تصفح الباقات والأسعار" })}</span>
              <ArrowDown size={17} />
            </a>

            <a
              href={waConsultUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-900/15 bg-white px-5 py-3 text-sm font-semibold text-slate-900 transition-colors hover:border-[#25D366] dark:border-white/15 dark:bg-[#0E131D] dark:text-white"
            >
              <WhatsappLogo size={19} weight="fill" className="text-[#25D366]" />
              <span>{t({ en: "Free WhatsApp Consult", ar: "استشارة مجانية عبر واتساب" })}</span>
            </a>
          </div>

          {/* Honest Proof Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle size={16} weight="fill" className="text-[#2563EB]" />
              {t({ en: "100% Client Ownership", ar: "ملكية كاملة للموقع والنطاق" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Translate size={16} className="text-[#2563EB]" />
              {t({ en: "Bilingual AR / EN", ar: "دعم العربية والإنجليزية" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lightning size={16} weight="fill" className="text-[#2563EB]" />
              {t({ en: "Live Preview Before Launch", ar: "معاينة حية قبل الاستلام" })}
            </span>
          </div>
        </div>

        {/* Right: Clear Quick-Start Price Anchor Card */}
        <aside className="rounded-3xl border border-slate-900/10 bg-white p-6 shadow-xl shadow-slate-900/5 lg:col-span-5 dark:border-white/10 dark:bg-[#0E131D] dark:shadow-black/40">
          <div className="flex items-center justify-between border-b border-slate-900/10 pb-4 dark:border-white/10">
            <div>
              <p className="font-mono text-xs uppercase tracking-wider text-[#2563EB]">
                {COMPANY.name}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-slate-900 dark:text-white">
                {t(COMPANY.tagline)}
              </p>
            </div>
            <img
              src="/bestryful-logo.png"
              alt=""
              className="h-10 w-10 rounded-xl object-cover"
            />
          </div>

          <div className="mt-4 divide-y divide-slate-900/10 text-sm dark:divide-white/10">
            <a
              href="#pricing"
              className="flex min-h-[56px] items-center justify-between gap-3 py-3 transition-colors hover:text-[#2563EB]"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {t({ en: "Personal & Executive Portfolios", ar: "البورتفوليو الشخصي والتنفيذي" })}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t({ en: "Starter · Bilingual · Interactive", ar: "أساسي · ثنائي اللغة · تفاعلي خاص" })}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#2563EB]" dir="ltr">
                $50 – $500
              </span>
            </a>

            <a
              href="#pricing"
              className="flex min-h-[56px] items-center justify-between gap-3 py-3 transition-colors hover:text-[#2563EB]"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {t({ en: "Company Profile Websites", ar: "المواقع التعريفية للشركات" })}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t({ en: "Clinics, firms & offices", ar: "للشركات والعيادات والمكاتب" })}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#2563EB]" dir="ltr">
                $180+
              </span>
            </a>

            <a
              href="#pricing"
              className="flex min-h-[56px] items-center justify-between gap-3 py-3 transition-colors hover:text-[#2563EB]"
            >
              <div>
                <p className="font-semibold text-slate-900 dark:text-white">
                  {t({ en: "E-Commerce & AI Stores", ar: "المتاجر الإلكترونية والذكية" })}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {t({ en: "PWA, Cloudflare & AI catalog", ar: "تطبيق جوال، تحليلات وذكاء اصطناعي" })}
                </p>
              </div>
              <span className="font-mono text-sm font-bold text-[#2563EB]" dir="ltr">
                $350+
              </span>
            </a>
          </div>

          <p className="mt-4 rounded-xl bg-slate-900/[0.04] px-3.5 py-2.5 text-xs text-slate-600 dark:bg-white/[0.04] dark:text-slate-300">
            {t({
              en: "Need a logo, domain, or promo video? Add-ons start from $15.",
              ar: "تحتاج شعاراً، نطاقاً، أو فيديو إعلاني؟ الإضافات تبدأ من 15$.",
            })}
          </p>
        </aside>
      </motion.div>
    </section>
  );
}