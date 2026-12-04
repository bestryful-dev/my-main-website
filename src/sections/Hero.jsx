// src/sections/Hero.jsx
import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  CheckCircle,
  Globe,
  Lightning,
  Storefront,
  Translate,
  UserCircle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { buildWhatsAppLink, COMPANY } from "../data/companyData";

const HERO_TRACKS = [
  {
    id: "stores",
    icon: Storefront,
    tab: { en: "Stores & AI", ar: "المتاجر والذكاء" },
    title: { en: "AI E-Commerce & PWA Apps", ar: "متاجر إلكترونية ذكية وتطبيقات PWA" },
    price: "$350+",
    sample: { en: "Featured: BlackBerry Store", ar: "نموذج حي: متجر بلاك بيري" },
    href: "#samples",
    points: {
      en: ["Installable mobile PWA", "WhatsApp / COD checkout", "Cloudflare Analytics & AI"],
      ar: ["تثبيت كتطبيق جوال PWA", "طلب مباشر عبر واتساب", "تحليلات Cloudflare ومساعد AI"],
    },
  },
  {
    id: "portfolios",
    icon: UserCircle,
    tab: { en: "Portfolios", ar: "البورتفوليو" },
    title: { en: "Personal & Executive Spaces", ar: "المواقع الشخصية والتنفيذية" },
    price: "$50 – $500",
    sample: { en: "From Starter to Founder VIP", ar: "من الأساسي إلى التفاعلي الخاص" },
    href: "#pricing",
    points: {
      en: ["Bilingual AR / EN (RTL)", "Dark & Light theme toggle", "CV & credentials showcase"],
      ar: ["عربي وإنجليزي متقن", "مظهر ليلي ونهاري", "عرض السيرة الذاتية والأعمال"],
    },
  },
  {
    id: "systems",
    icon: Globe,
    tab: { en: "Web Systems", ar: "الأنظمة والتطبيقات" },
    title: { en: "Real-Time Apps & Company Sites", ar: "مواقع الشركات ومنصات الويب" },
    price: "$180 – $750+",
    sample: { en: "Featured: Naba Social (MERN)", ar: "نموذج حي: منصة نبا سوشيل" },
    href: "#samples",
    points: {
      en: ["MERN + Socket.IO real-time", "PHP / SQL / MongoDB", "Tuned for 3G/4G networks"],
      ar: ["تفاعل لحظي بـ Socket.IO", "قواعد بيانات SQL / MongoDB", "سرعة فائقة على شبكات اليمن"],
    },
  },
];

