import type { ReactNode } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import styles from "./feature.module.css";
import {motion} from "framer-motion";
import {Sparkles} from "lucide-react";

// todo
const purchase_url = 'https://www.rtl-theme.com/'
const screenshots = [
  {
    image: "/bookly-seo/img/screenshots/screenshot-1.JPG",
    title: "صفحه همگام‌سازی در پنل مدیریت",
    subtitle: "در این بخش می‌توانید تنها با یک کلیک، صفحات مربوط به خدمات و کارمندان را ایجاد یا به‌روزرسانی کنید.",
    number: "۰۱",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-2.JPG",
    title: "صفحات خدمات",
    subtitle: "پس از همگام‌سازی، برای هر یک از خدمات تعریف‌شده در افزونه بوکلی، به‌صورت خودکار یک صفحه مجزا ایجاد می‌شود.",
    number: "۰۲",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-3.jpg",
    title: "دسته‌بندی خدمات",
    subtitle: "دسته‌بندی‌های تعریف‌شده در افزونه بوکلی، به‌صورت خودکار ایجاد و به صفحات خدمات مرتبط اختصاص داده می‌شوند. تمام اطلاعات نیز مستقیماً از بوکلی دریافت می‌شوند.",
    number: "۰۳",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-4.jpg",
    title: "صفحات کارمندان",
    subtitle: "برای هر یک از افرادی که در افزونه بوکلی به‌عنوان کارمند یا عضو تیم تعریف کرده‌اید، به‌صورت خودکار یک صفحه اختصاصی ایجاد می‌شود.",
    number: "۰۴",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-5.jpg",
    title: "تنظیمات افزونه",
    subtitle: "در این بخش می‌توانید بخش‌های مختلف افزونه را مطابق با نیاز و سلیقه خود تنظیم و مدیریت کنید.",
    number: "۰۵",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-7.jpg",
    title: "ویرایش صفحات خدمات و کارمندان",
    subtitle: "همانند نوشته‌های وردپرس، می‌توانید عنوان، توضیحات و سایر اطلاعات هر صفحه را به‌راحتی ویرایش کنید. همچنین امکان تنظیم و بهینه‌سازی سئوی هر صفحه با استفاده از افزونه‌های سئوی وردپرس فراهم است.",
    number: "۰۶",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-8.jpg",
    title: "صفحه فهرست خدمات و کارمندان",
    subtitle: "مشتریان در این صفحات می‌توانند به تمام خدمات و کارمندان دسترسی داشته باشند و با استفاده از قابلیت جست‌وجو، خدمت، کارمند یا دسته‌بندی موردنظر خود را به‌سرعت پیدا کنند.",
    number: "۰۷",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-9.jpg",
    title: "نمایش اطلاعات و امکان رزرو سریع خدمت",
    subtitle: "اطلاعات هر خدمت به‌صورت به‌روز در صفحه اختصاصی آن نمایش داده می‌شود. مشتریان نیز می‌توانند به‌سادگی و مستقیماً از همین صفحه، فرایند رزرو را آغاز کنند.",
    number: "۰۸",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-10.jpg",
    title: "صفحه اختصاصی کارمند و خدمات مرتبط",
    subtitle: "در صفحه اختصاصی هر کارمند، اطلاعات او به‌صورت به‌روز نمایش داده می‌شود و مشتریان می‌توانند به‌راحتی از همان صفحه رزرو انجام دهند. همچنین تمام خدمات مرتبط با آن کارمند در انتهای صفحه قابل مشاهده هستند.",
    number: "۰۹",
  },
  {
    image: "/bookly-seo/img/screenshots/screenshot-11.jpg",
    title: "پنجره رزرو خدمت",
    subtitle: "با کلیک روی دکمه رزرو، پنجره‌ای برای انتخاب مراحل و واردکردن اطلاعات موردنیاز باز می‌شود تا مشتری بتواند فرایند رزرو خدمت را به‌سادگی ادامه دهد.",
    number: "۱۰",
  },
];
export const metadata: Metadata = {
  title: "Bookly SEO | ساخت خودکار صفحات سئو برای بوکلی",
  description:
    "برای خدمات، کارمندان و دسته‌بندی‌های Bookly صفحه اختصاصی بسازید؛ با همگام‌سازی اطلاعات، لینک‌سازی داخلی و امکان رزرو مستقیم.",
};

const faNumber = (value: number) => new Intl.NumberFormat("fa-IR").format(value);

type IconName =
  | "calendar"
  | "arrow-left"
  | "arrow-up-left"
  | "check"
  | "refresh"
  | "search"
  | "users"
  | "layers"
  | "tag"
  | "clock"
  | "wallet"
  | "link"
  | "code"
  | "sliders"
  | "zap"
  | "shield"
  | "sparkles"
  | "menu"
  | "chevron-down"
  | "message"
  | "globe"
  | "mouse-pointer"
  | "file"
  | "check-circle";

