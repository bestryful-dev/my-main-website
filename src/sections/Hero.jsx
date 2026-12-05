// src/sections/Hero.jsx
import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  CheckCircle,
  Eye,
  Globe,
  Headset,
  Lightning,
  ShieldCheck,
  Storefront,
  Translate,
  UserCircle,
  WhatsappLogo,
} from "@phosphor-icons/react";
import { useLanguage } from "../context/LanguageContext";
import { buildWhatsAppLink, COMPANY, SAMPLES } from "../data/companyData";

const HERO_TRACKS = [
  {
    id: "stores",
    sampleId: "sample-ecommerce",
    icon: Storefront,
    tab: { en: "Stores & AI", ar: "المتاجر والذكاء" },
    title: { en: "AI E-Commerce & PWA Apps", ar: "متاجر إلكترونية ذكية وتطبيقات PWA" },
    price: "$350+",
    sample: { en: "BlackBerry Store", ar: "متجر بلاك بيري" },
    points: {
      en: ["Installable mobile PWA", "WhatsApp / COD checkout", "Cloudflare Analytics & AI"],
      ar: ["تثبيت كتطبيق جوال PWA", "طلب مباشر عبر واتساب", "تحليلات Cloudflare ومساعد AI"],
    },
  },
  {
    id: "portfolios",
    sampleId: "sample-signature",
    icon: UserCircle,
    tab: { en: "Portfolios", ar: "البورتفوليو" },
    title: { en: "Founder & Executive Spaces", ar: "المواقع الشخصية والتنفيذية" },
    price: "$50 – $500",
    sample: { en: "Mansoor Al-emad (Founder)", ar: "منصور العماد (بورتفوليو المؤسس)" },
    points: {
      en: ["Bilingual AR / EN (RTL)", "Light & Dark theme toggle", "CV & interactive case studies"],
      ar: ["عربي وإنجليزي متقن", "مظهر نهاري وليلي", "عرض السيرة الذاتية والأعمال"],
    },
  },
  {
    id: "systems",
    sampleId: "sample-social",
    icon: Globe,
    tab: { en: "Systems & Apps", ar: "الأنظمة والتطبيقات" },
    title: { en: "Real-Time Apps & Platforms", ar: "الأنظمة وتطبيقات الويب اللحظية" },
    price: "$180 – $750+",
    sample: { en: "Naba Social (MERN)", ar: "منصة نبا سوشيل" },
    points: {
      en: ["MERN + Socket.IO real-time", "PHP / SQL / MongoDB", "Tuned for 3G/4G networks"],
      ar: ["تفاعل لحظي بـ Socket.IO", "قواعد بيانات SQL / MongoDB", "سرعة فائقة على شبكات اليمن"],
    },
  },
];

const MOBILE_TRUST_PILLS = [
  { icon: Lightning, label: { en: "Instant Speed", ar: "فتح فوري" } },
  { icon: ShieldCheck, label: { en: "100% Owned", ar: "ملكية 100%" } },
  { icon: Translate, label: { en: "AR / EN RTL", ar: "عربي / EN" } },
  { icon: Headset, label: { en: "Direct Support", ar: "دعم مباشر" } },
];

const HERO_BG_PATHS = [
  "/images/hero-bg.webp",
  "/images/hero-bg.avif",
  "/images/hero-bg.png",
  "/images/hero-bg.jpg",
  "/images/hero-bg.jpeg",
  "/images/hero-bg.jfif",
  "/images/hero-bg.svg",
  "/hero-bg.webp",
  "/hero-bg.avif",
  "/hero-bg.png",
  "/hero-bg.jpg",
];

