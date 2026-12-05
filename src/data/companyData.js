// src/data/companyData.js
export const COMPANY = {
  name: "Bestryful Soft",
  arName: "بيستريفول سوفت",
  tagline: {
    en: "Best in Quality · Beautiful in Design",
    ar: "الأفضل جودةً · والأجمل تصميماً",
  },
  motto: {
    en: "Build • Innovate • Grow",
    ar: "بناء • ابتكار • نمو",
  },
  location: {
    en: "Amanat Al Asimah, Yemen",
    ar: "أمانة العاصمة، صنعاء — اليمن",
  },
  email: "bestryful.dev@gmail.com",
  whatsapp: "967715172880",
  whatsappDisplay: "+967 715 172 880",
  domain: "https://bestryful.com",
  founderPortfolio: "https://mansoor-bestryful.vercel.app",
};

export const FOUNDER = {
  name: {
    en: "Mansoor Al-emad",
    ar: "منصور العماد",
  },
  role: {
    en: "Founder & CEO · End-to-End Full-Stack Software Engineer",
    ar: "المؤسس والمدير التنفيذي · مهندس برمجيات متكامل (End-to-End)",
  },
  bio: {
    en: "Computer Science graduate (B.Tech) building complete digital products from first pixel to cloud production—combining UI/UX, Next.js, React, Node.js, PHP, SQL/MongoDB, Socket.IO real-time systems, and AI integrations engineered for instant speed.",
    ar: "خريج علوم الحاسوب ومهندس برمجيات متكامل أبني المنتجات الرقمية من الفكرة والتصميم وحتى النشر السحابي—بدمج واجهات React و Next.js مع خوادم Node.js و PHP وقواعد بيانات SQL و MongoDB وأنظمة Socket.IO اللحظية والذكاء الاصطناعي.",
  },
  avatar: "/images/myImage.png",
  portfolioUrl: "https://mansoor-bestryful.vercel.app",
  cvUrl: "/images/cv.html",
  stack: ["End-to-End Architecture", "Next.js / MERN", "PHP & SQL", "AI & Cloud"],
};

export function buildWhatsAppLink(messageText) {
  return `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(messageText)}`;
}

export const SERVICES = [
  {
    id: "ecommerce-ai",
    title: {
      en: "Custom E-Commerce & AI Stores",
      ar: "المتاجر الإلكترونية المخصصة والذكية",
    },
    description: {
      en: "High-speed stores with mobile PWA install, Cloudflare Analytics, WhatsApp/COD ordering, and smart AI product assistants.",
      ar: "متاجر سريعة تدعم التثبيت كتطبيق جوال (PWA)، تحليلات Cloudflare، الطلب المباشر عبر واتساب، ومساعد ذكاء اصطناعي للمنتجات.",
    },
    tags: ["Next.js", "React", "Node.js", "AI", "PWA"],
  },
  {
    id: "portfolios",
    title: {
      en: "Personal & Executive Portfolios",
      ar: "البورتفوليو الشخصي والتنفيذي",
    },
    description: {
      en: "From ultra-light $50 starter showcases to bilingual AR/EN executive sites and $500 interactive 3D founder studios.",
      ar: "من بورتفوليو أساسي سريع يبدأ من 50$ إلى مواقع تنفيذية ثنائية اللغة وبورتفوليو تفاعلي متقدم.",
    },
    tags: ["AR / EN", "Dark / Light", "CV PDF", "Fast Load"],
  },
  {
    id: "company-systems",
    title: {
      en: "Company Sites & Real-Time Apps",
      ar: "مواقع الشركات وتطبيقات الويب اللحظية",
    },
    description: {
      en: "Corporate profiles, MERN social & chat platforms with Socket.IO, and custom dashboards built for Yemen's mobile networks.",
      ar: "مواقع تعريفية للشركات، منصات تواصل لحظية عبر MERN و Socket.IO، ولوحات تحكم مهيأة لسرعات الإنترنت في اليمن.",
    },
    tags: ["MERN", "PHP", "SQL", "MongoDB", "Socket.IO"],
  },
  {
    id: "launch-media",
    title: {
      en: "Domains, Hosting, Logos & Video Ads",
      ar: "النطاقات والاستضافة والشعارات والفيديو",
    },
    description: {
      en: "Complete launch under one roof: domain registration, cloud deployment, brand logo design, and promotional video ads.",
      ar: "إطلاق متكامل من مكان واحد: حجز النطاقات، إعداد الاستضافة السحابية، تصميم الشعار، وإنتاج الفيديوهات الإعلانية.",
    },
    tags: ["Domains", "Cloudflare", "Logos", "Video Ads"],
  },
];

