import type { Metadata } from "next";
import type { ReactNode } from "react";
import {Dot, LucideIcon} from "lucide-react";
import {
  Activity,
  ArrowDownLeft,
  ArrowLeft,
  ArrowLeftRight,
  BellRing,
  Check,
  CheckCircle2,
  ChevronDown,
  CircleAlert,
  Code2,
  FileClock,
  Globe2,
  KeyRound,
  Layers3,
  LockKeyhole,
  Mail,
  MessageSquareText,
  Network,
  PlugZap,
  RefreshCw,
  Route,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  TerminalSquare,
  WifiOff,
  Zap,
} from "lucide-react";
import styles from "./feature.module.css";
import Image from "next/image";

const purchaseUrl =
  process.env.NEXT_PUBLIC_CONNECTYAR_PURCHASE_URL || "#get-started";

export const metadata: Metadata = {
  title: "اتصال‌یار | مدیریت هوشمند ارتباط خروجی وردپرس",
  description:
    "اتصال‌یار درخواست‌های استاندارد HTTP وردپرس را از طریق هاست واسط مدیریت می‌کند؛ با قانون جداگانه برای افزونه‌ها، کنترل دامنه‌ها، سوئیچر سرور، گزارش، اعلان و ارتباط امن HTTPS.",
  keywords: [
    "اتصال‌یار",
    "تحریم شکن وردپرس",
    "افزونه تحریم شکن وردپرس",
    "سرور واسط وردپرس",
    "مدیریت درخواست خروجی وردپرس",
  ],
};

const faNumber = (value: number) =>
  String(value).replace(/[0-9]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);

type IconItem = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const quickFacts = [
  { icon: Route, value: "۳ حالت", label: "برای مسیریابی درخواست‌ها" },
  { icon: Layers3, value: "۴ قانون", label: "برای هر افزونه و قالب" },
  { icon: Server, value: "چند سرور", label: "امکان تعریف سرور اصلی و پشتیبان" },
  { icon: ShieldCheck, value: "HMAC", label: "امضای امن درخواست‌ها" },
];

const problems: IconItem[] = [
  {
    icon: WifiOff,
    title: "یک سرویس خارجی از دسترس خارج می‌شود",
    description:
      "افزونه‌های وردپرس برای کار با APIها و سرویس‌های بیرونی درخواست می‌فرستند. محدودیت ارتباط سرور می‌تواند بخشی از قابلیت‌های سایت را متوقف کند.",
  },
  {
    icon: Code2,
    title: "تغییر کد افزونه‌ها راه‌حل مطمئنی نیست",
    description:
      "دست‌کاری جداگانه کد هر افزونه زمان‌بر است و با به‌روزرسانی‌ها ممکن است از بین برود. مدیریت چند مسیر هم سخت‌تر می‌شود.",
  },
  {
    icon: FileClock,
    title: "از وضعیت درخواست‌ها خبر ندارید",
    description:
      "بدون گزارش مشخص نیست کدام افزونه به چه مقصدی وصل شده، درخواست موفق بوده یا خطا داده و مشکل از کجا شروع شده است.",
  },
];

const setupSteps = [
  {
    number: "۰۱",
    icon: PlugZap,
    title: "نصب اتصال‌یار",
    description:
      "فایل ZIP را از بخش افزونه‌های وردپرس بارگذاری و افزونه را فعال کنید.",
    detail: "از پیشخوان وردپرس",
  },
  {
    number: "۰۲",
    icon: Server,
    title: "راه‌اندازی هاست واسط",
    description:
      "طبق راهنمای «ساخت سرور» در تنظیمات افزونه، سرور/هاست واسط خود را ایجاد کنید.",
    detail: "روی هاست شما",
  },
  {
    number: "۰۳",
    icon: KeyRound,
    title: "ثبت و تست سرور",
    description:
      "اطلاعات سرور واسط را ثبت و اتصال را با یک کلیک بسنجید.",
    detail: "تست اتصال امضاشده",
  },
  {
    number: "۰۴",
    icon: SlidersHorizontal,
    color:"green",
    title: "تنظیم و فعال سازی",
    description:
      "با امکانات مختلف، دسترسی ها را مشخص کنید و تحریم شکن را فعال کنید.",
    detail: "رابط کاربری راحت",
  },
];

const features: IconItem[] = [
  {
    icon: Route,
    title: "مسیریابی بر اساس دامنه",
    description:
      "بین Allowlist، Blocklist و All eligible HTTP requests انتخاب کنید. دامنه‌های مستثنا و متدهای مجاز را هم مشخص کنید.",
  },
  {
    icon: Layers3,
    title: "قانون مستقل برای هر افزونه",
    description:
      "برای هر افزونه، قالب یا کد سفارشی یکی از چهار قانون را انتخاب کنید: طبق سیاست، همیشه از هاست واسط، مستقیم یا مسدود.",
  },
  {
    icon: ArrowLeftRight,
    title: "چند سرور و سوئیچر هوشمند",
    description:
      "چند هاست واسط تعریف کنید و برای پشتیبان‌ها اولویت بگذارید. در صورت فعال بودن سوئیچر، جابه‌جایی و بازگشت خودکار انجام می‌شود.",
  },
  {
    icon: RefreshCw,
    title: "تلاش مجدد کنترل‌شده",
    description:
      "خطاهای موقت اتصال دوباره بررسی می‌شوند؛ خطاهای احراز هویت تکرار نمی‌شوند و درخواست‌های حساس با احتیاط مدیریت می‌شوند.",
  },
  {
    icon: FileClock,
    title: "گزارش درخواست‌ها و آمار",
    description:
      "مقصد، افزونه فراخواننده، نتیجه، کد HTTP و زمان اجرا را در لاگ‌ها ببینید و درخواست‌ها را فیلتر کنید.",
  },
  {
    icon: BellRing,
    title: "اعلان ایمیل و پیامک",
    description:
      "برای رخدادهای مهم اعلان تنظیم کنید؛ با کنترل تکرار، ساعات سکوت، خلاصه روزانه و گزارش تحویل پیام‌ها.",
  },
];

const protectionLayers: IconItem[] = [
  {
    icon: RefreshCw,
    title: "۱. تلاش مجدد روی همان سرور",
    description:
      "برای خطاهای موقت اتصال، درخواست با مکث فزاینده دوباره امتحان می‌شود.",
  },
  {
    icon: ArrowLeftRight,
    title: "۲. انتقال به هاست واسط پشتیبان",
    description:
      "در صورت روشن بودن سوئیچر، سرورهای پشتیبان به ترتیب اولویت بررسی می‌شوند.",
  },
  {
    icon: LockKeyhole,
    title: "۳. قفل ایمنی در زمان قطعی کامل",
    description:
      "اگر قفل را فعال کرده باشید و هیچ سرور واسط در دسترس نباشد، درخواست‌های مشمول قفل مسدود می‌شوند؛ مستقیم و ناخواسته ارسال نمی‌شوند.",
  },
];