const iconPaths: Record<IconName, ReactNode> = {
  calendar: <><rect x="3" y="4.5" width="18" height="17" rx="2.5" /><path d="M16 2.5v4M8 2.5v4M3 9.5h18" /></>,
  "arrow-left": <><path d="M19 12H5M12 19l-7-7 7-7" /></>,
  "arrow-up-left": <><path d="M17 7 7 17M7 7h10v10" /></>,
  check: <path d="m5 12 4 4L19 6" />,
  refresh: <><path d="M20 7v5h-5M4 17v-5h5" /><path d="M5.5 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.5-3" /></>,
  search: <><circle cx="10.8" cy="10.8" r="6.8" /><path d="m16 16 4.5 4.5" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" /></>,
  layers: <><path d="m12 3 9 5-9 5-9-5 9-5Z" /><path d="m3 12 9 5 9-5M3 16l9 5 9-5" /></>,
  tag: <><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.2" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  wallet: <><rect x="2.5" y="5" width="19" height="15.5" rx="2.5" /><path d="M2.5 9h19M16 14h2.5" /><path d="M5 5V3.5h14" /></>,
  link: <><path d="M10 13a5 5 0 0 0 7.1 0l2-2a5 5 0 0 0-7.1-7.1l-1.1 1.1" /><path d="M14 11a5 5 0 0 0-7.1 0l-2 2a5 5 0 0 0 7.1 7.1l1.1-1.1" /></>,
  code: <><path d="m8 8-4 4 4 4M16 8l4 4-4 4M14 5l-4 14" /></>,
  sliders: <><path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3" /><path d="M1 14h6M9 8h6M17 16h6" /></>,
  zap: <path d="m13 2-3 8h7l-6 12 2-9H6l7-11Z" />,
  shield: <><path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" /><path d="m9 12 2 2 4-4" /></>,
  sparkles: <><path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3Z" /><path d="m19 15 .9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15ZM5 2l.7 1.8L7.5 4.5l-1.8.7L5 7l-.7-1.8-1.8-.7 1.8-.7L5 2Z" /></>,
  menu: <><path d="M4 6h16M4 12h16M4 18h16" /></>,
  "chevron-down": <path d="m6 9 6 6 6-6" />,
  message: <><path d="M21 11.5a8.4 8.4 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.4 8.4 0 0 1-3.8-.9L3 21l1.9-5.7a8.4 8.4 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.4 8.4 0 0 1 3.8-.9h.5a8.5 8.5 0 0 1 8 8v.5Z" /></>,
  globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></>,
  "mouse-pointer": <path d="m5 3 14 10-7 1-3 7L5 3Z" />,
  file: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6M8 13h8M8 17h8" /></>,
  "check-circle": <><circle cx="12" cy="12" r="9" /><path d="m8 12 2.5 2.5L16 9" /></>,
};

function Icon({ name, className = "h-5 w-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {iconPaths[name]}
    </svg>
  );
}