// 5 Showcase Projects — BlackBerry Flagship on top + 4 balanced cards below
export const SAMPLES = [
  {
    id: "sample-ecommerce",
    featured: true,
    tierLabel: {
      en: "Flagship AI E-Commerce & PWA · $350 – $750",
      ar: "المشروع الرائد · متجر ذكي وتطبيق جوال PWA",
    },
    title: {
      en: "BlackBerry Store — AI Electronics Store",
      ar: "متجر بلاك بيري — متجر إلكترونيات ذكي وتطبيق PWA",
    },
    image: "/images/phone store.png",
    liveUrl: "https://www.blackberry-store.abrdns.com/",
    summary: {
      en: "Full-stack Next.js, React & Node.js storefront built for Sana'a's market—featuring installable mobile PWA mode, zero-data-waste loading, Cloudflare Analytics, and Mr. Berry, a product-aware AI assistant.",
      ar: "متجر إلكتروني متكامل مبني بـ Next.js و React و Node.js ومصمم لسوق صنعاء؛ يدعم التثبيت كتطبيق جوال (PWA)، استهلاك بيانات خفيف، تحليلات Cloudflare، ومساعد الذكاء الاصطناعي «مستر بيري».",
    },
    highlights: {
      en: ["Installable Mobile PWA", "Mr. Berry AI Assistant", "Cloudflare Analytics", "AR / EN + Dark Mode"],
      ar: ["تثبيت كتطبيق جوال PWA", "مساعد ذكي للمنتجات", "تحليلات Cloudflare", "عربي/إنجليزي + وضع ليلي"],
    },
    stack: ["Next.js", "React", "Node.js", "Cloudflare", "AI"],
    packageTitle: { en: "E-Commerce & AI Store", ar: "باقة المتجر الإلكتروني الذكي" },
  },
  {
    id: "sample-social",
    tierLabel: {
      en: "Real-Time Social Web App · Custom Systems",
      ar: "تطبيق تواصل اجتماعي لحظي · أنظمة مخصصة",
    },
    title: {
      en: "Naba Social — Real-Time MERN Platform",
      ar: "نبا سوشيل (Naba Social) — منصة تواصل لحظية",
    },
    image: "/images/naba-social.png",
    liveUrl: "https://naba-social.onrender.com/",
    summary: {
      en: "Full-stack Arabic/English social networking web app powered by MERN & Socket.IO—with instant feeds, live notifications, bookmarks, profiles, and dark mode.",
      ar: "شبكة تواصل اجتماعي عربية/إنجليزية متكاملة بتقنيات MERN و Socket.IO؛ تدعم المنشورات اللحظية، الإشعارات الفورية، الحفظ، والوضع الليلي.",
    },
    stack: ["MongoDB", "Express", "React", "Node.js", "Socket.IO"],
    packageTitle: { en: "Custom Web System ($750+)", ar: "باقة الأنظمة والتطبيقات الخاصة" },
  },
  {
    id: "sample-signature",
    isFounder: true,
    tierLabel: {
      en: "Founder of Bestryful Soft · Signature Tier $500",
      ar: "بورتفوليو مؤسس Bestryful Soft · التفاعلي الخاص 500$",
    },
    title: {
      en: "Mansoor Al-emad — Founder's Portfolio",
      ar: "منصور العماد — بورتفوليو المؤسس والمهندس الرئيسي",
    },
    image: "/images/portfolio-7.png",
    liveUrl: "https://mansoor-bestryful.vercel.app",
    cvUrl: "/images/cv.html",
    summary: {
      en: "Personal engineering portfolio of Mansoor Al-emad, Founder & CEO of Bestryful Soft—featuring 3D interactive cards, smooth motion choreography, and live bilingual case studies.",
      ar: "الموقع الشخصي للمهندس منصور العماد، مؤسس ومدير بيستريفول سوفت؛ يضم بطاقات تفاعلية ثلاثية الأبعاد، تحول سلس بين اللغات والمظهر، وعرضاً متقدماً للأعمال.",
    },
    stack: ["Founder's Site", "React", "Motion", "3D Interactive", "AR / EN"],
    packageTitle: { en: "Signature Interactive Studio ($500)", ar: "البورتفوليو التفاعلي الخاص (500$)" },
  },
  {
    id: "sample-executive",
    tierLabel: { en: "Executive Bilingual Sample · $150", ar: "نموذج التنفيذي ثنائي اللغة · 150$" },
    title: { en: "Abdulrazaaq Nasser — Advisory & Media", ar: "عبدالرزاق ناصر — استشارات الأعمال" },
    image: "/images/portfolio-3.png",
    liveUrl: "https://abdulrazaaq-nasser.vercel.app",
    summary: {
      en: "Bilingual AR/EN consulting & media platform with RTL precision, authoritative branding, and direct consultation booking.",
      ar: "منصة استشارية وإعلامية ثنائية اللغة بتصميم فخم وحجز استشارات مباشرة.",
    },
    stack: ["React", "AR / EN (RTL)", "Consultation CTA"],
    packageTitle: { en: "Executive Bilingual Portfolio ($150)", ar: "البورتفوليو التنفيذي ثنائي اللغة (150$)" },
  },
  {
    id: "sample-starter",
    tierLabel: { en: "Starter Portfolio Sample · $50", ar: "نموذج الباقة الأساسية · 50$" },
    title: { en: "Kahlan Al-Gabr — Global Trade", ar: "كهلان الجبر — إدارة الأعمال الدولية" },
    image: "/images/portfolio-5.png",
    liveUrl: "https://kahlan-algabr.vercel.app",
    summary: {
      en: "Clean, ultra-lightweight personal showcase for international business and logistics with clear focus pillars.",
      ar: "واجهة شخصية أنيقة وخفيفة جداً لإدارة الأعمال الدولية وسلاسل الإمداد.",
    },
    stack: ["Responsive UI", "Fast Load", "Clean Layout"],
    packageTitle: { en: "Starter Portfolio ($50)", ar: "البورتفوليو الأساسي (50$)" },
  },
];