const securityItems: IconItem[] = [
  {
    icon: Globe2,
    title: "ارتباط فقط از HTTPS",
    description: "آدرس هاست واسط باید با HTTPS تنظیم شده باشد.",
  },
  {
    icon: KeyRound,
    title: "امضای HMAC-SHA256",
    description:
      "هر درخواست با timestamp و nonce تصادفی امضا می‌شود تا درخواست قدیمی یا تکراری پذیرفته نشود.",
  },
  {
    icon: Server,
    title: "سرور واسط روی زیرساخت شما",
    description:
      "هاست واسط و فهرست مقصدهای مجاز را روی زیرساخت خودتان مدیریت می‌کنید.",
  },
  {
    icon: LockKeyhole,
    title: "ثبت لاگ با رعایت حریم خصوصی",
    description:
      "بدنه درخواست و هدرهای حساس در لاگ معمول ذخیره نمی‌شوند و پارامترهای حساس URL پوشانده می‌شوند.",
  },
];

const includedScope = [
  "درخواست‌های API استاندارد وردپرس مانند wp_remote_get و wp_remote_post",
  "درخواست‌های افزونه‌ها، قالب‌ها و کدهای سفارشی که از HTTP API وردپرس استفاده می‌کنند",
  "مقصدها و متدهایی که با سیاست و قانون‌های شما مطابقت دارند",
];

const excludedScope = [
  "درخواست‌هایی که مستقیماً با cURL، سوکت یا file_get_contents ارسال می‌شوند",
  "ارتباط مرورگر بازدیدکننده؛ اتصال‌یار VPN مرورگر یا سیستم نیست",
  "دانلودهای حجیم و درخواست‌های stream، مانند دانلود فایل به‌روزرسانی افزونه‌ها",
];