function SectionHeading({
                          id,
                          eyebrow,
                          title,
                          description,
                          dark = false,
                        }: {
  id?: string;
  eyebrow: string;
  title: ReactNode;
  description: string;
  dark?: boolean;
}) {
  return (
    <div className="mx-auto mb-8 max-w-3xl text-center md:mb-12">
      <div
        dir="ltr"
        className={`mb-6 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-[10px] font-black tracking-[0.14em] ${
          dark
            ? "border-violet-400/20 bg-violet-400/[0.08] text-violet-300"
            : "border-blue-100 bg-blue-50 p  text-blue-700"
        }`}
      >
        <Sparkles size={14}/>
        {eyebrow}
      </div>

      <h2
        id={id}
        className={`text-3xl font-black leading-[1.7] tracking-tight md:text-5xl ${
          dark ? "text-white" : "text-slate-900"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mx-auto mt-5 max-w-3xl text-sm leading-9 md:text-base ${
          dark ? "text-slate-400" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

const features: { icon: IconName; title: string; description: string }[] = [
  {
    icon: "layers",
    title: "صفحه‌سازی با یک کلیک",
    description: "برای هر خدمت، کارمند و دسته‌بندی Bookly یک صفحه مستقل و قابل ویرایش در وردپرس بسازید.",
  },
  {
    icon: "refresh",
    title: "اطلاعات همیشه به‌روز",
    description: "قیمت، مدت زمان و اطلاعات ارائه‌دهندگان از Bookly خوانده می‌شود تا نیاز به ویرایش تکراری کمتر شود.",
  },
  {
    icon: "tag",
    title: "آرشیو اختصاصی دسته‌بندی‌ها",
    description: "دسته‌بندی‌های Bookly را به دسته‌بندی‌های وردپرس با آدرس و صفحه آرشیو اختصاصی تبدیل کنید.",
  },
  {
    icon: "search",
    title: "آماده برای سئوی حرفه‌ای",
    description: "عنوان، توضیحات متا و تنظیمات هر صفحه را با ابزار سئوی دلخواهتان مدیریت کنید.",
  },
  {
    icon: "link",
    title: "ارتباط هوشمند بین صفحات",
    description: "خدمات مرتبط، کارمندان ارائه‌دهنده و دسته‌بندی مربوط را به هم وصل کنید و مسیر کاربر را کوتاه‌تر کنید.",
  },
  {
    icon: "calendar",
    title: "رزرو از داخل صفحه",
    description: "فرم رزرو Bookly را با خدمت یا کارمند متناسب با صفحه نمایش دهید تا کاربر راحت‌تر اقدام کند.",
  },
];

const faqs = [
  {
    question: "آیا برای هر خدمت باید صفحه‌ای را دستی بسازم؟",
    answer: "خیر. افزونه اطلاعات خدمات، کارمندان و دسته‌بندی‌های Bookly را دریافت می‌کند و امکان ساخت گروهی صفحات را در اختیار شما می‌گذارد.",
  },
  {
    question: "اگر قیمت یا مدت زمان یک خدمت تغییر کند چه می‌شود؟",
    answer: "اطلاعات این بخش‌ها از Bookly خوانده می‌شود؛ بنابراین جزئیات نمایش‌داده‌شده در صفحه می‌تواند با اطلاعات به‌روز Bookly هماهنگ بماند.",
  },
  {
    question: "آیا صفحات ساخته‌شده قابل ویرایش هستند؟",
    answer: "بله. صفحات در پیشخوان وردپرس در دسترس هستند و می‌توانید محتوا و تنظیمات اختصاصی هر صفحه را ویرایش کنید.",
  },
  {
    question: "با کدام افزونه‌های سئو سازگار است؟",
    answer: "طبق مشخصات افزونه، با Yoast SEO، Rank Math و All in One SEO سازگار است و تنظیمات سئوی صفحات را می‌توانید با ابزار سئوی اصلی سایت مدیریت کنید.",
  },
  {
    question: "آیا افزونه رتبه سایت را در گوگل تضمین می‌کند؟",
    answer: "خیر؛ هیچ افزونه‌ای نمی‌تواند رتبه یا جایگاه مشخصی در گوگل را تضمین کند. Bookly SEO ساخت صفحات، اطلاعات ساختاریافته و لینک‌سازی داخلی را ساده‌تر می‌کند تا زیرساخت بهتری برای سئو داشته باشید.",
  },
];

function ScreenshotSection() {
  return (
    <section
      id="screenshots"
      aria-labelledby="screenshots-title"
      className="scroll-mt-24 bg-white py-28 md:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <SectionHeading
          id="screenshots-title"
          eyebrow="تصاویری از محیط افزونه"
          title="نگاهی نزدیک به بوکلی سئو"
          description="در این بخش، تصاویری از محیط کاربری و امکانات افزونه جانبی را مشاهده خواهید کرد."
        />

        <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
          {screenshots.map((shot, i) => (

                <div key={shot.number}>
                  {/* Screenshot */}
                  <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-[20px] border border-dashed border-violet-200 bg-[radial-gradient(circle_at_50%_45%,rgba(139,92,246,0.12),transparent_65%)] bg-violet-50/40">
                    <a
                      href={shot.image}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`مشاهده تصویر ${shot.title} در تب جدید`}
                    >
                      <Image src={shot.image} alt={shot.title} fill className='object-contain'/>
                    </a>

                    <span
                      dir="ltr"
                      className="absolute left-5 top-5 flex h-9 w-9 items-center justify-center rounded-xl bg-white text-xs font-black text-violet-500 shadow-sm"
                    >
                    {shot.number}
                  </span>
                  </div>

                  {/* Text below screenshot */}
                  <figcaption className="px-4 pb-5 pt-6">
                    <div className="mb-3 flex items-center gap-3">
                      <span className="h-7 w-1 rounded-full bg-violet-500" />

                      <h3 className="text-lg font-black text-slate-900">
                        {shot.title}
                      </h3>
                    </div>

                    <p className="text-sm leading-8 text-slate-500">
                      {shot.subtitle}
                    </p>
                  </figcaption>
                </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function BooklySeoLandingPage() {
  return (
    <main dir="rtl" lang="fa" className="min-h-screen overflow-hidden bg-white   text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Header */}
      <header className="relative z-20 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 sm:px-8">
          <a href="#home" className="flex items-center gap-3" aria-label="Bookly SEO - صفحه اصلی">
            <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <Icon name="calendar" className="h-6 w-6" />
            </span>
            <span>
              <span className="block text-lg font-black tracking-tight text-slate-950">Bookly <span className="text-blue-600">SEO</span></span>
              <span className="block text-[10px] font-semibold tracking-wide text-slate-400">BOOKLY SEO ADD-ON</span>
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-semibold text-slate-600 lg:flex" aria-label="منوی اصلی">
            <a className="transition hover:text-blue-600" href="#features">امکانات</a>
            <a className="transition hover:text-blue-600" href="#how-it-works">نحوه کار</a>
            <a className="transition hover:text-blue-600" href="#integrations">سازگاری</a>
            <a className="transition hover:text-blue-600" href="#faq">سؤالات متداول</a>
          </nav>

          <a href={purchase_url} className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white shadow-lg shadow-blue-200 transition hover:-translate-y-0.5 hover:bg-blue-700 sm:px-5">
            خرید از راست چین
            <Icon name="arrow-left" className="h-4 w-4" />
          </a>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="relative isolate bg-gradient-to-b from-blue-50/90 via-white to-white">
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full bg-blue-200/30 blur-3xl" />
          <div className="absolute -bottom-48 left-0 h-[30rem] w-[30rem] rounded-full bg-sky-100/70 blur-3xl" />
          <div className="absolute inset-0 opacity-[0.22] [background-image:radial-gradient(#93c5fd_1px,transparent_1px)] [background-size:26px_26px]" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-2 px-5 pb-20 pt-16 sm:px-8 sm:pb-28 sm:pt-24 lg:grid-cols-[0.95fr_1.05fr] lg:gap-2 lg:pt-28">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white/80 px-4 py-2 text-xs font-bold text-blue-700 shadow-sm shadow-blue-100/60">
              <Icon name="sparkles" className="h-4 w-4" />
              افزونه سئو برای Bookly
            </div>
            <h1 className="max-w-2xl text-[2.55rem] font-black leading-[1.42] tracking-tight text-slate-950 sm:text-5xl sm:leading-[1.35] lg:text-[4.2rem]">
              <span className="text-4xl">ایجاد صفحات اختصاصی،</span> <span className="relative whitespace-nowrap text-blue-600">فقط با یک کلیک!</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
              صدها صفحه را دستی نسازید و با هر تغییر قیمت و اطلاعات دیگر، دوباره‌کاری نکنید. برای خدمات، کارمندان و دسته‌بندی‌ها به راحتی صفحه خاص بسازید ؛ با اطلاعاتی که مستقیماً از Bookly دریافت می‌شوند. فقط با یک کلیک!
            </p>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={purchase_url} className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-2xl bg-blue-600 px-7 text-sm font-extrabold text-white shadow-xl shadow-blue-200 transition hover:-translate-y-1 hover:bg-blue-700">
                خرید افزونه از راست چین
                <Icon name="arrow-left" className="h-4 w-4 transition group-hover:-translate-x-1" />
              </a>
              <a href="#start" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-7 text-sm font-bold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50">
                <Icon name="mouse-pointer" className="h-4 w-4 text-blue-600" />
                این افزونه چه کار می‌کند؟
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-slate-500">
              <span className="inline-flex items-center gap-2"><Icon name="check-circle" className="h-4 w-4 text-emerald-500" /> مدیریت از پیشخوان وردپرس</span>
              <span className="inline-flex items-center gap-2"><Icon name="check-circle" className="h-4 w-4 text-emerald-500" /> هماهنگ با اطلاعات بوکلی</span>
            </div>
          </div>

          {/* Product preview */}
          <div className="relative mx-auto w-full max-w-[1000px]">

            {/* Main Image */}
            <Image
              src="/bookly-seo/img/landing/Bookly SEO Plugin.webp"
              alt="Bookly SEO ADD-ON"
              width={1000}
              height={500}
              className="block h-auto w-full"
            />

            {/* Floating Items */}
            <Image
              src="/bookly-seo/img/landing/google-analytics.png"
              alt="Google Analytics"
              width={120}
              height={90}
              className={`absolute left-[40%] top-[15%] z-10 w-16 sm:w-24 ${styles.floatingItem} ${styles.float1}`}
            />

            <Image
              src="/bookly-seo/img/landing/google-search-console.png"
              alt="Google Search Console"
              width={150}
              height={90}
              className={`absolute left-[66%] top-[0%] z-10 w-16 sm:w-30 ${styles.floatingItem} ${styles.float2}`}
            />

            <Image
              src="/bookly-seo/img/landing/google-tag-manager.png"
              alt="Google Tag Manager"
              width={120}
              height={90}
              className={`absolute left-[60%] top-[20%] z-10 w-16 sm:w-24 ${styles.floatingItem} ${styles.float3}`}
            />

            <Image
              src="/bookly-seo/img/landing/yoast.png"
              alt="Yoast SEO"
              width={100}
              height={70}
              className={`absolute left-[67%] top-[100%] z-10 w-14 sm:w-20 ${styles.floatingItem} ${styles.float4}`}
            />

            <Image
              src="/bookly-seo/img/landing/all-in-one-seo.png"
              alt="All in One SEO"
              width={90}
              height={40}
              className={`absolute left-[50%] top-[100%] z-10 w-14 sm:w-20 ${styles.floatingItem} ${styles.float5}`}
            />

            <Image
              src="/bookly-seo/img/landing/google.png"
              alt="Google"
              width={120}
              height={90}
              className={`absolute left-[87%] top-[0%] z-10 w-16 sm:w-24 ${styles.floatingItem} ${styles.float6}`}
            />

            <Image
              src="/bookly-seo/img/landing/done.png"
              alt="Done"
              width={45}
              height={45}
              className={`absolute left-[76%] top-[82%] z-10 w-8 sm:w-11 ${styles.floatingItem} ${styles.float7}`}
            />

          </div>
          </div>

      </section>

      {/* Pain points */}
      <section id="start" className="border-y border-slate-100 bg-slate-50/80 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="مشکل آشناست؟"
            title="رزرو آنلاین دارید؛ اما صفحات قابل جستجو چطور؟"
            description="افزونه Bookly فرایند رزرو را ساده می‌کند؛ Bookly SEO کمک می‌کند ارائه‌دهندگان، خدمات و دسته‌بندی‌های شما هم صفحه‌ای مستقل برای معرفی و دیده‌شدن در موتورهای جستجو داشته باشند."
          />
          <div className="grid gap-4 md:grid-cols-3">
            {[
              { icon: "file" as const, title: "ساخت دستی صفحه‌ها وقت‌گیر است", text: "برای هر خدمت، کارمند و دسته‌بندی باید صفحه بسازید، اطلاعات وارد کنید و ارتباط بین آن‌ها را تنظیم کنید." },
              { icon: "refresh" as const, title: "اطلاعات به‌سرعت قدیمی می‌شوند", text: "با تغییر قیمت، زمان یا ارائه‌دهنده، دوباره باید سراغ چندین صفحه بروید و آن‌ها را اصلاح کنید." },
              { icon: "search" as const, title: "همه‌چیز در یک صفحه رزرو خلاصه می‌شود", text: "کاربر ممکن است نتواند با جستجو برای یک خدمت مشخص یا نام یک متخصص، صفحه‌ای مستقل در سایت شما پیدا کند." },
            ].map((item, index) => (
              <article key={item.title} className="group rounded-3xl border border-slate-200/80 bg-white p-7 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white"><Icon name={item.icon} className="h-5 w-5" /></span>
                <span className="mb-3 block text-xs font-black text-blue-500">۰{faNumber(index + 1)}</span>
                <h3 className="text-lg font-black text-slate-900">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
              </article>
            ))}
          </div>
          <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-3xl bg-blue-600 px-7 py-6 text-white sm:flex-row sm:px-9">
            <div className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-white/15"><Icon name="zap" className="h-6 w-6" /></span>
              <div><p className="font-black">وقتتان را صرف مدیریت صفحه‌ها نکنید.</p><p className="mt-1 text-sm text-blue-100">ساخت و هماهنگ‌سازی را به افزونه جانبی Bookly SEO بسپارید.</p></div>
            </div>
            <a href="#features" className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-extrabold text-blue-700 transition hover:bg-blue-50">راهکار را ببینید <Icon name="arrow-left" className="h-4 w-4" /></a>
          </div>
        </div>
      </section>

      <ScreenshotSection />
      {/* Features */}
      <section id="features" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="همه‌چیز برای صفحات بهتر"
            title="از ساخت صفحه تا مسیر رزرو؛ یک جریان یکپارچه"
            description="Bookly SEO اطلاعات افزونه بوکلی را به صفحات وردپرسی قابل مدیریت تبدیل می‌کند و ابزارهای لازم برای معرفی بهتر خدمات را کنار هم قرار می‌دهد."
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <article key={feature.title} className="group rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_8px_35px_-25px_rgba(15,23,42,0.22)] transition hover:-translate-y-1 hover:border-blue-100 hover:shadow-[0_20px_55px_-28px_rgba(37,99,235,0.28)]">
                <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:scale-105 group-hover:bg-blue-600 group-hover:text-white"><Icon name={feature.icon} className="h-5 w-5" /></span>
                <h3 className="text-lg font-black text-slate-900">{feature.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
                <div className="mt-6 h-px w-full bg-gradient-to-l from-blue-100 via-slate-100 to-transparent" />
                {/*<span className="mt-4 inline-flex items-center gap-2 text-xs font-bold text-blue-600">جزئی از جریان خودکار <Icon name="arrow-left" className="h-3.5 w-3.5" /></span>*/}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Sync / content freshness */}
      <section className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24">
        <div className="absolute -right-28 top-0 h-80 w-80 rounded-full bg-blue-600/25 blur-3xl" />
        <div className="absolute -bottom-40 left-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-bold text-blue-200"><Icon name="refresh" className="h-4 w-4" /> هماهنگی اطلاعات با افزونه بوکلی</span>
            <h2 className="text-3xl font-black leading-[1.5] tracking-tight sm:text-4xl">تغییر در اطلاعات بوکلی؛ نمایش اطلاعات تازه در صفحه‌ها</h2>
            <p className="mt-5 max-w-xl text-sm leading-8 text-slate-300 sm:text-base">
              دیگر لازم نیست قیمت یا مدت زمان هر خدمت را در چند جای سایت اصلاح کنید. صفحه اختصاصی اطلاعات موردنیاز را از افزونه بوکلی می‌گیرد؛ حتی وقتی قیمت یک خدمت برای کارمندان مختلف متفاوت باشد.
            </p>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {["نمایش قیمت و مدت زمان خدمت", "قیمت متفاوت برای هر کارمند", "نمایش عبارت «از ...» در قیمت‌های متغیر", "نمایش فهرست ارائه‌دهندگان خدمت", "نمایش خدمات مرتبط در هر صفحه", "نمایش دکمه رزرو چسبان در نسخه موبایل"].map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm font-semibold text-slate-200"><span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-300"><Icon name="check" className="h-3 w-3" /></span>{item}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-5 shadow-2xl shadow-black/20 backdrop-blur sm:p-7">
            <div className="flex items-center justify-between border-b border-white/10 pb-5">
              <div><p className="text-xs font-medium text-slate-400">نمونه نمایش اطلاعات یک خدمت در هر صفحه</p><h3 className="mt-1 text-lg font-black">کادر رزرو سریع و به‌روز در تمام صفحات خدمات</h3></div>
              <span className="rounded-xl bg-emerald-400/10 px-3 py-2 text-xs font-bold text-emerald-300">دریافت از بوکلی</span>
            </div>
            <div className="mt-5 rounded-2xl bg-white p-5 text-slate-900">
              <Image
                src="/bookly-seo/img/landing/bookly-seo-add-on-screen-1.webp"
                alt="Yoast SEO"
                width={1000}
                height={70}
              />
            </div>
            <p className="mt-4 text-center text-[10px] leading-5 text-slate-400">این بخش صرفاً پیش‌نمایشی از نحوه نمایش اطلاعات یک خدمت در هر هر صفحه است.</p>
          </div>
        </div>
      </section>

      {/* SEO toolkit */}
      <section id="integrations" className="scroll-mt-24 bg-blue-50/60 py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.85fr] lg:gap-20">
            <div>
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-bold text-blue-700"><Icon name="search" className="h-4 w-4" /> کنترل سئوی هر صفحه</span>
              <h2 className="text-3xl font-black leading-[1.5] tracking-tight text-slate-950 sm:text-4xl">ساخت خودکار صفحات، با آزادی کامل برای بهینه‌سازی</h2>
              <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">
                خودکارسازی به معنی محدود شدن شما نیست. صفحه‌های ساخته‌شده مثل سایر محتوای وردپرس قابل ویرایش‌اند؛ برای هرکدام عنوان، توضیحات و محتوای اختصاصی تنظیم کنید و مدیریت سئو را با افزونه اصلی سایتتان ادامه دهید.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-2">
                {["ویرایش عنوان و محتوای صفحه", "تعیین توضیحات متا", "تنظیم سئوی اختصاصی دسته‌بندی", "مدیریت canonical و نقشه سایت از طریق افزونه سئو", "داده ساختاریافته Service و Person", "پیوندهای داخلی بین صفحات مرتبط"].map((item) => (
                  <div key={item} className="flex items-start gap-3 rounded-xl border border-blue-100/80 bg-white/80 p-3.5 text-sm font-semibold text-slate-700"><Icon name="check-circle" className="mt-0.5 h-4 w-4 shrink-0 text-blue-600" />{item}</div>
                ))}
              </div>
            </div>
            <div className="rounded-[2rem] border border-blue-100 bg-white p-6 shadow-[0_25px_70px_-35px_rgba(37,99,235,0.3)] sm:p-8">
              <div className="flex items-center justify-between border-b border-slate-100 pb-5">
                <div><p className="text-xs font-semibold text-slate-400">تنظیمات نمونه صفحه</p><h3 className="mt-1 text-lg font-black">سئوی صفحه خدمت</h3></div>
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon name="sliders" className="h-5 w-5" /></span>
              </div>
              <div className="mt-5 space-y-4 relative">
                {/* Main Image */}
                <Image
                  src="/bookly-seo/img/landing/seo.webp"
                  alt="Bookly SEO ADD-ON"
                  width={250}
                  height={500}
                  className="block h-auto mx-auto"
                />

                {/* Floating Items */}

                <Image
                  src="/bookly-seo/img/landing/yoast.png"
                  alt="Yoast SEO"
                  width={120}
                  height={70}
                  className={`absolute left-[0%] top-[20%] z-10 w-14 sm:w-24 ${styles.floatingItem} ${styles.float4}`}
                />

                <Image
                  src="/bookly-seo/img/landing/all-in-one-seo.png"
                  alt="All in One SEO"
                  width={90}
                  height={40}
                  className={`absolute left-[10%] top-[100%] z-10 w-14 sm:w-20 ${styles.floatingItem} ${styles.float5}`}
                />

                <Image
                  src="/bookly-seo/img/landing/google.png"
                  alt="Google"
                  width={120}
                  height={90}
                  className={`absolute left-[80%] top-[0%] z-10 w-16 sm:w-24 ${styles.floatingItem} ${styles.float6}`}
                />
              </div>
              <div className="mt-6 rounded-xl bg-blue-50 p-4"><div className="flex items-center gap-2 text-xs font-extrabold text-blue-800"><Icon name="shield" className="h-4 w-4" /> کنترل در دست شماست</div><p className="mt-2 text-xs leading-6 text-blue-700/80">تنظیمات سئوی هر صفحه را مطابق با افزونه سئویی که استفاده می‌کنید، انجام دهید.</p></div>
            </div>
          </div>

          <div className="mt-16 rounded-3xl border border-blue-100 bg-white px-6 py-8 text-center shadow-sm sm:px-10">
            <p className="text-sm font-extrabold text-slate-800">سازگار با ابزارهای محبوب سئو</p>
            <p className="mt-2 text-xs text-slate-500">تنظیمات سئوی صفحات را با انواع افزونه اصلی سایت خود مدیریت کنید.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              {[, "...", "Yoast SEO", "Rank Math", "All in One SEO"].map((name) => <span key={name} className="rounded-xl border border-slate-200 bg-blue-50 px-5 py-3 text-sm font-black text-blue-700">{name}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="شروعی ساده" title="از اطلاعات Bookly تا صفحه آماده انتشار، در سه قدم" description="فرایند را یک‌بار راه‌اندازی کنید و مدیریت صفحه‌های خدمات و کارمندان را از پیشخوان وردپرس ادامه دهید." />
          <div className="relative grid gap-8 md:grid-cols-3 md:gap-6">
            <div className="absolute right-[16.5%] left-[16.5%] top-8 hidden h-px border-t-2 border-dashed border-blue-100 md:block" />
            {[
              { num: "۱", icon: "calendar" as const, title: "اتصال به اطلاعات Bookly", text: "خدمات، کارمندان و دسته‌بندی‌های موجود در Bookly منبع اطلاعات صفحات شما هستند." },
              { num: "۲", icon: "zap" as const, title: "همگام‌سازی با یک کلیک", text: "صفحات اختصاصی و دسته‌بندی‌های وردپرس را به‌صورت گروهی ایجاد و مدیریت کنید." },
              { num: "۳", icon: "search" as const, title: "ویرایش و بهینه‌سازی", text: "محتوا و تنظیمات سئو را تکمیل کنید و امکان رزرو مستقیم را در صفحه‌ها قرار دهید." },
            ].map((step) => (
              <article key={step.num} className="relative rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-[0_10px_40px_-30px_rgba(15,23,42,0.25)]">
                <div className="relative z-10 mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border-4 border-white bg-blue-600 text-white shadow-lg shadow-blue-200"><Icon name={step.icon} className="h-6 w-6" /></div>
                <span className="mt-5 inline-block rounded-full bg-blue-50 px-3 py-1 text-[10px] font-black text-blue-700">قدم {step.num}</span>
                <h3 className="mt-3 text-lg font-black text-slate-900">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">{step.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Structured data */}
      <section className="bg-slate-50 py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <div>
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-bold text-blue-700"><Icon name="code" className="h-4 w-4" /> داده‌های ساختاریافته</span>
            <h2 className="text-3xl font-black leading-[1.5] tracking-tight text-slate-950 sm:text-4xl">اطلاعات خدمات و متخصصان را برای موتورهای جستجو شفاف‌تر کنید</h2>
            <p className="mt-5 text-sm leading-8 text-slate-600 sm:text-base">Bookly SEO برای صفحات خدمات و کارمندان داده‌های ساختاریافته JSON-LD تولید می‌کند تا نوع محتوا و ارتباط میان خدمت، قیمت و ارائه‌دهنده روشن‌تر باشد.</p>
          </div>
          <div>

            <Image
              src="/bookly-seo/img/landing/schema-google.webp"
              alt="بوکلی سئو افزونه جانبی"
              width={1000}
              height={90}
            />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-slate-200 bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600"><Icon name="tag" className="h-5 w-5" /></span>
                <h3 className="mt-5 text-lg font-black">Service و Offer</h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">برای معرفی خدمت، همراه با اطلاعات قیمت، واحد پول و مدت زمان در صفحات گوگل.</p>
              </div>
              <div className="rounded-3xl border border-slate-200 bg-white p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600"><Icon name="users" className="h-5 w-5" /></span>
                <h3 className="mt-5 text-lg font-black">Person</h3>
                <p className="mt-2 text-sm leading-7 text-slate-500">برای صفحه اختصاصی کارمند و نمایش ارتباط او با خدمات قابل ارائه.</p>
              </div>
              <p className="sm:col-span-2 rounded-2xl border border-amber-100 bg-amber-50 px-5 py-4 text-xs leading-6 text-amber-800"><strong>نکته مهم:</strong> داده ساختاریافته به موتور جستجو کمک می‌کند محتوا را بهتر تفسیر کند؛ اما نمایش نتیجه غنی یا رتبه بهتر در گوگل تضمین‌شده نیست.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="scroll-mt-24 py-20 sm:py-28">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <SectionHeading eyebrow="پاسخ پرسش‌ها" title="قبل از شروع، این‌ها را بدانید" description="پاسخ چند سؤال رایج درباره ساخت صفحات و هماهنگی اطلاعات Bookly SEO." />
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <details key={faq.question} className="group rounded-2xl border border-slate-200 bg-white p-5 open:border-blue-200 open:bg-blue-50/40 sm:p-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-extrabold text-slate-800 marker:content-none sm:text-base">
                  <span className="flex items-center gap-3"><span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-xs font-black text-blue-700">۰{faNumber(index + 1)}</span>{faq.question}</span>
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-500 transition group-open:rotate-180 group-open:bg-blue-100 group-open:text-blue-700"><Icon name="chevron-down" className="h-4 w-4" /></span>
                </summary>
                <p className="pr-11 pt-4 text-sm leading-7 text-slate-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="get-started" className="scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-gradient-to-br from-blue-700 via-blue-600 to-indigo-600 px-7 py-14 text-center text-white shadow-2xl shadow-blue-200/70 sm:px-12 sm:py-20">
          <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full border-[40px] border-white/5" />
          <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full border-[50px] border-white/5" />
          <div className="relative mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold text-blue-50"><Icon name="sparkles" className="h-4 w-4" /> Bookly SEO Add-on</span>
            <h2 className="mt-6 text-3xl font-black leading-[1.5] sm:text-4xl">برای هر خدمت، یک مسیر روشن تا رزرو بسازید.</h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-blue-100 sm:text-base">صفحه‌سازی دستی و به‌روزرسانی‌های تکراری را کنار بگذارید. خدمات، کارمندان و دسته‌بندی‌های Bookly را به صفحات قابل مدیریت و آماده بهینه‌سازی تبدیل کنید.</p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#features" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl bg-white px-7 text-sm font-extrabold text-blue-700 transition hover:-translate-y-0.5 hover:bg-blue-50">مرور امکانات افزونه <Icon name="arrow-left" className="h-4 w-4" /></a>
              <a href="#faq" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-2xl border border-white/25 bg-white/10 px-7 text-sm font-bold text-white transition hover:bg-white/15"><Icon name="message" className="h-4 w-4" /> سؤالات متداول</a>
            </div>
            <p className="mt-6 text-[11px] text-blue-200">بدون وعده رتبه تضمینی؛ با تمرکز بر ساختار بهتر، اطلاعات دقیق‌تر و تجربه رزرو ساده‌تر.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:px-8 md:flex-row md:text-right">
          <a href="#home" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white"><Icon name="calendar" className="h-5 w-5" /></span>
            <span className="text-sm font-black text-slate-900">Bookly <span className="text-blue-600">SEO</span></span>
          </a>
          <p className="text-xs leading-6 text-slate-400">افزونه سئو بوکلی؛ راهی ساده‌تر برای ساخت و مدیریت صفحات خدمات و کارمندان.</p>
          <a href="#home" className="text-xs font-bold text-blue-600 transition hover:text-blue-800">بازگشت به بالا ↑</a>
        </div>
      </footer>
    </main>
  );
}