export const PRICING_TABS = [
  {
    id: "portfolios",
    label: { en: "Personal Portfolios", ar: "البورتفوليو الشخصي" },
    plans: [
      {
        id: "portfolio-starter",
        name: { en: "Starter Portfolio", ar: "البورتفوليو الأساسي" },
        price: "$50",
        priceNote: { en: "Starts at · 3–4 days", ar: "يبدأ من · تسليم 3–4 أيام" },
        sampleRef: { en: "Like Kahlan's layout", ar: "بمستوى موقع كهلان" },
        popular: false,
        features: {
          en: [
            "Clean 1-page responsive layout",
            "Bio, skills & direct WhatsApp/Email button",
            "Ultra-lightweight instant mobile load",
            "Free Vercel deployment setup (text/photo provided by client)",
            "1 revision round included",
          ],
          ar: [
            "تصميم من صفحة واحدة متجاوب مع الجوال",
            "النبذة، المهارات، وزر تواصل مباشر (واتساب / بريد)",
            "فتح فوري وخفيف جداً على شبكات اليمن",
            "نشر مجاني على Vercel (النصوص والصور من العميل)",
            "جولة تعديل واحدة مجاناً",
          ],
        },
      },
      {
        id: "portfolio-executive",
        name: { en: "Executive Bilingual", ar: "التنفيذي ثنائي اللغة" },
        price: "$150",
        priceNote: { en: "Starts at · 5–7 days", ar: "يبدأ من · تسليم 5–7 أيام" },
        sampleRef: { en: "Like Abdulrazaaq's site", ar: "بمستوى موقع عبدالرزاق" },
        popular: true,
        features: {
          en: [
            "Full Arabic + English (RTL / LTR)",
            "Dark Mode & Light Mode toggle",
            "Experience, credentials & CV download/view",
            "Direct WhatsApp & email consultation booking",
            "Search engine (SEO) basics & 2 revision rounds",
          ],
          ar: [
            "موقع ثنائي اللغة بالكامل (عربي + إنجليزي)",
            "دعم الوضع الليلي والنهاري بتصميم فاخر",
            "عرض الخبرات والشهادات وتحميل السيرة الذاتية",
            "حجز استشارات وتواصل مباشر عبر واتساب والبريد",
            "تهيئة أساسية لمحركات البحث + جولتي تعديل",
          ],
        },
      },
      {
        id: "portfolio-signature",
        name: { en: "Signature Interactive", ar: "التفاعلي الخاص (VIP)" },
        price: "$500",
        priceNote: { en: "Starts at · 10–14 days", ar: "يبدأ من · تسليم 10–14 يوماً" },
        sampleRef: { en: "Like Mansoor's studio", ar: "بمستوى موقع منصور التفاعلي" },
        popular: false,
        features: {
          en: [
            "Bespoke art direction & interactive animations",
            "3D / interactive cards, modals & custom motion",
            "Full AR/EN + Dark/Light theme transitions",
            "Case-study project showcase & custom domain setup",
            "Mobile performance tuning & priority support",
          ],
          ar: [
            "تصميم فريد مخصص بالكامل وهوية بصرية خاصة",
            "حركات تفاعلية متقدمة وبطاقات 3D ونوافذ مشاريع",
            "دعم كامل للعربية والإنجليزية + المظهر الليلي والنهاري",
            "عرض تفصيلي للمشاريع مع ربط النطاق الخاص",
            "ضبط فائق للسرعة على الجوال ودعم فني مباشر",
          ],
        },
      },
    ],
  },
  {
    id: "business",
    label: { en: "Companies & Stores", ar: "الشركات والمتاجر" },
    plans: [
      {
        id: "company-profile",
        name: { en: "Company Profile", ar: "موقع تعريفي للشركات" },
        price: "$180",
        priceNote: { en: "$180 – $280 · 7–10 days", ar: "180$ – 280$ · 7–10 أيام" },
        sampleRef: { en: "Clinics, Offices & Firms", ar: "للشركات والعيادات والمكاتب" },
        popular: false,
        features: {
          en: [
            "4–6 structured sections/pages (Services, Work, Contact)",
            "Bilingual Arabic & English + Light/Dark option",
            "WhatsApp lead routing & location integration",
            "Optimized for instant loading on 3G/4G networks",
            "100% client ownership of code & domain",
          ],
          ar: [
            "4 إلى 6 أقسام/صفحات احترافية (الخدمات، الأعمال، التواصل)",
            "ثنائي اللغة (عربي / إنجليزي) مع خيار المظهر الليلي",
            "ربط مباشر لاستقبال الطلبات عبر واتساب وخريطة الموقع",
            "برمجة خفيفة للفتح الفوري على شبكات 3G/4G",
            "ملكية كاملة للكود والنطاق باسم العميل",
          ],
        },
      },
      {
        id: "ecommerce-store",
        name: { en: "E-Commerce Store", ar: "المتجر الإلكتروني" },
        price: "$350",
        priceNote: { en: "Standard $350 · AI Smart $550+", ar: "أساسي 350$ · ذكي AI 550$+" },
        sampleRef: { en: "Like BlackBerry Store", ar: "بمستوى متجر بلاك بيري" },
        popular: true,
        features: {
          en: [
            "Product catalog, categories, search & filters",
            "Cart + WhatsApp / Cash-on-Delivery order flow",
            "Installable Mobile PWA + Cloudflare Analytics",
            "Admin panel to add/edit products easily",
            "AI Smart tier adds product-aware AI assistant",
          ],
          ar: [
            "عرض المنتجات والأقسام مع بحث وفلاتر سريعة",
            "سلة مشتريات وطلب مباشر عبر واتساب أو الدفع عند الاستلام",
            "تثبيت المتجر كتطبيق جوال (PWA) + تحليلات Cloudflare",
            "لوحة تحكم سهلة لإدارة المنتجات والطلبات",
            "النسخة الذكية تضيف مساعد ذكاء اصطناعي للمنتجات",
          ],
        },
      },
      {
        id: "custom-app",
        name: { en: "Custom Web Systems", ar: "الأنظمة والتطبيقات الخاصة" },
        price: "$750+",
        priceNote: { en: "Custom quote · Based on scope", ar: "تبدأ من 750$ · حسب المتطلبات" },
        sampleRef: { en: "Like Naba Social (MERN)", ar: "بمستوى منصة نبا سوشيل" },
        popular: false,
        features: {
          en: [
            "Full MERN / Next.js + Node.js + SQL or MongoDB",
            "Real-time chat, feeds & notifications via Socket.IO",
            "Multi-role accounts, permissions & custom APIs",
            "Scalable database architecture & security",
            "Dedicated staging link during development",
          ],
          ar: [
            "برمجة متكاملة بـ MERN / Next.js و SQL أو MongoDB",
            "دردشة وإشعارات وتفاعل لحظي عبر Socket.IO",
            "حسابات متعددة الصلاحيات وواجهات برمجة مخصصة",
            "قواعد بيانات قابلة للتوسع ومعايير أمان عالية",
            "رابط معاينة حي طوال فترة التطوير",
          ],
        },
      },
    ],
  },
  {
    id: "addons",
    label: { en: "Launch & Media", ar: "الهوية والإطلاق" },
    plans: [
      {
        id: "domain-hosting",
        name: { en: "Domains & Cloud Hosting", ar: "حجز النطاقات والاستضافة" },
        price: "$25+",
        priceNote: { en: "Setup + annual cost transparent", ar: "إعداد احترافي + تكلفة النطاق" },
        sampleRef: { en: ".com · Cloudflare · SSL", ar: ".com · Cloudflare · SSL" },
        popular: false,
        features: {
          en: [
            ".com / business domain registration in your name",
            "Cloudflare DNS, free SSL & DDoS protection",
            "Fast Vercel / cloud hosting deployment",
            "Business email forwarding setup",
          ],
          ar: [
            "حجز نطاق .com أو نطاق شركتك باسمك الكامل",
            "إعداد Cloudflare وحماية SSL مجانية",
            "نشر سحابي سريع ومستقر على Vercel أو سيرفرات سحابية",
            "ربط البريد الرسمي للشركة",
          ],
        },
      },
      {
        id: "brand-logo",
        name: { en: "Brand Logo Design", ar: "تصميم الشعار والهوية" },
        price: "$25 – $60",
        priceNote: { en: "2–4 days · High-res files", ar: "يومين – 4 أيام · ملفات عالية الدقة" },
        sampleRef: { en: "Modern Tech & Business Logos", ar: "شعارات عصرية للشركات والمتاجر" },
        popular: true,
        features: {
          en: [
            "2–3 distinct logo concepts to choose from",
            "Clean vector/PNG files for web, print & social",
            "Dark & Light background variations",
            "Color palette & matching typography guide",
          ],
          ar: [
            "تقديم 2 إلى 3 مقترحات تصميمية مميزة",
            "ملفات عالية الدقة للويب والطباعة ووسائل التواصل",
            "نسخة مهيأة للخلفيات الفاتحة والداكنة",
            "دليل مختصر للألوان والخطوط المتناسقة",
          ],
        },
      },
      {
        id: "video-ad",
        name: { en: "Promotional Video Ad", ar: "إنتاج فيديو إعلاني" },
        price: "$15 – $45",
        priceNote: { en: "Per ad · Fast turnaround", ar: "للفيديو الواحد · تسليم سريع" },
        sampleRef: { en: "Reels, Shorts & Launches", ar: "لإعلانات ريلز وتيك توك والافتتاح" },
        popular: false,
        features: {
          en: [
            "Short high-impact promo video for Instagram/TikTok/WhatsApp",
            "Arabic or English motion captions & voice/music sync",
            "Product showcase or service launch script",
            "Vertical (9:16) or landscape (16:9) delivery",
          ],
          ar: [
            "فيديو إعلاني جذاب لإنستغرام وتيك توك وواتساب",
            "نصوص تسويقية متحركة بالعربية أو الإنجليزية",
            "إبراز المنتجات أو إطلاق الخدمات بأسلوب حديث",
            "تسليم بالمقاس الطولي (9:16) أو العرضي (16:9)",
          ],
        },
      },
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: { en: "Quick WhatsApp Discovery", ar: "فهم الفكرة عبر واتساب" },
    desc: {
      en: "Send your business idea or pick a package. We clarify goals in 10 minutes.",
      ar: "تواصل معنا بفكرة مشروعك أو اختر الباقة المناسبة لنحدد المتطلبات في دقائق.",
    },
  },
  {
    num: "02",
    title: { en: "Clear Quote & Timeline", ar: "عرض سعر ومدة واضحة" },
    desc: {
      en: "You receive a transparent price in USD, exact deliverables, and launch date.",
      ar: "نرسل لك تفاصيل المشروع، السعر النهائي، وموعد التسليم المحدد دون أي رسوم مخفية.",
    },
  },
  {
    num: "03",
    title: { en: "Live Preview While Building", ar: "معاينة حية أثناء التنفيذ" },
    desc: {
      en: "Test your website live on your own phone during development and request tweaks.",
      ar: "نرسل لك رابط معاينة مباشر لتجربة الموقع على جوالك وطلب أي تعديلات قبل الإطلاق.",
    },
  },
  {
    num: "04",
    title: { en: "Launch & 100% Ownership", ar: "الإطلاق والملكية الكاملة" },
    desc: {
      en: "We connect your domain, optimize speed, and hand over full access to your assets.",
      ar: "نربط النطاق ونضبط السرعة ونسلمك كافة الصلاحيات والملفات باسمك بالكامل.",
    },
  },
];

export const FAQS = [
  {
    q: {
      en: "Why are prices listed in USD?",
      ar: "لماذا الأسعار محددة بالدولار؟",
    },
    a: {
      en: "Pricing in USD keeps quotes fair and stable regardless of local exchange rate differences across Yemeni governorates. Payment can be arranged smoothly.",
      ar: "التسعير بالدولار يضمن وضوحاً وثباتاً للطرفين بعيداً عن تقلبات الصرف، ويمكن التنسيق على وسيلة الدفع الأنسب عند الاتفاق.",
    },
  },
  {
    q: {
      en: "Will my website open fast on Yemen Mobile / slow 3G?",
      ar: "هل سيفتح الموقع بسرعة على إنترنت اليمن والشبكات الضعيفة؟",
    },
    a: {
      en: "Yes—that is our specialty. We avoid bloated templates, compress assets, and optimize code so pages open almost instantly even on slow mobile data.",
      ar: "نعم، هذه ميزتنا الأساسية. نبتعد عن القوالب الثقيلة ونضغط الملفات ونحسّن الكود ليفتح موقعك فوراً حتى على باقات الجوال الضعيفة.",
    },
  },
  {
    q: {
      en: "Do I own my domain and website files?",
      ar: "هل أمتلك النطاق وملفات الموقع بالكامل؟",
    },
    a: {
      en: "100%. Your domain, hosting accounts, and project code belong entirely to you—never locked behind hidden monthly rental traps.",
      ar: "نعم بنسبة 100%. النطاق وحسابات الاستضافة وكود المشروع ملكك الكامل دون أي قيود أو احتكار.",
    },
  },
  {
    q: {
      en: "How do payments work?",
      ar: "كيف تتم طريقة الدفع؟",
    },
    a: {
      en: "Simple milestone structure: a deposit to begin engineering, and the remaining balance upon your approval of the live preview before final launch.",
      ar: "تتم على دفعات واضحة: دفعة أولى لبدء التنفيذ، والدفعة المتبقية عند المعاينة والاعتماد قبل الإطلاق النهائي.",
    },
  },
];

export const BRIEF_OPTIONS = {
  types: [
    { id: "store", en: "E-Commerce Store", ar: "متجر إلكتروني" },
    { id: "portfolio", en: "Personal / Executive Portfolio", ar: "بورتفوليو شخصي" },
    { id: "company", en: "Company Website", ar: "موقع شركة" },
    { id: "webapp", en: "Social / Web App", ar: "تطبيق ويب / نظام" },
    { id: "media", en: "Logo / Video Ad", ar: "شعار / فيديو إعلاني" },
  ],
  budgets: [
    { id: "50-150", en: "$50 – $150", ar: "50$ – 150$" },
    { id: "180-350", en: "$180 – $350", ar: "180$ – 350$" },
    { id: "500+", en: "$500+", ar: "500$+" },
    { id: "consult", en: "Need Advice", ar: "أحتاج استشارة" },
  ],
  addons: [
    { id: "domain", en: ".com Domain & Hosting", ar: "نطاق .com واستضافة" },
    { id: "bilingual", en: "AR + EN Bilingual", ar: "ثنائي اللغة عربي/إنجليزي" },
    { id: "ai", en: "AI Assistant", ar: "مساعد ذكاء اصطناعي" },
    { id: "logo", en: "Brand Logo", ar: "تصميم شعار" },
  ],
};