export default function Hero({ onSelectSample }) {
  const { lang, t } = useLanguage();
  const reduceMotion = useReducedMotion();
  const [activeTrack, setActiveTrack] = useState("stores");
  const [bgIndex, setBgIndex] = useState(0);

  const bgSrc = bgIndex < HERO_BG_PATHS.length ? HERO_BG_PATHS[bgIndex] : null;
  const handleBgError = (failedSrc) => {
    setBgIndex((prev) => (HERO_BG_PATHS[prev] === failedSrc ? prev + 1 : prev));
  };

  const track = HERO_TRACKS.find((item) => item.id === activeTrack) || HERO_TRACKS[0];
  const matchedSample =
    SAMPLES.find((sample) => sample.id === track.sampleId) || SAMPLES[0];
  const points = track.points[lang] || track.points.en;

  const waConsultUrl = buildWhatsAppLink(
    t({
      en: "Hello Bestryful Soft, I want a free consultation for my website/store.",
      ar: "مرحباً Bestryful Soft، أرغب في استشارة مجانية لموقع أو متجر إلكتروني.",
    })
  );

  const openMatchedPreview = () => {
    if (onSelectSample && matchedSample) {
      onSelectSample(matchedSample);
    }
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-900/10 dark:border-white/10"
    >
      {/* =====================================================================
          MOBILE VIEW (< md): Wanderly-Inspired App Header + Logo Background
      ===================================================================== */}
      <div className="pb-10 md:hidden">
        {/* Top Cobalt Header with hero-bg.webp + Subtle Bestryful Logo Watermark */}
        <div className="relative overflow-hidden bg-[#0B2D8A] px-4 pb-20 pt-8 text-white">
          {bgSrc && (
            <img
              src={bgSrc}
              alt=""
              aria-hidden="true"
              onError={() => handleBgError(bgSrc)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-100"
            />
          )}
          {/* Subtle Bestryful Logo Aura */}
          <img
            src="/bestryful-logo.png"
            alt=""
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 h-full w-full scale-110 object-cover object-center ${
              !bgSrc ? "opacity-45" : "opacity-15 mix-blend-screen"
            }`}
          />
          {/* Lighter Cobalt Scrim: Lets your blue-white wave show through clearly */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#09246E]/55 via-[#1242BD]/42 to-[#1D5CE8]/78 dark:from-[#06102E]/72 dark:via-[#0A2266]/60 dark:to-[#09090B]/92"
          />

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="relative mx-auto max-w-md"
          >
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium text-white/95 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
              {t({
                en: "Sana'a · Fast Worldwide Launch",
                ar: "صنعاء · إطلاق فوري وسريع للويب",
              })}
            </span>

            <h1 className="font-heading mt-4 text-[1.95rem] font-extrabold leading-[1.22] tracking-tight text-white">
              {t({
                en: "Build Fast Sites & ",
                ar: "نبني مواقع سريعة ",
              })}
              <span className="text-[#5EEAD4]">
                {t({
                  en: "Smart Stores.",
                  ar: "ومتاجر ذكية.",
                })}
              </span>
            </h1>

            <p className="mt-2.5 text-sm font-normal leading-relaxed text-blue-100">
              {t({
                en: "AI e-commerce stores, MERN real-time apps & executive portfolios engineered for instant mobile loading.",
                ar: "متاجر إلكترونية ذكية، تطبيقات ويب لحظية، وبورتفوليو احترافي مصمم للفتح الفوري على جوالك.",
              })}
            </p>
          </motion.div>
        </div>

        {/* Overlapping Floating White Selector Card (Exact Wanderly Signature Overlap) */}
        <div className="relative z-10 mx-auto -mt-12 max-w-md px-4">
          <div className="rounded-3xl border border-slate-900/8 bg-white p-4 shadow-xl shadow-blue-950/10 dark:border-white/10 dark:bg-[#111115] dark:shadow-black/50">
            {/* Segmented Underline Tabs */}
            <div
              role="tablist"
              aria-label={t({ en: "Service tracks", ar: "مسارات الخدمات" })}
              className="grid grid-cols-3 border-b border-slate-900/8 dark:border-white/8"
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
                    className={`relative flex min-h-[54px] flex-col items-center justify-center gap-1 px-1 pb-2.5 pt-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "text-[#2563EB] dark:text-[#60A5FA]"
                        : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white"
                    }`}
                  >
                    <Icon size={20} weight={active ? "fill" : "regular"} />
                    <span className="truncate">{t(item.tab)}</span>
                    {active && (
                      <motion.span
                        layoutId="hero-mobile-tab-line"
                        transition={
                          reduceMotion
                            ? { duration: 0 }
                            : { type: "spring", stiffness: 450, damping: 34 }
                        }
                        className="absolute inset-x-3 bottom-0 h-[2.5px] rounded-full bg-[#2563EB] dark:bg-[#60A5FA]"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeTrack}
                initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
              >
                {/* Crisp Input-Style Info Row (Project + Price) */}
                <div className="mt-4 grid grid-cols-12 gap-2.5">
                  <div className="col-span-8 flex items-center gap-2.5 rounded-2xl border border-slate-900/8 bg-[#F1F5FA] p-2.5 dark:border-white/8 dark:bg-white/[0.03]">
                    <img
                      src={matchedSample.image}
                      alt={t(matchedSample.title)}
                      className="h-11 w-14 shrink-0 rounded-xl object-cover object-top ring-1 ring-black/10"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t({ en: "Live Sample", ar: "نموذج حي" })}
                      </p>
                      <p className="truncate text-xs font-bold text-slate-900 dark:text-white">
                        {t(track.sample)}
                      </p>
                    </div>
                  </div>

                  <div className="col-span-4 flex flex-col justify-center rounded-2xl border border-slate-900/8 bg-[#F1F5FA] px-3 py-2 text-center dark:border-white/8 dark:bg-white/[0.03]">
                    <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                      {t({ en: "From", ar: "يبدأ من" })}
                    </p>
                    <p
                      dir="ltr"
                      className="font-mono text-sm font-extrabold tabular-nums text-[#2563EB] dark:text-[#60A5FA]"
                    >
                      {track.price}
                    </p>
                  </div>
                </div>

                {/* Key Capabilities */}
                <ul className="mt-3.5 space-y-1.5 px-1 text-xs font-medium text-slate-700 dark:text-slate-300">
                  {points.map((pt) => (
                    <li key={pt} className="flex items-center gap-2">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </AnimatePresence>

            {/* Direct No-Scroll Live Preview CTA + Pricing Link */}
            <div className="mt-4 flex items-center gap-2">
              <button
                type="button"
                onClick={openMatchedPreview}
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-2xl bg-[#2563EB] px-4 text-sm font-bold text-white shadow-md shadow-blue-600/25 transition-colors hover:bg-[#1D4ED8]"
              >
                <Eye size={18} weight="bold" />
                <span>{t({ en: "Live Preview", ar: "شاهد النموذج الحي" })}</span>
              </button>

              <a
                href="#pricing"
                className="inline-flex min-h-[46px] items-center justify-center rounded-2xl border border-slate-900/12 px-4 text-xs font-semibold text-slate-800 dark:border-white/12 dark:text-slate-200"
              >
                {t({ en: "Prices", ar: "الأسعار" })}
              </a>
            </div>

            <p className="mt-3 text-center text-xs font-medium text-slate-500 dark:text-slate-400">
              {t({
                en: "Logos, domains & promo videos from $15",
                ar: "النطاقات، الشعارات والفيديو الإعلاني تبدأ من 15$",
              })}
            </p>
          </div>

          {/* 4 Circular Blue Icon Trust Pills (Exact Wanderly Strip) */}
          <div className="mt-6 grid grid-cols-4 gap-2 text-center">
            {MOBILE_TRUST_PILLS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.label.en} className="flex flex-col items-center gap-1.5">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB] dark:bg-[#2563EB]/20 dark:text-[#60A5FA]">
                    <Icon size={22} weight="duotone" />
                  </span>
                  <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                    {t(item.label)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* =====================================================================
          DESKTOP VIEW (>= md): Bright Wave Hero Backdrop + Crisp Dark Ink Typography
      ===================================================================== */}
      <div className="relative hidden overflow-hidden bg-[#EEF2F7] px-6 pb-24 pt-20 md:block dark:bg-[#09090B]">
        {bgSrc && (
          <img
            src={bgSrc}
            alt=""
            aria-hidden="true"
            onError={() => handleBgError(bgSrc)}
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-center opacity-95 dark:opacity-30"
          />
        )}
        {/* Gentle bottom fade into #EEF2F7 canvas (keeps wave clearly visible) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/20 via-transparent to-[#EEF2F7] dark:from-[#09090B]/65 dark:via-[#09090B]/50 dark:to-[#09090B]"
        />
        <div
          aria-hidden="true"
          className="bg-brand-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] opacity-90"
        />

        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35, ease: "easeOut" }}
          className="relative mx-auto grid max-w-6xl items-center gap-10 lg:grid-cols-12"
        >
          {/* Start Column */}
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-900/10 bg-white/85 px-3.5 py-1.5 text-xs font-semibold text-slate-800 shadow-xs backdrop-blur-md dark:border-white/15 dark:bg-[#13141A]/85 dark:text-slate-200">
              <span className="bg-brand-gradient h-2 w-2 rounded-full" />
              <span>
                {t({
                  en: "Engineered in Sana'a · Built for instant speed worldwide",
                  ar: "هندسة برمجية من صنعاء · مصممة للفتح الفوري على إنترنت اليمن والعالم",
                })}
              </span>
            </div>

            <h1 className="font-heading mt-6 text-5xl font-extrabold leading-[1.15] tracking-tight text-slate-950 lg:text-[3.4rem] dark:text-white">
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

            <p className="mt-5 max-w-xl text-lg leading-relaxed text-slate-700 dark:text-slate-300">
              {t({
                en: "Bestryful Soft turns your business into a fast, bilingual digital presence—from $50 starter portfolios to AI e-commerce stores, MERN apps, domains, logos, and promo videos.",
                ar: "في بيستريفول سوفت نحوّل مشروعك إلى حضور رقمي سريع وثنائي اللغة—من البورتفوليو الشخصي بـ 50$ وحتى المتاجر المدعومة بالذكاء الاصطناعي وتطبيقات الويب اللحظية.",
              })}
            </p>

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
                className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl border border-slate-900/12 bg-white/90 px-5 py-3 text-sm font-semibold text-slate-900 shadow-xs backdrop-blur-md transition-colors hover:border-[#25D366] dark:border-white/15 dark:bg-[#13141A]/90 dark:text-white"
              >
                <WhatsappLogo size={19} weight="fill" className="text-[#25D366]" />
                <span>{t({ en: "Free WhatsApp Consult", ar: "استشارة مجانية عبر واتساب" })}</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-sm font-medium text-slate-700 dark:text-slate-300">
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

          {/* End Column: Interactive Segmented Showcase Widget */}
          <aside className="studio-card overflow-hidden rounded-3xl lg:col-span-5">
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
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {t(COMPANY.tagline)}
                  </p>
                </div>
              </div>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
                {t({ en: "Available", ar: "متاح" })}
              </span>
            </div>

            <div className="p-5">
              <div
                role="tablist"
                aria-label={t({ en: "Service tracks", ar: "مسارات الخدمات" })}
                className="grid grid-cols-3 gap-1.5 rounded-2xl bg-[#E8EDF5] p-1.5 dark:bg-white/[0.04]"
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
                      className={`relative flex min-h-[48px] flex-col items-center justify-center gap-1 rounded-xl px-2 py-2 text-xs font-semibold transition-colors ${
                        active
                          ? "text-slate-950 dark:text-white"
                          : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="hero-desktop-tab-pill"
                          transition={
                            reduceMotion
                              ? { duration: 0 }
                              : { type: "spring", stiffness: 450, damping: 34 }
                          }
                          className="absolute inset-0 rounded-xl bg-white shadow-xs dark:bg-[#1E202B]"
                        />
                      )}
                      <Icon
                        size={17}
                        weight={active ? "fill" : "regular"}
                        className={`relative z-10 ${active ? "text-[#2563EB] dark:text-[#60A5FA]" : ""}`}
                      />
                      <span className="relative z-10 truncate">{t(item.tab)}</span>
                    </button>
                  );
                })}
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTrack}
                  initial={reduceMotion ? false : { opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -4 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                >
                  {/* Mini Preview Banner for Active Track */}
                  <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-900/8 bg-[#F1F5FA] p-2.5 dark:border-white/8 dark:bg-white/[0.03]">
                    <img
                      src={matchedSample.image}
                      alt={t(matchedSample.title)}
                      className="h-12 w-16 shrink-0 rounded-xl object-cover object-top ring-1 ring-black/10"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        {t({ en: "Featured Live Preview", ar: "النموذج الحي المرتبط" })}
                      </p>
                      <p className="truncate text-sm font-bold text-slate-900 dark:text-white">
                        {t(track.sample)}
                      </p>
                    </div>
                    <span
                      dir="ltr"
                      className="font-mono text-sm font-extrabold tabular-nums text-[#2563EB] dark:text-[#60A5FA]"
                    >
                      {track.price}
                    </span>
                  </div>

                  <div className="mt-4">
                    <h2 className="font-heading text-base font-bold text-slate-900 dark:text-white">
                      {t(track.title)}
                    </h2>

                    <ul className="mt-3 space-y-2 border-t border-slate-900/8 pt-3 text-sm font-medium text-slate-700 dark:border-white/8 dark:text-slate-300">
                      {points.map((pt) => (
                        <li key={pt} className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2563EB]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              <div className="mt-5 flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={openMatchedPreview}
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 text-xs font-bold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <Eye size={16} weight="bold" />
                  <span>{t({ en: "Live Preview", ar: "شاهد النموذج الحي" })}</span>
                </button>
                <a
                  href="#pricing"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-slate-900/12 px-4 text-xs font-semibold text-slate-800 hover:border-[#2563EB] dark:border-white/12 dark:text-slate-200"
                >
                  {t({ en: "Prices", ar: "الأسعار" })}
                </a>
              </div>
            </div>

            <div className="border-t border-slate-900/8 bg-slate-900/[0.02] px-5 py-3 text-xs font-medium text-slate-600 dark:border-white/8 dark:bg-white/[0.02] dark:text-slate-400">
              {t({
                en: "Add-ons: .com Domains, Brand Logos & Promo Video Ads from $15.",
                ar: "خدمات مساندة: النطاقات، تصميم الشعارات، والفيديو الإعلاني تبدأ من 15$.",
              })}
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}