export default function Hero() {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeTrack, setActiveTrack] = useState("stores");

  const track = HERO_TRACKS.find((item) => item.id === activeTrack) || HERO_TRACKS[0];
  const points = track.points[lang] || track.points.en;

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
      {/* 0 KB Architectural Studio Grid + Subtle Top Brand Hairline */}
      <div aria-hidden="true" className="bg-studio-grid pointer-events-none absolute inset-0" />
      <div
        aria-hidden="true"
        className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-80"
      />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12"
      >
        {/* Start Column: Direct Value Proposition */}
        <div className="lg:col-span-7">
          <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-slate-700 shadow-xs dark:border-white/10 dark:bg-[#111115]/90 dark:text-slate-200">
            <span className="bg-brand-gradient h-2 w-2 rounded-full" />
            <span>
              {t({
                en: "Engineered in Sana'a · Built for instant speed worldwide",
                ar: "هندسة برمجية من صنعاء · مصممة للفتح الفوري على إنترنت اليمن والعالم",
              })}
            </span>
          </div>

          <h1 className="font-heading mt-6 text-4xl font-extrabold leading-[1.12] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.5rem] dark:text-white">
            {t({
              en: "Fast websites, smart online stores & ",
              ar: "مواقع فائقة السرعة، متاجر ذكية، ",
            })}
            <span className="text-brand-gradient">
              {t({
                en: "real-time software.",
                ar: "وأنظمة برمجية متكاملة.",
              })}
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-slate-300">
            {t({
              en: "Bestryful Soft turns your business into a fast, bilingual digital presence—from $50 starter portfolios to AI e-commerce stores, MERN apps, domains, logos, and promo videos.",
              ar: "في بيستريفول سوفت نحوّل مشروعك إلى حضور رقمي سريع وثنائي اللغة—من البورتفوليو الشخصي بـ 50$ وحتى المتاجر المدعومة بالذكاء الاصطناعي وتطبيقات الويب اللحظية.",
            })}
          </p>

          {/* CTAs */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#samples"
              className="bg-brand-gradient inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-lg shadow-blue-600/20 transition-opacity hover:opacity-95"
            >
              <span>{t({ en: "Explore 5 Live Works", ar: "استعرض 5 أعمال حية" })}</span>
              <ArrowDown size={17} />
            </a>

            <a
              href={waConsultUrl}
              target="_blank"
              rel="noreferrer"
              className="studio-card inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-slate-900 dark:text-white"
            >
              <WhatsappLogo size={19} weight="fill" className="text-[#25D366]" />
              <span>{t({ en: "Free WhatsApp Consult", ar: "استشارة مجانية عبر واتساب" })}</span>
            </a>
          </div>

          {/* Authentic Engineering Strip */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-xs font-medium text-slate-600 sm:text-sm dark:text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle size={16} weight="fill" className="text-[#0EA5E9]" />
              {t({ en: "100% Client Ownership", ar: "ملكية كاملة للموقع والنطاق" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Translate size={16} className="text-[#2563EB]" />
              {t({ en: "Native AR / EN (RTL)", ar: "دعم العربية والإنجليزية" })}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Lightning size={16} weight="fill" className="text-[#7C3AED]" />
              {t({ en: "Built by Mansoor Al-emad", ar: "بإشراف م. منصور العماد" })}
            </span>
          </div>
        </div>

        {/* End Column: Interactive Segmented Showcase Widget (Inspired by Wanderly & DineReserve) */}
        <aside className="studio-card overflow-hidden rounded-3xl lg:col-span-5">
          {/* Card Header with Brand Identity */}
          <div className="flex items-center justify-between border-b border-slate-900/8 px-5 py-4 dark:border-white/8">
            <div className="flex items-center gap-3">
              <img
                src="/bestryful-logo.png"
                alt={COMPANY.name}
                className="h-9 w-9 rounded-xl object-cover ring-1 ring-black/10 dark:ring-white/15"
              />
              <div>
                <p className="font-heading text-sm font-bold text-slate-900 dark:text-white">
                  {COMPANY.name}
                </p>
                <p className="text-[11px] text-slate-500 dark:text-slate-400">
                  {t(COMPANY.tagline)}
                </p>
              </div>
            </div>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
              {t({ en: "Open", ar: "متاح" })}
            </span>
          </div>

          {/* Pill Category Selector */}
          <div className="p-5">
            <div
              role="tablist"
              aria-label={t({ en: "Service tracks", ar: "مسارات الخدمات" })}
              className="grid grid-cols-3 gap-1.5 rounded-2xl bg-slate-900/[0.04] p-1.5 dark:bg-white/[0.04]"
            >
              {HERO_TRACKS.map((item) => {
                const Icon = item.icon;
                const active = item.id === activeTrack;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTrack(item.id)}
                    className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-[11px] font-semibold transition-all ${
                      active
                        ? "bg-white text-slate-950 shadow-xs dark:bg-[#1C1C22] dark:text-white"
                        : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    <Icon size={16} weight={active ? "fill" : "regular"} className={active ? "text-[#2563EB]" : ""} />
                    <span className="truncate">{t(item.tab)}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Track Details */}
            <div className="mt-5">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-heading text-lg font-bold text-slate-900 dark:text-white">
                  {t(track.title)}
                </h2>
                <span
                  dir="ltr"
                  className="font-mono text-base font-extrabold tabular-nums text-[#2563EB] dark:text-[#60A5FA]"
                >
                  {track.price}
                </span>
              </div>

              <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
                {t(track.sample)}
              </p>

              <ul className="mt-4 space-y-2.5 border-t border-slate-900/8 pt-4 text-sm text-slate-700 dark:border-white/8 dark:text-slate-300">
                {points.map((pt) => (
                  <li key={pt} className="flex items-center gap-2.5">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center gap-2.5">
                <a
                  href={track.href}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-xl bg-slate-950 px-4 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                >
                  <span>{t({ en: "See Live Proof", ar: "شاهد النموذج الحي" })}</span>
                  <ArrowUpRight size={15} />
                </a>
                <a
                  href="#pricing"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-900/12 px-4 text-xs font-semibold text-slate-700 hover:border-[#2563EB] dark:border-white/12 dark:text-slate-200"
                >
                  {t({ en: "All Prices", ar: "الأسعار" })}
                </a>
              </div>
            </div>
          </div>

          {/* Mini Bottom Add-on Footer */}
          <div className="border-t border-slate-900/8 bg-slate-900/[0.02] px-5 py-3 text-xs text-slate-600 dark:border-white/8 dark:bg-white/[0.02] dark:text-slate-400">
            {t({
              en: "Add-ons: .com Domains, Brand Logos & Promo Video Ads from $15.",
              ar: "خدمات مساندة: النطاقات، تصميم الشعارات، والفيديو الإعلاني تبدأ من 15$.",
            })}
          </div>
        </aside>
      </motion.div>
    </section>
  );
}