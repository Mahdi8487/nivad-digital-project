/* ============================================================================
   فایل تنظیمات مرکزی وب‌سایت «نیواد دیجیتال»
   هر تغییری که می‌خواهید در متن‌ها، رنگ‌ها، لیست لپ‌تاپ‌ها یا مدل سه‌بعدی بدهید،
   کافی است همین فایل را ویرایش کنید و صفحه را رفرش کنید.
   ============================================================================ */

export const NIVAD_CONFIG = {
  brandName: "نیواد دیجیتال",
  heroBadge: "نسل ۲۰۲۵ لپ‌تاپ‌های مهندسی، گیمینگ و هوش مصنوعی",
  heroHeadline: "ایده‌های بزرگ، قدرت پردازشی آینده را می‌طلبند",
  heroSubtitle:
    "در نیواد دیجیتال، جدیدترین لپ‌تاپ‌های پرچمدار را با نمایش سه‌بعدی، تحلیل واقعی بنچمارک‌ها و گارانتی تخصصی مقایسه و انتخاب کنید.",

  // جهت ورود افکت GlowHorizon: "top" | "bottom" | "left" | "right"
  horizonVariant: "top",

  // پالت رنگی اصلی (روی متغیرهای CSS و افکت‌های نوری اعمال می‌شود)
  colors: {
    cyan: "#00e5ff",
    violet: "#a558fb",
    indigo: "#4922e5",
    amber: "#f59e0b"
  },

  // لیست لپ‌تاپ‌ها (اگر فایل .glb دارید مسیر آن را در modelUrl بگذارید، مثلاً "./assets/laptop.glb")
  laptops: [
    {
      id: "pro-x16",
      tabLabel: "نیواد پرو X16 OLED",
      badge: "پرچمدار رندرینگ و هوش مصنوعی",
      name: "نیواد پرو X16 OLED",
      desc: "بدنه یکپارچه آلومینیوم هوافضا، نمایشگر ۲۴۰ هرتز OLED با دقت رنگ ۱۰۰٪ DCI-P3 و خنک‌کننده اتاقک بخار برای پردازش‌های سنگین.",
      price: "۱۲۸,۵۰۰,۰۰۰ تومان",
      screenAccent: "#00e5ff",
      bodyColor: 0x1e293b,
      image: "./assets/laptop-pro-x16.jpg", // مسیر تصویر واقعی لپ‌تاپ
      specs: [
        { label: "پردازنده", value: "Intel Core Ultra 9" },
        { label: "کارت گرافیک", value: "RTX 4080 12GB" },
        { label: "حافظه رم", value: "32GB DDR5 6400" },
        { label: "نمایشگر", value: "16\" 3.2K OLED 240Hz" }
      ],
      benchmarks: [
        { label: "قدرت پردازش چند‌هسته‌ای (CPU)", score: 96 },
        { label: "رندرینگ گرافیکی و AI (GPU)", score: 94 },
        { label: "کیفیت نمایشگر و دقت رنگ", score: 99 },
        { label: "پایداری حرارتی و سکوت فن", score: 91 }
      ],
      donut: 98,
      terminal: "> gpu: RTX 4080 12GB\n> temp_load: 68°C (Optimal)\n> status: VERIFIED_NIVAD_QA",
      curve: "M0,92 Q60,72 115,50 T215,28 T320,14"
    },
    {
      id: "blade-air",
      tabLabel: "نیواد بلید ایر ۱۴",
      badge: "فوق‌سبک مهندسی و برنامه‌نویسی",
      name: "نیواد بلید ایر ۱۴",
      desc: "وزن تنها ۱.۲۵ کیلوگرم با شارژدهی ۱۸ ساعته، کیبورد مکانیکی-مغناطیسی بی‌صدا و آماده برای کدنویسی و سفرهای کاری.",
      price: "۸۴,۹۰۰,۰۰۰ تومان",
      screenAccent: "#a558fb",
      bodyColor: 0x334155,
      image: "./assets/laptop-blade-air.jpg",
      specs: [
        { label: "پردازنده", value: "Ryzen AI 9 HX 370" },
        { label: "کارت گرافیک", value: "Radeon 890M + NPU" },
        { label: "حافظه رم", value: "32GB LPDDR5X" },
        { label: "وزن و باتری", value: "1.25 kg / 18h" }
      ],
      benchmarks: [
        { label: "قدرت پردازش چند‌هسته‌ای (CPU)", score: 90 },
        { label: "شتاب‌دهنده هوش مصنوعی (NPU)", score: 95 },
        { label: "شارژدهی باتری و حمل‌پذیری", score: 98 },
        { label: "پایداری حرارتی و سکوت فن", score: 94 }
      ],
      donut: 96,
      terminal: "> npu: 50 TOPS AI Engine\n> battery: 18.2 hrs active\n> weight: 1.25kg Magnesium",
      curve: "M0,88 Q70,68 125,46 T225,30 T320,20"
    },
    {
      id: "titan-gamer",
      tabLabel: "نیواد تایتان G18",
      badge: "هیولای گیمینگ و شبیه‌سازی",
      name: "نیواد تایتان G18",
      desc: "طراحی‌شده برای بالاترین فریم‌ریت در بازی‌های روز و شبیه‌سازی‌های سه‌بعدی با نمایشگر Mini-LED و کیبورد RGB قابل برنامه‌ریزی.",
      price: "۱۵۹,۰۰۰,۰۰۰ تومان",
      screenAccent: "#f59e0b",
      bodyColor: 0x0f172a,
      image: "./assets/laptop-titan-g18.jpg",
      specs: [
        { label: "پردازنده", value: "Core i9-14900HX" },
        { label: "کارت گرافیک", value: "RTX 4090 16GB" },
        { label: "حافظه رم", value: "64GB DDR5" },
        { label: "نمایشگر", value: "18\" Mini-LED 240Hz" }
      ],
      benchmarks: [
        { label: "قدرت پردازش چند‌هسته‌ای (CPU)", score: 99 },
        { label: "رندرینگ گرافیکی و 4K Gaming", score: 100 },
        { label: "کیفیت نمایشگر Mini-LED", score: 97 },
        { label: "خنک‌کنندگی مایع فلزی", score: 93 }
      ],
      donut: 99,
      terminal: "> gpu: RTX 4090 175W TGP\n> cooling: Liquid Metal Tri-Fan\n> fps_4k: 144+ Ultra",
      curve: "M0,95 Q55,62 110,40 T210,18 T320,8"
    }
  ],

  reviews: [
    { initial: "م", name: "مهدی کریمی", tag: "توسعه‌دهنده AI", text: "نیواد پرو X16 رو با رم ۶۴ گرفتم؛ تست حرارتی قبل از ارسال و مشاوره دقیقشون واقعاً خیال آدم رو راحت می‌کنه." },
    { initial: "س", name: "سارا نادری", tag: "طراح سه‌بعدی", text: "دقت رنگ نمایشگر OLED فوق‌العاده است. دقیقاً همون مدلی بود که برای رندر بلندر نیاز داشتم." },
    { initial: "آ", name: "آرش حسینی", tag: "مهندس نرم‌افزار", text: "بلید ایر ۱۴ هم سبک و شیکه هم باتریش کل روز کاری دوام میاره. تحویل هم کمتر از ۲۴ ساعت انجام شد." }
  ]
};