const faqs = [
  {
    question: "برای استفاده از اتصال‌یار به هاست خارج از ایران نیاز دارم؟",
    answer:
      "بله. بسته سرور واسط باید روی یک هاست جداگانه با HTTPS، PHP و cURL نصب شود. برای شروع لزوماً به سرور اختصاصی نیاز ندارید؛ یک هاست PHP مناسب هم می‌تواند کافی باشد.",
  },
  {
    question: "می‌توانم چند سایت وردپرسی را به یک هاست واسط وصل کنم؟",
    answer:
      "بله. می‌توانید چند نصب وردپرس را با استفاده از یک آدرس هاست واسط مشترک متصل کنید. در هر سایت، همان آدرس، شناسه کلید و secret تعریف‌شده روی هاست واسط را وارد کنید. در نسخه فعلی، شناسه کلید و secret بین سایت‌ها مشترک است. محدودیت IP مبدأ نیز برای یک IP مشخص تنظیم می‌شود؛ بنابراین اگر سایت‌ها IP خروجی متفاوت دارند، این محدودیت باید با ساختار شبکه سازگار باشد. تنظیمات و لاگ هر سایت در پیشخوان همان وردپرس مدیریت می‌شود و پنل مرکزی چندسایته وجود ندارد.",
  },
  {
    question: "آیا اتصال‌یار مثل VPN است و سایت‌های خارجی را در مرورگر باز می‌کند؟",
    answer:
      "خیر. اتصال‌یار فقط درخواست‌هایی را مدیریت می‌کند که از سمت سرور وردپرس و از طریق API استاندارد HTTP وردپرس ارسال می‌شوند. ارتباط مرورگر یا اینترنت سیستم شما را تغییر نمی‌دهد.",
  },
  {
    question: "آیا همه درخواست‌های سایت از هاست واسط عبور می‌کنند؟",
    answer:
      "خیر. در حالت پیشنهادی Allowlist فقط دامنه‌های انتخاب‌شده از هاست واسط عبور می‌کنند. می‌توانید مقصدهای حساس را در فهرست استثنا بگذارید و برای هر افزونه یا قالب قانون جداگانه تعیین کنید.",
  },
  {
    question: "اگر هاست واسط قطع شود چه اتفاقی می‌افتد؟",
    answer:
      "تلاش مجدد خودکار می‌تواند قطعی کوتاه را جبران کند. در صورت ثبت هاست‌های واسط پشتیبان و روشن بودن سوئیچر، افزونه سرور پشتیبان را امتحان می‌کند. قفل ایمنی نیز یک گزینه جداگانه و به‌صورت پیش‌فرض خاموش است؛ در صورت فعال بودن، درخواست‌های مشمول قفل را تا برگشت اتصال مسدود می‌کند.",
  },
  {
    question: "آیا اتصال‌یار دسترسی به همه سرویس‌های خارجی را تضمین می‌کند؟",
    answer:
      "خیر. نتیجه به IP و کیفیت هاست واسط، منطقه سرور و سیاست سرویس مقصد بستگی دارد. اتصال‌یار مسیر و ابزار مدیریت آن را فراهم می‌کند؛ بهتر است پیش از استفاده در سایت اصلی، اتصال را آزمایش کنید.",
  },
  {
    question: "حداقل نیازمندی‌های فنی چیست؟",
    answer:
      "در سایت وردپرسی به WordPress نسخه ۶.۲ یا بالاتر، PHP نسخه ۷.۴ یا بالاتر و افزونه PHP به نام cURL نیاز دارید. هاست واسط نیز باید HTTPS، PHP و cURL داشته باشد.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

function SectionHeading({
  kicker,
  title,
  description,
  light = false,
  align = "center",
}: {
  kicker: string;
  title: ReactNode;
  description?: string;
  light?: boolean;
  align?: "center" | "right";
}) {
  return (
    <div
      className={`${styles.sectionHeading} ${
        align === "right" ? styles.sectionHeadingRight : ""
      } ${light ? styles.sectionHeadingLight : ""}`}
    >
      <span className={styles.kicker}>
        <Sparkles size={14} aria-hidden="true" />
        {kicker}
      </span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

type SpriteIconName =
  | "server"
  | "cloud"
  | "shield"
  | "globe"
  | "plugin"
  | "sync"
  | "database"
  | "bell";

const spriteIconClasses: Record<SpriteIconName, string> = {
  server: styles.spriteServer,
  cloud: styles.spriteCloud,
  shield: styles.spriteShield,
  globe: styles.spriteGlobe,
  plugin: styles.spritePlugin,
  sync: styles.spriteSync,
  database: styles.spriteDatabase,
  bell: styles.spriteBell,
};

function SpriteIcon({
  name,
  className = "",
}: {
  name: SpriteIconName;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={`${styles.spriteIcon} ${spriteIconClasses[name]} ${className}`.trim()}
    />
  );
}

function IconBox({
  icon: Icon,
  tone = "blue",
}: {
  icon: LucideIcon;
  tone?: "blue" | "mint" | "dark";
}) {
  return (
    <span
      className={`${styles.iconBox} ${
        tone === "mint"
          ? styles.iconBoxMint
          : tone === "dark"
            ? styles.iconBoxDark
            : ""
      }`}
    >
      <Icon size={21} strokeWidth={1.8} aria-hidden="true" />
    </span>
  );
}

function PurchaseLink({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  const external = purchaseUrl.startsWith("http");
  return (
    <a
      href={purchaseUrl}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={className}
    >
      {children}
      <ArrowLeft size={17} aria-hidden="true" />
    </a>
  );
}

function RouteNode({
  icon: Icon,
  label,
  title,
  description,
  active = false,
}: {
  icon: LucideIcon;
  label: string;
  title: string;
  description: string;
  active?: boolean;
}) {
  return (
    <div className={`${styles.routeNode} ${active ? styles.routeNodeActive : ""}`}>
      <span className={styles.routeNodeIcon}>
        <Icon size={21} aria-hidden="true" />
      </span>
      <span className={styles.routeNodeText}>
        <span className={styles.routeNodeLabel}>{label}</span>
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
      {active ? <span className={styles.liveDot} aria-label="فعال" /> : null}
    </div>
  );
}

function HeroDashboard() {
  return (
    <div className={styles.heroVisual} aria-label="نمای شماتیک مسیر اتصال‌یار">
      <div className={styles.visualAura} />
      <div className={`${styles.visualFloat} ${styles.visualFloatTop}`}>
        <SpriteIcon name="shield" className={styles.floatSprite} />
        <span><strong>ارتباط امضاشده</strong><small>HTTPS + HMAC</small></span>
      </div>
      <div className={`${styles.visualFloat} ${styles.visualFloatBottom}`}>
        <SpriteIcon name="sync" className={styles.floatSprite} />
        <span><strong>مسیر تحت کنترل شماست</strong><small>Allowlist فعال</small></span>
      </div>

      <div className={styles.dashWindow}>
        <div className={styles.dashTopbar}>
          <div className={styles.dashBrand}>
            <span className={styles.dashBrandIcon}><PlugZap size={17} /></span>
            <span><strong>اتصال‌یار</strong><small>داشبورد مدیریت ارتباط</small></span>
          </div>
          <div className={styles.dashWindowDots} aria-hidden="true"><i /><i /><i /></div>
        </div>
        <div className={styles.dashContent}>
          <aside className={styles.dashSidebar}>
            <span className={`${styles.sideItem} ${styles.sideItemActive}`}><Activity size={15} /> داشبورد</span>
            <span className={styles.sideItem}><Layers3 size={15} /> افزونه‌ها</span>
            <span className={styles.sideItem}><FileClock size={15} /> لاگ‌ها</span>
            <span className={styles.sideItem}><SlidersHorizontal size={15} /> تنظیمات</span>
            <div className={styles.sidebarStatus}>
              <span className={styles.sidebarStatusDot} />
              <span><small>وضعیت</small><strong>فعال</strong></span>
            </div>
          </aside>
          <div className={styles.dashMain}>
            <div className={styles.dashTitleRow}>
              <div><small>نمای کلی</small><strong>مسیر درخواست‌ها</strong></div>
              <span className={styles.dashActivePill}><i /> Active</span>
            </div>
            <div className={styles.routeCanvas}>
              <div className={styles.routeBeam} aria-hidden="true"><i /><b /></div>
              <RouteNode icon={Network} label="مبدأ" title="وردپرس شما" description="HTTP API" />
              <div className={styles.routeConnector} aria-hidden="true"><span /></div>
              <RouteNode icon={Server} label="واسط امن" title="سرور واسط" description="سرور انتخاب‌شده" active />
              <div className={styles.routeConnector} aria-hidden="true"><span /></div>
              <RouteNode icon={Globe2} label="مقصد مجاز" title="External API" description="امکانات تحریم شده" />
            </div>
            <div className={styles.dashBottomGrid}>
              <div className={styles.dashMiniCard}>
                <span className={styles.miniCardIcon}><Route size={15} /></span>
                <span><small>سیاست مسیریابی</small><strong>Allowlist</strong></span>
                <CheckCircle2 className={styles.miniCardCheck} size={16} />
              </div>
              <div className={styles.dashMiniCard}>
                <span className={`${styles.miniCardIcon} ${styles.miniCardIconMint}`}><Zap size={15} /></span>
                <span><small>تست ارتباط</small><strong>Connected</strong></span>
                <span className={styles.pingMark}>pong</span>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.dashFoot}>
          <span><i /> مسیر امن فعال است</span>
          <span>ارتباط کنترل‌شده با HTTPS</span>
        </div>
      </div>
      <div className={styles.visualIndex}>Connect Yar</div>
    </div>
  );
}

export default function ConnectYarLandingPage() {
  return (
    <main dir="rtl" lang="fa" className={`${styles.page} bg-white font-sans text-[#202124] selection:bg-blue-100 selection:text-blue-900`}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Header */}
      <header className={styles.header}>
        <div className={styles.container}>
          <a href="#home" className={styles.brand} aria-label="اتصال‌یار، صفحه اصلی">
            <span className={styles.brandMark}><PlugZap size={23} strokeWidth={2.2} /></span>
            <span className={styles.brandText}><strong>اتصال‌یار</strong><small>CONNECTYAR PLUGIN</small></span>
          </a>
          <nav className={styles.nav} aria-label="منوی اصلی">
            <a href="#features">امکانات</a>
            <a href="#how-it-works">نحوه کار</a>
            <a href="#multi-site">چند سایت وردپرسی</a>
            <a href="#control">کنترل درخواست‌ها</a>
            <a href="#security">امنیت</a>
            <a href="#faq">سؤالات متداول</a>
          </nav>
          <PurchaseLink className={styles.headerCta}>خرید از راست‌چین</PurchaseLink>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className={styles.hero}>
        <div className={styles.heroGridPattern} aria-hidden="true" />
        <div className={`${styles.heroGlow} ${styles.heroGlowOne}`} aria-hidden="true" />
        <div className={`${styles.heroGlow} ${styles.heroGlowTwo}`} aria-hidden="true" />
        <div className={`${styles.container} ${styles.heroLayout}`}>

          <div  >
            <h1 className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm shadow-blue-100/60">
              <span className={styles.eyebrowPulse} />
              <span>اتصال‌یار؛ افزونه مدیریت هوشمند ارتباط خروجی وردپرس</span>
            </h1>
            <h2 className="max-w-2xl text-[2.55rem] font-black leading-[1.42] tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.35] ">
              <span className="text-4xl">مدیریت ارتباطات وردپرس و</span> <span className="relative whitespace-nowrap text-blue-600">اتصال به امکانات تحریم‌شده!</span>
            </h2>
            <p className={styles.heroLead}>
              اتصال‌یار درخواست‌های استاندارد بکند وردپرس را از مسیر هاست واسط شما عبور می‌دهد؛
              بدون دست‌کاری کد افزونه‌ها. شما مشخص می‌کنید هر درخواست، به چه شکل به مقصد برود.
            </p>
            <div className={styles.heroActions}>
              <PurchaseLink className={styles.primaryButton}>دریافت افزونه اتصال‌یار</PurchaseLink>
              <a href="#how-it-works" className={styles.secondaryButton}>
                ببینید چطور کار می‌کند <ArrowDownLeft size={17} />
              </a>
            </div>
            <div className={styles.heroProof}>
              <span><CheckCircle2 size={16} /> پنل فارسی و راست‌چین</span>
              <span><CheckCircle2 size={16} /> قانون جدا برای هر افزونه</span>
              <span><CheckCircle2 size={16} /> گزارش و اعلان رخدادها</span>
            </div>
            <div className={styles.heroNotice}>
              <CircleAlert size={18} />
              <p><strong>پیش‌نیاز راه‌اندازی:</strong> یک هاست یا سرور PHP خارج از ایران برای اجرای کد سرور واسط. اتصال‌یار فیلتر شکن مرورگر نیست.</p>
            </div>
          </div>
          <HeroDashboard />
        </div>
        <div className={styles.heroBottomLine}>

        </div>
      </section>

      {/* Quick facts */}
      <section className={styles.quickFacts} aria-label="ویژگی‌های کلیدی اتصال‌یار">
        <div className={`${styles.container} ${styles.quickFactGrid}`}>
          {quickFacts.map(({ icon: Icon, value, label }, index) => (
            <div className={styles.quickFact} key={label}>
              <span className={styles.quickFactIcon}><Icon size={19} /></span>
              <span className={styles.quickFactText}><strong>{value}</strong><small>{label}</small></span>
              {index !== quickFacts.length - 1 ? <span className={styles.quickFactDivider} /> : null}
            </div>
          ))}
        </div>
      </section>

      {/* Problem */}
      <section className={styles.problemSection}>
        <div className={styles.container}>
          <div className={styles.problemIntro}>
            <div>
              <span className={styles.overline}><span /> مسئله از کجا شروع می‌شود؟</span>
              <h2>تحریم های ظالمانه ایران عزیز،<br /><em>امکانات کاربردی یا مهم را </em> از کار می‌اندازد.</h2>
            </div>
          </div>
          <div className="text-gray-500 mb-6">
            <p>وقتی سرور سایت به سرویس بیرونی دسترسی ندارد، لازم نیست کد هر افزونه را جداگانه تغییر دهید. اتصال‌یار مسیر درخواست‌ها را در یک نقطه مدیریت می‌کند.</p>
          </div>
          <div className={styles.problemGrid}>
            {problems.map(({ icon: Icon, title, description }, index) => (
              <article className={styles.problemCard} key={title}>
                <div className={styles.problemCardTop}>
                  <span className={styles.problemNumber}>{faNumber(index + 1)}</span>
                  <Icon size={24} strokeWidth={1.7}/>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className={styles.cardCorner} aria-hidden="true" />
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className={styles.howSection}>
        <div className={styles.container}>
          <SectionHeading
            kicker="شروع کار ساده است"
            title={<>                از نصب تا اتصال؛ <span>در چهار قدم مشخص و ساده</span></>}
            description="هاست واسط را راه‌اندازی می‌کنید و اتصال هر سایت را از پیشخوان همان وردپرس تنظیم می‌کنید."
          />
          <div className={styles.stepsTrack}>
            {setupSteps.map(({ number, icon: Icon, title, description, detail, color }, index) => (
              <article className={styles.stepCard} key={number}>
                <div className={styles.stepHead}>
                  <span className={styles.stepNumber}>{number}</span>
                  <span className={styles.stepIcon + " "+styles.color}><Icon size={23} /></span>
                </div>
                <h3>{title}</h3>
                <p>{description}</p>
                <span className={styles.stepDetail}>{detail}</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Shared intermediary server for multiple WordPress installs */}
      <section id="multi-site" className={styles.multiSiteSection}>

        <div className={styles.container  }>

          <div className={`${styles.multiSiteHeader} relative`}>
            <span className="pointer-events-none absolute -bottom-8 left-0 hidden items-center gap-2 rounded-full border border-blue-100 bg-white/90 py-2 pl-4 pr-2 text-xs font-semibold text-slate-600 shadow-md shadow-blue-100/50 backdrop-blur md:inline-flex">
              <span className="grid h-7 w-7 place-items-center rounded-full bg-blue-50 text-blue-600"><ArrowLeftRight size={15} /></span>
              تبادل اطلاعات در هر دو جهت
            </span>
            <div>
              <span className={styles.multiSiteEyebrow}><Network size={15} /> معماری چندسایته</span>
              <h2>یک هاست واسط،<br /><em>اتصال چند سایت وردپرسی.</em></h2>
            </div>
            <Image src='/connect-yar/img/landing/3D WordPress Security Server Cluster.png' alt="افزونه تحریم شکن وردپرس" width="500" height="400"/>
          </div>

          <p className="mb-6 ">
            اگر چند سایت وردپرسی را مدیریت می‌کنید، می‌توانید نصب‌های اتصال‌یار را به یک هاست واسط مشترک وصل کنید. به‌جای تهیه یک هاست واسط جدا برای هر سایت، درخواست‌های مجاز هر وردپرس از همان زیرساخت عبور می‌کنند.
          </p>

          <div className={styles.multiSiteTopology} aria-label="نمودار شماتیک اتصال چند وردپرس به یک هاست واسط">
            <div className={styles.multiSiteSources}>
              <div className={styles.multiSiteColumnLabel}><span><Dot /></span><strong>سایت‌های وردپرسی شما</strong></div>
              <div className={styles.multiSiteSiteNode}>
                <span className={styles.multiSiteWpMark}>W</span>
                <span className={styles.multiSiteSiteText}><strong>وردپرس ۰۱</strong><small dir="ltr">shop.example.ir</small></span>
                <span className={styles.multiSiteSiteStatus}><i /> متصل</span>
              </div>
              <div className={styles.multiSiteSiteNode}>
                <span className={`${styles.multiSiteWpMark} ${styles.multiSiteWpMarkAlt}`}>W</span>
                <span className={styles.multiSiteSiteText}><strong>وردپرس ۰۲</strong><small dir="ltr">brand.example.ir</small></span>
                <span className={styles.multiSiteSiteStatus}><i /> متصل</span>
              </div>
              <div className={styles.multiSiteSiteNode}>
                <span className={`${styles.multiSiteWpMark} ${styles.multiSiteWpMarkThird}`}>W</span>
                <span className={styles.multiSiteSiteText}><strong>وردپرس ۰۳</strong><small dir="ltr">content.example.ir</small></span>
                <span className={styles.multiSiteSiteStatus}><i /> متصل</span>
              </div>
              <span className={styles.multiSiteMore}>هر سایت با تنظیمات اتصال خودش</span>
            </div>

            <div className={styles.multiSiteConnector} aria-hidden="true"><span /><i /><b /></div>

            <div className={styles.multiSiteHub}>
              <div className={styles.multiSiteHubAura} />
              <div className={styles.multiSiteHubCard}>
                <div className="mb-3">
                  <SpriteIcon name="server" />
                </div>
                <span className={styles.multiSiteHubTag}>زیرساخت مشترک</span>
                <strong>هاست واسط</strong>
                <small dir="ltr">gateway.example.ir</small>
                <div className={styles.multiSiteHubDivider} />
                <div className={styles.multiSiteHubMeta}><span><ShieldCheck size={14} /> HTTPS</span><span><KeyRound size={14} /> HMAC</span></div>
                <span className={styles.multiSiteHubFoot}>یک نقطه مدیریت برای مسیرهای خروجی</span>
              </div>
              <span className={styles.multiSiteHubCaption}>یک هاست واسط برای چند وردپرس</span>
            </div>

            <div className={styles.multiSiteConnector} aria-hidden="true"><span /><i /><b /></div>

            <div className={styles.multiSiteDestinations}>
              <div className={styles.multiSiteColumnLabel}><span><Dot /></span><strong>مقصدهای مجاز</strong></div>
              <div className={styles.multiSiteDestination}><span><Globe2 size={17} /></span><strong>افزونه‌ها و قالب‌ها</strong><small>امکانات تحریم شده</small></div>
              <div className={styles.multiSiteDestination}><span><MessageSquareText size={17} /></span><strong>هوش مصنوعی</strong><small>ارسال و دریافت اطلاعات</small></div>
              <div className={styles.multiSiteDestination}><span><Network size={17} /></span><strong>سرویس‌های خارجی</strong><small>سرور/هاست‌های مشخص شده</small></div>
            </div>
          </div>

          <div className={styles.multiSiteBottom}>
            <div className={styles.multiSiteBenefits}>
              <span><CheckCircle2 size={16} /> یک‌بار راه‌اندازی هاست واسط</span>
              <span><CheckCircle2 size={16} /> اتصال جداگانه در هر وردپرس</span>
              <span><CheckCircle2 size={16} /> کنترل مقصدها در دو سمت</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className={`${styles.featuresSection} relative`}>
        <div className={`${styles.spriteDecoration} ${styles.featuresSpritePlugin}`} aria-hidden="true">
          <SpriteIcon name="plugin" />
        </div>
        <span className="pointer-events-none absolute left-8 top-7 hidden items-center gap-2 rounded-full border border-emerald-100 bg-white/90 px-3 py-2 text-xs font-semibold text-slate-600 shadow-sm shadow-emerald-100/60 md:inline-flex">
          <span className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_0_4px_rgba(16,185,129,0.12)]" />
          کنترل هوشمند افزونه‌ها
        </span>
        <div className={styles.container}>
          <SectionHeading
            kicker="امکانات کاربردی"
            title={<>ابزارهای لازم برای <span>کنترل یک‌جای ارتباط‌ها</span></>}
            description="به‌جای چند راه‌حل پراکنده، یک پنل برای انتخاب مسیر، مدیریت سرورها، دیدن گزارش و پیگیری خطاها داشته باشید."
          />
          <div className={styles.featureBento}>
            <article className={`${styles.featureCard} ${styles.featureCardLarge}`}>
              <div className={styles.featureCardCopy}>
                <IconBox icon={Route} />
                <span className={styles.featureTag}>ROUTING POLICY</span>
                <h3>قانون مسیر اتصال را شما تعیین می‌کنید.</h3>
                <p>مقصدهای مجاز، مقصدهای مستثنا و متدهای HTTP را تنظیم کنید. در حالت پیشنهادی Allowlist فقط دامنه‌هایی عبور می‌کنند که خودتان مشخص کرده‌اید.</p>
                <a href="#routing" className={styles.textLink}>آشنایی با سیاست مسیریابی <ArrowLeft size={16} /></a>
              </div>
              <div className={styles.policyPreview}>
                <div className={styles.policyPreviewHeader}><span>سیاست مسیریابی</span><strong><i /> Allowlist</strong></div>
                <div className={styles.policyDomain}><Globe2 size={16} /><span dir="ltr">api.example.com</span><b>مجاز</b></div>
                <div className={styles.policyDomain}><Globe2 size={16} /><span dir="ltr">*.cloud-service.com</span><b>مجاز</b></div>
                <div className={`${styles.policyDomain} ${styles.policyDomainMuted}`}><LockKeyhole size={16} /><span dir="ltr">payments.example.net</span><b>مستثنا</b></div>
                <div className={styles.policyMethods}><span>متدهای مجاز</span><div><b>GET</b><b>POST</b><b>PUT</b><b>PATCH</b></div></div>
                <div className={styles.policyPreviewFoot}><ShieldCheck size={15} /> فقط مقصدهای انتخاب‌شده از هاست واسط عبور می‌کنند.</div>
              </div>
            </article>
            <div className={styles.featureGrid}>
              {features.map(({ icon: Icon, title, description }, index) => (
                <article className={styles.featureCard} key={title}>
                  <div className={styles.featureCardTop}>
                    <IconBox icon={Icon} tone={index === 2 ? "mint" : "blue"} />
                    <span className={styles.featureIndex}>{faNumber(index + 2)}</span>
                  </div>
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated routing policy section */}
      <section id="routing" className={styles.routingSection}>
        <div className={styles.container}>
          <div className={styles.routingHeader}>
            <div>
              <span className={styles.routingEyebrow}><Route size={16} /> سیاست مسیریابی مقصدها</span>
              <h2>برای هر مقصد،<br /><em>یک مسیر مشخص کنید.</em></h2>
            </div>
            <p>کنترل ارتباط را از نام دامنه شروع کنید. مشخص کنید چه مقصدهایی اجازه عبور از هاست واسط را دارند، کدام مقصدها مستثنا هستند و چه متدهایی مجازند؛ بدون اینکه همه ترافیک سایت را یک‌جا تغییر دهید.</p>
          </div>

          <div className={styles.routingWorkspace}>
            <span className="pointer-events-none absolute -top-5 left-5 z-10 hidden items-center gap-2 rounded-full border border-blue-100 bg-white px-3 py-2 text-xs font-semibold text-blue-700 shadow-md shadow-blue-100/60 sm:inline-flex">
              <Globe2 size={14} /> فقط مقصدهای مجاز
            </span>
            <div className={styles.routingPanel}>
              <div className={styles.routingPanelTop}>
                <div><span className={styles.routingPanelIcon}><SlidersHorizontal size={17} /></span><span><small>قوانین مقصدها</small><strong>سیاست ارتباط خروجی</strong></span></div>
                <span className={styles.routingDemoTag}>پیش‌نمایش نمونه</span>
              </div>
              <div className={styles.routingTabs}>
                <span className={styles.routingTabActive}>Allowlist</span>
                <span>Blocklist</span>
                <span>All eligible</span>
              </div>
              <div className={styles.routingDomainList}>
                <div className={styles.routingListHeading}><strong>دامنه‌های تعریف‌شده</strong><span>وضعیت قانون</span></div>
                <div className={styles.routingDomainRow}><span className={styles.routingDomainIcon}><Globe2 size={16} /></span><span className={styles.routingDomainName}><strong dir="ltr">api.example.com</strong><small>دامنه مجاز</small></span><b className={styles.routingAllowed}>مجاز</b></div>
                <div className={styles.routingDomainRow}><span className={styles.routingDomainIcon}><Globe2 size={16} /></span><span className={styles.routingDomainName}><strong dir="ltr">*.cloud-service.com</strong><small>الگوی دامنه</small></span><b className={styles.routingAllowed}>مجاز</b></div>
                <div className={styles.routingDomainRow}><span className={`${styles.routingDomainIcon} ${styles.routingDomainIconMuted}`}><LockKeyhole size={16} /></span><span className={styles.routingDomainName}><strong dir="ltr">payments.example.net</strong><small>دامنه مستثنا</small></span><b className={styles.routingExcluded}>مستثنا</b></div>
              </div>
              <div className={styles.routingPanelBottom}>
                <div><span>متدهای مجاز</span><strong dir="ltr">GET&nbsp;&nbsp; POST&nbsp;&nbsp; PUT&nbsp;&nbsp; PATCH</strong></div>
                <span className={styles.routingSafeNote}><ShieldCheck size={15} /> فقط درخواست‌های مطابق قانون عبور می‌کنند.</span>
              </div>
            </div>

            <div className={styles.routingExplanation}>
              <article className={styles.routingModeCard}>
                <span className={styles.routingModeIcon}><CheckCircle2 size={19} /></span>
                <div><strong>Allowlist</strong><p>فقط دامنه‌هایی که خودتان ثبت کرده‌اید از هاست واسط عبور می‌کنند؛ گزینه‌ای محدود و قابل‌کنترل برای شروع.</p></div>
              </article>
              <article className={styles.routingModeCard}>
                <span className={styles.routingModeIcon}><CircleAlert size={19} /></span>
                <div><strong>Blocklist</strong><p>درخواست‌ها طبق سیاست عمومی مدیریت می‌شوند و دامنه‌های ثبت‌شده در فهرست مسدود، از مسیر واسط عبور نمی‌کنند.</p></div>
              </article>
              <article className={styles.routingModeCard}>
                <span className={styles.routingModeIcon}><Network size={19} /></span>
                <div><strong>All eligible HTTP requests</strong><p>درخواست‌های واجد شرایط API وردپرس را گسترده‌تر پوشش دهید و با استثناها و متدهای مجاز، دامنه کنترل را مشخص نگه دارید.</p></div>
              </article>
              <div className={styles.routingHint}><LockKeyhole size={17} /><p><strong>کنترل دقیق‌تر:</strong> دامنه‌های مستثنا و متدهای HTTP را جداگانه تنظیم کنید تا مسیرهای حساس ناخواسته وارد هاست واسط نشوند.</p></div>
            </div>
          </div>
        </div>
      </section>

      {/* Dedicated server management section */}
      <section id="servers" className={styles.serversSection}>
        <div className={styles.serversBackdrop} aria-hidden="true"><i /><i /></div>
        <div className={styles.container}>
          <div className={styles.serversHeader}>
            <div>
              <span className={styles.serversEyebrow}><Server size={16} /> مدیریت زیرساخت واسط</span>
              <h2>به یک سرور وابسته نمانید؛<br /><em>مسیر پشتیبان تعریف کنید.</em></h2>
            </div>
            <p>می‌توانید چند هاست واسط ثبت کنید، اولویت هرکدام را مشخص کنید و در صورت نیاز سوئیچر هوشمند را برای جابه‌جایی میان سرورها فعال کنید. این ساختار، مدیریت مسیر را در زمان اختلال شفاف‌تر می‌کند.</p>
          </div>

          <div className={styles.serverWorkspace}>
            <span className="pointer-events-none absolute -top-5 right-6 z-10 hidden items-center gap-2 rounded-full border border-emerald-100 bg-white px-3 py-2 text-xs font-semibold text-emerald-700 shadow-md shadow-emerald-100/60 sm:inline-flex">
              <RefreshCw size={14} /> جابه‌جایی و بازگشت خودکار
            </span>
            <div className={styles.serverManager}>
              <div className={styles.serverManagerTop}>
                <div><span className={styles.serverManagerIcon}><Layers3 size={18} /></span><span><small>زیرساخت اتصال‌یار</small><strong>فهرست سرورهای واسط</strong></span></div>
                <span className={styles.serverManagerTag}>۳ مسیر نمونه</span>
              </div>
              <div className={styles.serverList}>
                <div className={`${styles.serverRow} ${styles.serverRowPrimary}`}>
                  <span className={styles.serverPriority}>۰۱</span>
                  <span className={styles.serverRowIcon}><Server size={18} /></span>
                  <span className={styles.serverRowInfo}><strong>سرور اصلی</strong><small dir="ltr">gateway-primary.example</small></span>
                  <span className={styles.serverRolePrimary}>اصلی</span>
                </div>
                <div className={styles.serverRow}>
                  <span className={styles.serverPriority}>۰۲</span>
                  <span className={styles.serverRowIcon}><Server size={18} /></span>
                  <span className={styles.serverRowInfo}><strong>سرور پشتیبان اول</strong><small dir="ltr">gateway-backup-01.example</small></span>
                  <span className={styles.serverRoleBackup}>پشتیبان</span>
                </div>
                <div className={styles.serverRow}>
                  <span className={styles.serverPriority}>۰۳</span>
                  <span className={styles.serverRowIcon}><Server size={18} /></span>
                  <span className={styles.serverRowInfo}><strong>سرور پشتیبان دوم</strong><small dir="ltr">gateway-backup-02.example</small></span>
                  <span className={styles.serverRoleBackup}>پشتیبان</span>
                </div>
              </div>
              <div className={styles.serverManagerBottom}>
                <div><span className={styles.serverSwitcherSymbol}><ArrowLeftRight size={17} /></span><span><strong>سوئیچر هوشمند</strong><small>در صورت اختلال، سرور بعدی بررسی شود</small></span></div>
                <span className={styles.serverSwitcherState}><i /> قابل فعال‌سازی</span>
              </div>
            </div>

            <div className={styles.serverDetails}>
              <div className={styles.serverDetailTitle}><span><Activity size={18} /></span><strong>ترتیب بررسی سرورها</strong></div>
              <div className={styles.serverSequence}>
                <div><b>۱</b><span><strong>سرور اصلی</strong><small>اولویت نخست درخواست‌ها</small></span><CheckCircle2 size={17} /></div>
                <span className={styles.serverSequenceLine} />
                <div><b>۲</b><span><strong>پشتیبان اول</strong><small>در صورت فعال بودن سوئیچر</small></span><ArrowLeftRight size={17} /></div>
                <span className={styles.serverSequenceLine} />
                <div><b>۳</b><span><strong>پشتیبان دوم</strong><small>بر اساس اولویت تعریف‌شده</small></span><ArrowLeftRight size={17} /></div>
              </div>
              <div className={styles.serverDetailNote}><CircleAlert size={17} /><p>سوئیچر هوشمند به‌صورت پیش‌فرض خاموش است و از تنظیمات افزونه فعال می‌شود. ترتیب بالا صرفاً نمونه‌ای از چیدمان اولویت‌هاست.</p></div>
            </div>
          </div>
          <div className={styles.serversFoot}>
            <span><CheckCircle2 size={16} /> تعریف چند هاست واسط</span>
            <span><CheckCircle2 size={16} /> تنظیم اولویت سرورها</span>
            <span><CheckCircle2 size={16} /> جابه‌جایی در صورت فعال بودن سوئیچر</span>
          </div>
        </div>
      </section>

      {/* Control center */}
      <section id="control" className={styles.controlSection}>
        <div className={styles.controlGlow} aria-hidden="true" />
        <div className={`${styles.container} ${styles.controlLayout}`}>
          <div className={styles.controlCopy}>
            <span className={styles.darkEyebrow}><SlidersHorizontal size={15} /> کنترل به تفکیک بخش</span>
            <h2>هر افزونه و قالب،<br /><span>قانون خودش را دارد.</span></h2>
            <p>لازم نیست همه درخواست‌ها از یک مسیر عبور کنند. برای افزونه‌ها، قالب‌ها و کد سفارشی تصمیم جدا بگیرید؛ بدون ویرایش فایل‌های آن‌ها.</p>
            <div className={styles.controlBenefits}>
              <span><Check size={15} /> طبق سیاست مسیریابی</span>
              <span><Check size={15} /> همیشه از هاست واسط</span>
              <span><Check size={15} /> اتصال مستقیم</span>
              <span><Check size={15} /> مسدود</span>
            </div>
            <p className={styles.controlFootnote}>نام ردیف‌ها در تصویر نمونه نمایشی است؛ قانون‌ها از پنل افزونه قابل تنظیم‌اند.</p>
          </div>
          <div className={styles.rulesWindow}>
            <div className={styles.rulesWindowTop}>
              <div><span className={styles.rulesWindowIcon}><Layers3 size={17} /></span><span><small>مدیریت منابع</small><strong>قانون افزونه‌ها</strong></span></div>
              <span className={styles.rulesWindowMenu}>•••</span>
            </div>
            <div className={styles.rulesTabs}><span className={styles.rulesTabActive}>افزونه‌ها</span><span>قالب‌ها</span><span>هسته و کد سفارشی</span></div>
            <div className={styles.ruleList}>
              <div className={styles.ruleRow}><span className={styles.ruleProduct}><i className={styles.dotGray} /> افزونه فروشگاه</span><span className={`${styles.ruleBadge} ${styles.ruleBadgeGray}`}>طبق سیاست</span></div>
              <div className={styles.ruleRow}><span className={styles.ruleProduct}><i className={styles.dotBlue} /> افزونه پرداخت</span><span className={`${styles.ruleBadge} ${styles.ruleBadgeBlue}`}>مستقیم</span></div>
              <div className={styles.ruleRow}><span className={styles.ruleProduct}><i className={styles.dotGreen} /> افزونه سئو</span><span className={`${styles.ruleBadge} ${styles.ruleBadgeGreen}`}>همیشه از هاست واسط</span></div>
              <div className={styles.ruleRow}><span className={styles.ruleProduct}><i className={styles.dotRed} /> افزونه نمونه</span><span className={`${styles.ruleBadge} ${styles.ruleBadgeRed}`}>مسدود</span></div>
            </div>
            <div className={styles.rulesWindowBottom}><ShieldCheck size={16} /><span>تصمیم‌گیری مستقل برای هر منبع درخواست</span><span className={styles.rulesBottomStatus}>ذخیره‌شده</span></div>
          </div>
        </div>
      </section>

      {/* Reliability */}
      <section className={`${styles.reliabilitySection} relative`}>
        <div className={`${styles.spriteDecoration} ${styles.reliabilitySpriteDatabase}`} aria-hidden="true">
          <SpriteIcon name="database" />
        </div>
        <div className={styles.container}>
          <div className={styles.reliabilityHeader}>
            <div>
              <span className={styles.overline}><span /> برای روزهای قطعی</span>
              <h2>وقتی هاست واسط مشکل دارد،<br /><em>اتصال‌یار بی‌برنامه عمل نمی‌کند.</em></h2>
            </div>
          </div>
          <p className="mb-6">چند ابزار مستقل برای مدیریت اختلال در نظر گرفته شده‌اند. هرکدام را متناسب با نیاز سایت خود فعال کنید.</p>

          <div className={styles.reliabilityFlow}>
            <div className={styles.reliabilityRail} aria-hidden="true"><i /><i /><i /></div>
            {protectionLayers.map(({ icon: Icon, title, description }, index) => (
              <article className={styles.reliabilityCard} key={title}>
                <span className={styles.reliabilityIcon}><Icon size={21} /></span>
                <span className={styles.reliabilityStep}>لایه {faNumber(index + 1)}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className={styles.reliabilityNote}><CircleAlert size={18} /><p>سوئیچر هوشمند و قفل ایمنی به‌صورت پیش‌فرض خاموش‌اند و باید از تنظیمات فعال شوند. درخواستی که برای عبور از هاست واسط انتخاب شده، هنگام خطا به‌صورت مستقیم تکرار نمی‌شود.</p></div>
        </div>
      </section>

      {/* Observability */}
      <section className={`${styles.monitorSection} relative`}>
        <div className={`${styles.spriteDecoration} ${styles.monitorSpriteBell}`} aria-hidden="true">
          <SpriteIcon name="bell" />
        </div>
        <div className={`${styles.container} ${styles.monitorLayout}`}>
          <div className={styles.monitorCopy}>
            <span className={styles.overline}><span /> پایش و اطلاع‌رسانی</span>
            <h2>از وضعیت ارتباط‌ها<br /><em>باخبر بمانید.</em></h2>
            <p>وضعیت اتصال در پیشخوان وردپرس و نوار مدیریت نمایش داده می‌شود. در صفحه لاگ‌ها هم می‌توانید مسیر هر درخواست را بررسی کنید و برای رخدادهای مهم ایمیل یا پیامک بگیرید.</p>
            <div className={styles.monitorChannels}>
              <div><span className={styles.channelIcon}><Mail size={18} /></span><span><strong>ایمیل</strong><small>گزارش رخدادها و خلاصه روزانه</small></span></div>
              <div><span className={`${styles.channelIcon} ${styles.channelIconMint}`}><MessageSquareText size={18} /></span><span><strong>پیامک</strong><small>هشدارهای مهم و قابل تنظیم</small></span></div>
            </div>
          </div>
          <div className={styles.monitorVisual}>
            <div className={styles.monitorVisualHeader}><div><span className={styles.monitorLiveDot} /><strong>گزارش درخواست‌ها</strong></div><span>نمونه نمایشی</span></div>
            <div className={styles.monitorSummary}>
              <div><small>وضعیت سرویس</small><strong className={styles.statusGreen}><i /> فعال</strong></div>
              <div><small>ثبت تاریخچه</small><strong>روشن</strong></div>
              <div><small>بازه آمار</small><strong>۳۰ روز اخیر</strong></div>
            </div>
            <div className={styles.logTable}>
              <div className={styles.logTableHead}><span>منبع</span><span>مقصد</span><span>نتیجه</span></div>
              <div className={styles.logTableRow}><span>افزونه فروشگاه</span><span dir="ltr">api.store.test</span><b className={styles.logSuccess}>۲۰۰ موفق</b></div>
              <div className={styles.logTableRow}><span>افزونه سئو</span><span dir="ltr">api.seo.test</span><b className={styles.logSuccess}>۲۰۰ موفق</b></div>
              <div className={styles.logTableRow}><span>هسته وردپرس</span><span dir="ltr">service.test</span><b className={styles.logWarning}>مستقیم</b></div>
            </div>
            <div className={styles.monitorAlert}><span><BellRing size={16} /></span><p><strong>اعلان‌ها تحت کنترل شما</strong><small>نوع رخداد، کانال ارسال و فاصله تکرار را مشخص کنید.</small></p><ChevronDown size={16} /></div>
          </div>
        </div>
      </section>

      {/* Security */}
      <section id="security" className={`${styles.securitySection} relative`}>
        <div className={`${styles.spriteDecoration} ${styles.securitySpriteCloud}`} aria-hidden="true">
          <SpriteIcon name="cloud" />
        </div>
        <div className={styles.container}>
          <SectionHeading
            kicker="امنیت و حریم خصوصی"
            title={<>مسیر ارتباط امن است؛ <span>اطلاعات حساس در لاگ نمی‌ماند.</span></>}
            description="اتصال‌یار فقط یک مسیر واسط نیست؛ درخواست‌ها را امضا می‌کند و کنترل مقصدها را در سمت سرور واسط هم حفظ می‌کند."
          />
          <div className={styles.securityGrid}>
            {securityItems.map(({ icon: Icon, title, description }, index) => (
              <article className={styles.securityCard} key={title}>
                <span className={styles.securityNumber}>{faNumber(index + 1)}</span>
                <Icon size={22} strokeWidth={1.8} />
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
          <div className={styles.securityFoot}><ShieldCheck size={17} /><span>سرور واسط و فهرست مقصدهای مجاز روی زیرساختی اجرا می‌شوند که خودتان انتخاب و مدیریت می‌کنید.</span><code>HTTPS / HMAC-SHA256</code></div>
        </div>
      </section>

      {/* Scope */}
      <section className={styles.scopeSection}>
        <div className={styles.container}>
          <SectionHeading
            kicker="شفافیت قبل از خرید"
            title={<>دقیقاً بدانید اتصال‌یار <span>چه کاری انجام می‌دهد.</span></>}
            description="اتصال‌یار برای مدیریت درخواست‌های خروجی سمت سرور وردپرس ساخته شده است؛ نه برای تغییر مسیر تمام ترافیک سایت یا مرورگر."
          />
          <div className={styles.scopeGrid}>
            <article className={styles.scopeCard}>
              <div className={styles.scopeCardHead}><span className={styles.scopeCheck}><Check size={18} /></span><div><small>SUPPORTED</small><h3>چه چیزهایی را مدیریت می‌کند؟</h3></div></div>
              <ul>{includedScope.map((item) => <li key={item}><CheckCircle2 size={16} />{item}</li>)}</ul>
            </article>
            <article className={`${styles.scopeCard} ${styles.scopeCardMuted}`}>
              <div className={styles.scopeCardHead}><span className={styles.scopeCross}><WifiOff size={18} /></span><div><small>NOT INCLUDED</small><h3>چه چیزهایی را مدیریت نمی‌کند؟</h3></div></div>
              <ul>{excludedScope.map((item) => <li key={item}><CircleAlert size={16} />{item}</li>)}</ul>
            </article>
          </div>
          <div className={styles.requirementsBar}>
            <div><TerminalSquare size={19} /><strong>نیازمندی‌های فنی</strong></div>
            <span>WordPress ۶.۲+</span><i />
            <span>PHP ۷.۴+</span><i />
            <span>PHP cURL</span><i />
            <span>هاست واسط با HTTPS</span>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className={styles.faqSection}>
        <div className={`${styles.container} ${styles.faqLayout}`}>
          <div className={styles.faqIntro}>
            <span className={styles.overline}><span /> پاسخ پرسش‌های پرتکرار</span>
            <h2>قبل از شروع،<br /><em>هر سؤالی دارید بپرسید.</em></h2>
            <p>اگر می‌خواهید بدانید اتصال‌یار با ساختار سایت شما سازگار است یا نه، پاسخ‌های زیر را بررسی کنید.</p>
            <a href="#get-started" className={styles.textLink}>آماده‌اید شروع کنید؟ <ArrowLeft size={16} /></a>
          </div>
          <div className={styles.faqList}>
            {faqs.map((item, index) => (
              <details className={styles.faqItem} key={item.question} open={index === 0}>
                <summary><span>{item.question}</span><ChevronDown size={18} /></summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className={styles.ctaSection}>
        <div className={styles.container}>
          <div className={styles.ctaPanel}>
            <div className={`${styles.ctaOrb} ${styles.ctaOrbOne}`} aria-hidden="true" />
            <div className={`${styles.ctaOrb} ${styles.ctaOrbTwo}`} aria-hidden="true" />
            <div className={styles.ctaContent}>
              <span className={styles.ctaEyebrow}><Sparkles size={14} /> CONNECTYAR PLUGIN</span>
              <h2>ارتباط‌های خروجی وردپرس را<br /><span>یک‌جا مدیریت کنید.</span></h2>
              <p>مسیرهای مجاز را مشخص کنید، عملکرد سرور واسط را زیر نظر بگیرید و کنترل هر درخواست را در دست داشته باشید.</p>
              <PurchaseLink className={styles.ctaButton}>دریافت افزونه اتصال‌یار</PurchaseLink>
              <small>برای راه‌اندازی، به هاست PHP خارج از ایران جهت اجرای سرور واسط نیاز دارید.</small>
            </div>
            <div className={styles.ctaGraphic} aria-hidden="true">
              <div className={styles.ctaGraphicRing} />
              <span className={styles.ctaGraphicIcon}><PlugZap size={32} /></span>
              <span className={`${styles.ctaGraphicNode} ${styles.ctaGraphicNodeOne}`}><Network size={18} /></span>
              <span className={`${styles.ctaGraphicNode} ${styles.ctaGraphicNodeTwo}`}><Server size={18} /></span>
              <span className={`${styles.ctaGraphicNode} ${styles.ctaGraphicNodeThree}`}><Globe2 size={18} /></span>
              <i className={styles.ctaGraphicPath} />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={`${styles.container} ${styles.footerInner}`}>
          <a href="#home" className={styles.brand}>
            <span className={styles.brandMark}><PlugZap size={21} /></span>
            <span className={styles.brandText}><strong>اتصال‌یار</strong><small>CONNECTYAR PLUGIN</small></span>
          </a>
          <p>مدیریت شفاف و امن ارتباط‌های خروجی وردپرس.</p>
          <a href="#home" className={styles.backTop}>بازگشت به بالا&nbsp;&nbsp; ↑</a>
        </div>
        <div className={styles.footerBottom}><div className={styles.container}><span>© اتصال‌یار</span><span>ساخته‌شده برای مدیریت بهتر وردپرس</span></div></div>
      </footer>
    </main>
  );
}
