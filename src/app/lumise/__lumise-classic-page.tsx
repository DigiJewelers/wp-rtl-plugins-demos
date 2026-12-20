'use client';

import {ReactNode, useState} from 'react';

import {LucideIcon, Sparkles} from "lucide-react";
import {ArrowUpLeft, Info, LayoutDashboard, Palette, Store} from "lucide-react";

import {motion, useReducedMotion} from "framer-motion";

import {type DemoId, DEMOS} from "./content";
import Image from "next/image";

// ---------------------------------------------------------------------------
// داده‌ها
// ---------------------------------------------------------------------------

const DEMO_ICONS: Record<DemoId, LucideIcon> = {
  editor: Palette,
  admin: LayoutDashboard,
  store: Store,
};
const ASSETS = {
  hero: '/lumise/img/landing/scre.JPG',
  products: 'https://lumise.com/wp-content/themes/lumise/assets/img/classic/product.jpg',
  devices: 'https://lumise.com/wp-content/themes/lumise/assets/img/classic/apple-decives.jpg',
  print: 'https://lumise.com/wp-content/themes/lumise/assets/img/classic/export.jpg',
};

const screenshots = [
  {
    image: "/lumise/img/screenshots/screenshot-1.webp",
    title: "محیط اصلی طراحی",
    subtitle: "مشتریان می‌توانند طرح دلخواه خود را برای محصولات ایجاد و سفارش‌گذاری کنند.",
    number: "۰۱",
  },
  {
    image: "/lumise/img/screenshots/screenshot-2.webp",
    title: "تنوع فونت‌ها",
    subtitle: "امکان افزودن متن، انتخاب فونت و ویرایش نوشته‌ها در طرح دلخواه.",
    number: "۰۲",
  },
  {
    image: "/lumise/img/screenshots/screenshot-3.webp",
    title: "سبد خرید محصولات سفارشی",
    subtitle: "مشاهده محصول طراحی‌شده و افزودن آن به سبد خرید برای تکمیل سفارش.",
    number: "۰۳",
  },
  {
    image: "/lumise/img/screenshots/screenshot-4.webp",
    title: "استیکرها و ابزار طراحی",
    subtitle: "استفاده از استیکرهای آماده یا بارگذاری تصاویر دلخواه برای طراحی.",
    number: "۰۴",
  },
  {
    image: "/lumise/img/screenshots/screenshot-5.webp",
    title: "داشبورد مدیریت",
    subtitle: "نمایش آمار سفارش‌ها، استیکرها و اطلاعات کلی فروشگاه در یک نگاه.",
    number: "۰۵",
  },
  {
    image: "/lumise/img/screenshots/screenshot-6.webp",
    title: "تنظیمات و مدیریت",
    subtitle: "مدیریت و شخصی‌سازی تنظیمات ویرایشگر، زبان‌ها، فونت‌ها و سایر امکانات.",
    number: "۰۶",
  },
  {
    image: "/lumise/img/screenshots/screenshot-7.webp",
    title: "مدیریت استیکرها",
    subtitle: "افزودن و مدیریت استیکرهای رایگان و پولی برای استفاده مشتریان.",
    number: "۰۷",
  },
  {
    image: "/lumise/img/screenshots/screenshot-9.webp",
    title: "محصولات پایه",
    subtitle: "تعریف محصولات مختلف با قابلیت‌ها و ویژگی‌های اختصاصی برای سفارشی‌سازی.",
    number: "۰۸",
  },
  {
    image: "/lumise/img/screenshots/screenshot-10.webp",
    title: "ساخت تمپلیت‌های آماده",
    subtitle: "ایجاد طرح‌های آماده با ترکیب چند آیتم برای استفاده سریع مشتریان.",
    number: "۰۹",
  },
  {
    image: "/lumise/img/screenshots/screenshot-11.webp",
    title: "دکمه سفارشی‌سازی محصول",
    subtitle: "ورود مستقیم مشتری به ویرایشگر از طریق دکمه سفارشی‌سازی در صفحه محصول.",
    number: "۱۰",
  },
];
const reviews = [
  {
    quote:
      'این افزونه واقعاً با فکر و توجه به تجربه کاربری طراحی شده است. بیشتر نیازهای من را پوشش داد و تیم پشتیبانی هم سریع، پاسخ‌گو و بسیار کمک‌کننده بود.',
    author: 'مشتری ۱',
  },
  {
    quote:
      'پشتیبانی عالی و پاسخ‌گویی بسیار سریع. تیمی دوستانه هستند و وقتی اشتباهی می‌کنم، مرحله‌به‌مرحله راهنمایی‌ام می‌کنند. به همه کسانی که کسب‌وکارشان را شروع می‌کنند پیشنهادش می‌کنم.',
    author: 'مشتری ۲',
  },
  {
    quote:
      'رابط کاربری شفاف و ساختار بسیار ساده‌ای دارد. ابزارهای زیادی مثل کانوا را امتحان کردم، اما این یکی برای من بهترین بود. قیمت مناسب و پشتیبانی فوق‌العاده‌ای هم دارد.',
    author: 'مشتری ۳',
  },
  {
    quote:
      'تیم بسیار حرفه‌ای و پشتیبانی سریع و عالی. بابت تمام تلاش‌ها از آن‌ها ممنونم. از نظر طراحی، سهولت استفاده، پشتیبانی و انعطاف‌پذیری یک محصول ده از ده است.',
    author: 'مشتری ۴',
  },
  {
    quote:
      'از توسعه‌دهندگان لومیس ممنونم. امکانات بسیار کامل و رابط کاربری فوق‌العاده است. کار با آن در مقایسه با افزونه‌های ویرایش دیگری که امتحان کرده‌ام بسیار راحت‌تر است.',
    author: 'مشتری ۵',
  },
  {
    quote:
      'دقیقاً همان ابزاری بود که برای وب‌سایت لباس سفارشی‌ام دنبالش می‌گشتم. تیم پشتیبانی سریع و خوش‌برخورد است. بابت این محصول عالی متشکرم.',
    author: 'مشتری ۶',
  },
];


function ArrowIcon({left = false}: { left?: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      className={`h-4 w-4 ${left ? 'rotate-180' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14M13 6l6 6-6 6"/>
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-5 w-5 shrink-0 text-[#12bfae]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 10 4 4 8-8"/>
    </svg>
  );
}

function PrimaryButton({
                         href,
                         children,
                         outline = false,
                       }: {
  href: string;
  children: ReactNode;
  outline?: boolean;
}) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 ${
        outline
          ? 'border border-slate-300 bg-white text-slate-800 hover:border-[#11bfae] hover:text-[#079f92]'
          : 'bg-[#16bfae] text-white shadow-[0_12px_30px_rgba(22,191,174,.22)] hover:bg-[#0da998]'
      }`}
    >
      {children}
      <ArrowIcon left/>
    </a>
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
            : "border-violet-200 bg-violet-50 text-violet-700"
        }`}
      >
        <Sparkles size={14}/>
        {eyebrow}
      </div>

      <h2
        id={id}
        className={`text-3xl font-black leading-[1.7] tracking-tight md:text-6xl ${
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

function StarRating({small = false}: { small?: boolean }) {
  return (
    <div
      className={`flex items-center gap-0.5 text-[#ffb629] ${small ? 'text-sm' : 'text-lg'}`}
      aria-label="امتیاز پنج از پنج"
    >
      {Array.from({length: 5}).map((_, index) => (
        <span key={index}>★</span>
      ))}
    </div>
  );
}

function FeatureRow({
                      number,
                      title,
                      description,
                      image,
                      imageAlt,
                      bullets,
                      reverse = false,
                      extra,
                    }: {
  number: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  bullets?: string[];
  reverse?: boolean;
  extra?: ReactNode;
}) {
  return (
    <div
      className={`grid items-center gap-10 lg:grid-cols-2 lg:gap-20 ${
        reverse ? 'lg:[&>div:first-child]:order-2' : ''
      }`}
    >
      <div>
        <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e8faf7] text-sm font-extrabold text-[#079f92]">
          {number}
        </div>
        <h3 className="text-2xl font-extrabold leading-[1.55] text-slate-950 sm:text-3xl">
          {title}
        </h3>
        <p className="mt-5 text-base leading-8 text-slate-500">{description}</p>
        {bullets && (
          <ul className="mt-6 grid gap-3">
            {bullets.map((item) => (
              <li key={item}
                  className="flex items-center gap-3 text-sm font-medium text-slate-700">
                <CheckIcon/>
                {item}
              </li>
            ))}
          </ul>
        )}
        {extra && <div className="mt-7">{extra}</div>}
      </div>
      <div className="relative">
        <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#dff9f4] via-[#f2fbfa] to-[#f7f8fb] blur-2xl"/>
        <div className="relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-2 shadow-[0_25px_70px_rgba(15,35,55,.10)]">
          <img
            src={image}
            alt={imageAlt}
            loading="lazy"
            className="h-auto w-full rounded-[1.35rem] object-contain"
          />
        </div>
      </div>
    </div>
  );
}

function ReviewCard({quote, author}: { quote: string; author: string }) {
  return (
    <article className="flex h-full flex-col rounded-3xl border border-slate-100 bg-white p-7 shadow-[0_12px_45px_rgba(15,35,55,.045)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_55px_rgba(15,35,55,.09)]">
      <StarRating small/>
      <p className="mt-5 flex-1 text-sm leading-8 text-slate-600">«{quote}»</p>
      <div className="mt-7 flex items-center gap-3 border-t border-slate-100 pt-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e8faf7] text-sm font-extrabold text-[#079f92]">
          {author.slice(0, 1).toUpperCase()}
        </div>
        <div>
          <div className="text-sm font-bold text-slate-900"
               dir="rtl">
            {author}
          </div>
          <div className="mt-1 text-xs text-slate-400">مشتری لومیس</div>
        </div>
      </div>
    </article>
  );
}

function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pageLinks = [
    ['امکانات', '#features'],
    ['طرح‌ها و فایل‌ها', '#designs'],
    ['نحوه کار', '#workflow'],
    ['نظرات مشتریان', '#reviews'],
    ['ارتباط با ما', '#contact'],
  ];

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
        <a href="#home"
           className="flex items-center gap-2.5"
           aria-label="لومیس، صفحه اصلی">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16bfae] text-xl font-black text-white shadow-lg shadow-teal-100">
            ل
          </span>
          <span className="text-2xl font-black text-slate-900">لومیس</span>
        </a>

        <nav className="hidden items-center gap-7 lg:flex"
             aria-label="منوی اصلی">
          {pageLinks.map(([label, href]) => (
            <a key={label}
               href={href}
               className="text-sm font-semibold text-slate-600 transition hover:text-[#079f92]">
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href="https://lumise.com/classic/"
            className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[#16bfae] hover:text-[#079f92]"
          >
            خرید افزونه
          </a>
          <a
            href="https://demo.lumise.com/classic/"
            className="inline-flex items-center gap-2 rounded-full bg-[#16bfae] px-5 py-3 text-sm font-bold text-white shadow-lg shadow-teal-100 transition hover:-translate-y-0.5 hover:bg-[#0da998]"
          >
            مشاهده دمو <ArrowIcon left/>
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 lg:hidden"
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-5 py-4 shadow-xl lg:hidden">
          <div className="mx-auto grid max-w-7xl gap-1">
            {pageLinks.map(([label, href]) => (
              <a
                key={label}
                onClick={() => setMenuOpen(false)}
                href={href}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
              >
                {label}
              </a>
            ))}
            <a
              href="https://lumise.com/classic/"
              className="mt-2 rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-bold text-slate-700"
            >
              خرید افزونه
            </a>
            <a
              href="https://demo.lumise.com/classic/"
              className="rounded-full bg-[#16bfae] px-5 py-3 text-center text-sm font-bold text-white"
            >
              مشاهده دمو
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

function AppFooter() {
  return (
    <footer id="contact"
            className="bg-[#111d2a] text-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-20">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#home"
             className="inline-flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#16bfae] text-xl font-black text-white">ل</span>
            <span className="text-2xl font-black">لومیس</span>
          </a>
          <p className="mt-6 max-w-xs text-sm leading-8 text-slate-400">
            ابزار طراحی آنلاین محصول برای فروشگاه‌هایی که می‌خواهند محصولات سفارشی و چاپی بفروشند.
          </p>
          <div className="mt-6 flex items-center gap-2 text-xs text-slate-400">
            <span className="text-[#16bfae]">●</span> طراحی، شخصی‌سازی و آماده‌سازی برای چاپ
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-extrabold">دسترسی سریع</h3>
          <div className="grid gap-3 text-sm text-slate-400">
            <a href="#features"
               className="transition hover:text-[#62dccc]">امکانات لومیس</a>
            <a href="#designs"
               className="transition hover:text-[#62dccc]">طرح‌ها و فایل‌های آماده</a>
            <a href="#workflow"
               className="transition hover:text-[#62dccc]">نحوه کار</a>
            <a href="#reviews"
               className="transition hover:text-[#62dccc]">نظرات مشتریان</a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-extrabold">شروع کار</h3>
          <div className="grid gap-3 text-sm text-slate-400">
            <a href="#home"
               className="transition hover:text-[#62dccc]">معرفی لومیس</a>
            <a href="#features"
               className="transition hover:text-[#62dccc]">امکانات و قابلیت‌ها</a>
            <a href="#contact"
               className="transition hover:text-[#62dccc]">ارتباط با ما</a>
            <a href="https://demo.lumise.com/classic/"
               className="transition hover:text-[#62dccc]">مشاهده دمو</a>
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-extrabold">آماده شروع هستید؟</h3>
          <p className="text-sm leading-8 text-slate-400">
            دمو را ببینید یا افزونه لومیس را تهیه کنید و امکان طراحی محصول را به فروشگاهتان اضافه کنید.
          </p>
          <div className="mt-5 grid gap-3">
            <a href="https://lumise.com/classic/"
               className="inline-flex items-center gap-2 text-sm font-bold text-[#62dccc] hover:text-white">
              خرید افزونه <ArrowIcon left/>
            </a>
            <a href="https://demo.lumise.com/classic/"
               className="inline-flex items-center gap-2 text-sm font-bold text-[#62dccc] hover:text-white">
              مشاهده دمو <ArrowIcon left/>
            </a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© ۲۰۲۶ لومیس. تمامی حقوق محفوظ است.</span>
          <a href="#home"
             className="transition hover:text-white">بازگشت به بالای صفحه</a>
        </div>
      </div>
    </footer>
  );
}

const prettyUrl = (href: string) =>
  href.replace(/^https?:\/\//, "").replace(/\/$/, "");

const Accent = ({children}: { children: ReactNode }) => (
  <span className="bg-gradient-to-l from-violet-600 via-fuchsia-500 to-violet-600 bg-clip-text text-transparent">
    {children}
  </span>
);
function Reveal({
                  children,
                  delay = 0,
                  className = "",
                }: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : {opacity: 0, y: 28}}
      whileInView={{opacity: 1, y: 0}}
      viewport={{once: true, amount: 0.12}}
      transition={{duration: 0.7, delay, ease: [0.22, 1, 0.36, 1]}}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ---------------------------------------------------------------------------
// معرفی دموهای نسخه اصلی
// ---------------------------------------------------------------------------

function DemosSection() {
  return (
    <section
      id="demos"
      aria-labelledby="demos-title"
      className="relative scroll-mt-24 overflow-hidden bg-gradient-to-b from-violet-50/60 via-white to-white py-14 md:py-16"
    >
      <div className="relative mx-auto max-w-7xl px-5 lg:px-8">

        <SectionHeading
          id="demos-title"
          eyebrow="دموهای نسخه اصلی"
          title={
            <>
              دموی <Accent>نسخه آنلاین</Accent> را ببینید
            </>
          }
          description="دموهای زیر مربوط به نسخه اصلی و انگلیسی افزونه لومیس هستند. شما می‌توانید به‌راحتی وارد این دموها شوید و پیش از خرید، با محیط کلی، امکانات و تجربه کاربری افزونه آشنا شوید."
        />

        {/* Compact notice */}
        <div
          className="mx-auto mt-5 mb-7 flex max-w-3xl items-start gap-3 rounded-2xl border border-violet-100 bg-violet-50/70 p-4">
          <Info
            size={19}
            className="mt-0.5 shrink-0 text-violet-600"
          />

          <p className="text-xs leading-7 text-slate-600 sm:text-sm">
            <strong className="text-violet-900">توجه:</strong>{" "}
            دموها انگلیسی هستند؛ اما نسخه ارائه‌شده به شما کاملاً
            <span className="font-bold text-violet-700">
          {" "}فارسی، راست‌چین و با فونت فارسی
        </span>
            {" "}خواهد بود.
          </p>
        </div>

        {/* Demo cards */}
        <div className="grid gap-4 md:grid-cols-3">
          {DEMOS.map((demo, i) => {
            const Icon = DEMO_ICONS[demo.id];

            return (
              <Reveal key={demo.id}
                      delay={i * 0.06}>
                <motion.a
                  href={demo.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{y: -4}}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-violet-100 bg-white shadow-sm transition-all duration-300 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-100/60"
                >
                  {/* Browser bar */}
                  <div
                    dir="ltr"
                    className="flex items-center gap-2 border-b border-slate-100 bg-slate-50/80 px-3 py-2"
                  >
                <span className="flex gap-1">
                  <span className="h-2 w-2 rounded-full bg-rose-300"/>
                  <span className="h-2 w-2 rounded-full bg-amber-300"/>
                  <span className="h-2 w-2 rounded-full bg-emerald-300"/>
                </span>

                    <span className="truncate rounded-md bg-white px-2 py-1 text-[10px] text-slate-400">
                  {prettyUrl(demo.href)}
                </span>
                  </div>

                  <div className="flex flex-1 flex-col p-5">
                    <div className="mb-4 flex items-center justify-between">
                  <span
                    className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-50 text-violet-600 transition-colors group-hover:bg-violet-600 group-hover:text-white">
                    <Icon size={22}/>
                  </span>

                      <span
                        dir="ltr"
                        className="rounded-full bg-slate-50 px-2.5 py-1 text-[9px] font-bold tracking-wider text-slate-500"
                      >
                    ORIGINAL · EN
                  </span>
                    </div>

                    <h3 className="text-base font-black text-slate-900">
                      {demo.title}
                    </h3>

                    <p
                      dir="ltr"
                      className="mt-1 text-right text-[10px] font-semibold text-violet-500"
                    >
                      {demo.label}
                    </p>

                    <p className="mt-3 flex-1 text-xs leading-7 text-slate-500">
                      {demo.description}
                    </p>

                    <div
                      className="mt-4 flex items-center gap-2 border-t border-slate-100 pt-3 text-xs font-extrabold text-violet-700">
                      مشاهده دمو آنلاین
                      <ArrowUpLeft
                        size={15}
                        className="transition-transform group-hover:-translate-x-1"
                      />
                    </div>
                  </div>
                </motion.a>
              </Reveal>
            );
          })}
        </div>

      </div>
    </section>);
}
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
          eyebrow="INSIDE THE DESIGNER"
          title={
            <>
              نگاهی نزدیک به <Accent>محیط لومیس</Accent>
            </>
          }
          description="رابط طراحی، ابزارهای ویرایش و امکاناتی که مشتریان در مسیر ساخت محصول اختصاصی با آن کار می‌کنند."
        />

        <div className="grid gap-10 md:grid-cols-2 lg:gap-12">
          {screenshots.map((shot, i) => (
            <Reveal key={shot.number} delay={i * 0.1}>
              <motion.figure
                whileHover={{ y: -6 }}
                className="group overflow-hidden rounded-[28px] border border-slate-200/80 bg-white p-3 shadow-[0_20px_50px_-35px_rgba(76,29,149,0.4)] transition-all duration-300 hover:border-violet-200 hover:shadow-[0_25px_60px_-30px_rgba(109,40,217,0.3)]"
              >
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
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function LumisePage() {
  return (
    <main dir="rtl"
          lang="fa"
          className="min-h-screen overflow-hidden bg-white text-right text-slate-900">
      <style jsx
             global>{`
          html {
              scroll-behavior: smooth;
          }

          ::selection {
              background: #baf2e9;
              color: #102a2a;
          }
      `}</style>

      <AppHeader/>

      {/* Hero */}
      <section id="home"
               className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f7fcfb_0%,#ffffff_100%)]">
        <div className="pointer-events-none absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#c9f5ed]/50 blur-3xl"/>
        <div className="pointer-events-none absolute -bottom-48 left-0 h-[34rem] w-[34rem] rounded-full bg-[#e8f4ff]/70 blur-3xl"/>
        <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-5 py-16 lg:grid-cols-[.94fr_1.06fr] lg:gap-16 lg:px-8 lg:py-24">
          <div className="relative z-10">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6f4ee] bg-white/90 px-4 py-2 text-xs font-bold text-[#078f83] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#16bfae]"/>
              ابزار طراحی آنلاین محصول برای فروشگاه شما
            </div>
            <h1 className="max-w-2xl text-4xl font-black leading-[1.45] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.55rem]">
              طراح محصول برای
              <span className="relative mx-2 inline-block text-[#11b9a8]">
                ووکامرس
                <span className="absolute -bottom-1 right-0 h-2 w-full rounded-full bg-[#c8f4ec] -z-10"/>
              </span>
              و وردپرس
            </h1>

            <p className="mt-7 max-w-xl text-base leading-9 text-slate-600 sm:text-lg">
              با لومیس به مشتریانتان اجازه دهید محصول دلخواهشان را در سایت شما طراحی کنند، پیش‌نمایش آن را ببینند و
              سفارش بدهند. فایل نهایی هم برای تولید آماده است.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-3">
              <PrimaryButton href="#features">خرید افزونه از راست‌چین</PrimaryButton>
              <PrimaryButton href="#demos"
                             outline>مشاهده دمو</PrimaryButton>
            </div>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-slate-200/80 pt-7">
              <div className="flex items-center gap-2">
                <StarRating small/>
                <span className="text-sm font-extrabold text-slate-800">۴٫۹۲/۵</span>
              </div>
              <span className="hidden h-5 w-px bg-slate-200 sm:block"/>
              <span className="text-sm text-slate-500">رضایت مشتریان</span>
              <span className="text-sm font-bold text-slate-800">+۱۳٬۵۰۰ مشتری</span>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[650px] lg:ml-0">
            <div className="absolute -inset-5 rounded-[2.4rem] bg-gradient-to-br from-[#baf2e8] via-[#eefaf8] to-[#dcecff] blur-2xl"/>
            <div className="relative rounded-[1.8rem] border border-white bg-white p-2.5 shadow-[0_35px_90px_rgba(21,52,68,.16)]">
              <img src={ASSETS.hero}
                   alt="نمای محیط طراحی محصول لومیس "
                   className="w-full rounded-[1.25rem]"/>
            </div>
            <div className="absolute -left-7 -top-18 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_15px_45px_rgba(15,35,55,.13)] sm:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7fbf6] text-lg text-[#0caa9b]">✦</span>
              <div>
                <div className="text-xs font-extrabold text-slate-900">فایل آماده چاپ</div>
                <div className="mt-1 text-[10px] text-slate-400">به‌صورت خودکار آماده می‌شود</div>
              </div>
            </div>
            <div className="absolute -bottom-5 -right-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_15px_45px_rgba(15,35,55,.13)] sm:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-100 text-lg text-green-700">↗</span>
              <div>
                <div className="text-xs font-extrabold text-slate-900">سفارش شخصی‌سازی‌شده جدید</div>
                <div className="mt-1 text-[10px] text-slate-400">مدیریت آسان سفارش‌ها</div>
              </div>
            </div>
            <div className="absolute -bottom-12 left-3 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_15px_45px_rgba(15,35,55,.13)] sm:flex">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100 text-lg text-violet-500">+</span>
              <div>
                <div className="text-xs font-extrabold text-slate-900">بارگذاری تصویر</div>
                <div className="mt-1 text-[10px] text-slate-400">دلخوه مشتریان شما، به راحتی</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready-made designs and free resources */}
      <section id="designs"
               className="px-5 py-16 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-8 rounded-[2rem] border border-[#d8f4ee] bg-[#f2fcf9] p-8 sm:p-10 lg:grid-cols-[1fr_auto] lg:px-14">
          <div>
            <div className="mb-3 text-xs font-extrabold text-[#079f92]">هدیه‌ای برای شروع سریع‌تر</div>
            <h2 className="text-2xl font-extrabold leading-[1.5] text-slate-950 sm:text-3xl">
              بیش از ۴۰۰۰ فایل کاربردی، رایگان و هدیه
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600">
              برای شروع طراحی، به مجموعه‌ای از فایل‌ها و طرح‌های آماده دسترسی دارید. همچنین می‌توانید طرح‌های آمادهٔ
              خودتان را رایگان در اختیار مشتریان بگذارید یا آن‌ها را با قیمت دلخواه عرضه کنید.
            </p>
          </div>
          <a href="#features"
             className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-[#16bfae] px-6 py-3.5 text-sm font-bold text-white shadow-[0_12px_30px_rgba(22,191,174,.22)] transition hover:-translate-y-0.5 hover:bg-[#0da998]">
            خرید‌ افزونه<ArrowIcon left/>
          </a>
        </div>
      </section>

      {/* Customer love / proof */}
      <section id="reviews"
               className="bg-[#f7fafb] px-5 py-20 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="تجربه واقعی مشتریان"
            title="طراحی و فروش محصولات سفارشی، ساده‌تر از همیشه"
            description="مشتریان از سادگی طراحی، امکانات کاربردی و همراهی تیم پشتیبانی لومیس می‌گویند."
          />

          <div className="mx-auto mb-12 flex max-w-xl flex-col items-center rounded-3xl border border-slate-100 bg-white p-7 text-center shadow-[0_15px_45px_rgba(15,35,55,.05)] sm:flex-row sm:justify-center sm:gap-8 sm:text-right">
            <div>
              <div className="text-4xl font-black tracking-tight text-slate-950">۴٫۹۲<span className="text-xl text-slate-400">/۵</span>
              </div>
              <div className="mt-2 text-xs text-slate-400">امتیاز رضایت مشتریان</div>
            </div>
            <div className="my-5 h-px w-full bg-slate-100 sm:my-0 sm:h-12 sm:w-px"/>
            <div>
              <div className="text-4xl font-black tracking-tight text-slate-950">+۱۳٬۵۰۰</div>
              <div className="mt-2 text-xs text-slate-400">مشتری در سراسر جهان</div>
            </div>
          </div>

          <div className="mb-5 text-center text-xs font-bold text-slate-400">انتخاب فروشگاه‌ها و کسب‌وکارهای خلاق</div>
          <div className="mb-16 grid grid-cols-2 items-center gap-5 border-y border-slate-200/80 py-8 text-center sm:grid-cols-3 lg:grid-cols-5">
            {['فروشگاه‌های آنلاین', 'تیم‌های خلاق', 'همکاران چاپ', 'برندهای سفارشی', 'استودیوهای طراحی'].map((name) => (
              <div key={name}
                   className="text-sm font-extrabold text-slate-400">{name}</div>
            ))}
          </div>

          <div className="mb-10 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-right">
            <div>
              <div className="mb-2 text-xs font-extrabold text-[#079f92]">نظر مشتریان</div>
              <h3 className="text-2xl font-extrabold text-slate-950 sm:text-3xl">چرا مشتریان از لومیس استفاده
                می‌کنند؟</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">بیش از ۱۳۵۰۰ مشتری در سراسر جهان از لومیس استفاده
                می‌کنند. امتیاز ۴٫۹۲ از ۵ نیز نشان‌دهنده رضایت بالای مشتریان از خدمات پشتیبانی است.</p>
            </div>
            <div className="shrink-0 rounded-2xl bg-white px-5 py-4 shadow-sm">
              <StarRating/>
              <div className="mt-1 text-xs text-slate-400">بر اساس نظر مشتریان</div>
            </div>
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-x-9 gap-y-4 border-y border-slate-200/80 py-6 text-xs font-black text-slate-400 sm:text-sm">
            <span>فروشگاه‌های آنلاین</span><span>تولیدکنندگان پوشاک</span><span>استودیوهای طراحی</span><span>چاپخانه‌ها</span><span>برندهای سفارشی</span>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3"
               id="review-list">
            {reviews.map((review) => <ReviewCard key={review.author} {...review} />)}
          </div>
          <div className="mt-10 text-center">
            <a
              href="https://www.trustpilot.com/review/lumise.com"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:border-[#16bfae] hover:text-[#079f92]"
            >
              مشاهده همه نظرات مشتریان <ArrowIcon left/>
            </a>
          </div>
        </div>
      </section>

      <DemosSection/>

      {/* Features */}
      <section id="features"
               className="px-5 py-20 lg:px-8 lg:py-28">
        <div className="mx-auto max-w-7xl">
          <div className="mb-20 text-center">
            <div className="mb-4 inline-flex rounded-full bg-[#e9fbf8] px-4 py-2 text-xs font-bold text-[#079f92]">از
              طراحی تا تولید
            </div>
            <h2 className="text-3xl font-extrabold leading-[1.5] text-slate-950 sm:text-4xl">با لومیس چه کارهایی
              می‌توانید انجام دهید؟</h2>
            <p className="mx-auto mt-5 max-w-3xl text-base leading-8 text-slate-500">امکانات موردنیاز برای فروش محصولاتی
              مثل پوشاک، ماگ، قاب موبایل، تابلو و هدایای تبلیغاتی را در یک طراح آنلاین در اختیار داشته باشید.</p>
          </div>

          <div className="grid gap-24">
            <FeatureRow
              number="۰۱"
              title="شروع آسان، استفاده راحت"
              description="طراح را راه‌اندازی کنید و بدون پیچیدگی در اختیار مشتریانتان بگذارید. محیط ساده و روشن لومیس کمک می‌کند مشتری سریع‌تر طرح دلخواهش را بسازد."
              image={ASSETS.hero}
              imageAlt="رابط کاربری و محیط طراحی لومیس"
              bullets={['محیط ساده و قابل یادگیری', 'راه‌اندازی آسان در فروشگاه', 'تمرکز بیشتر بر فروش و تولید']}
            />
            <FeatureRow
              number="۰۲"
              title="امکان طراحی برای محصولات متنوع"
              description="برای محصولات مختلف، امکان طراحی و شخصی‌سازی فراهم کنید؛ از پوشاک و ماگ تا کارت، تابلو، برچسب و هدایای تبلیغاتی."
              image={ASSETS.products}
              imageAlt="نمونه محصولات قابل شخصی‌سازی با لومیس"
              reverse
              bullets={['تی‌شرت، هودی و پوشاک', 'قاب موبایل و لوازم جانبی', 'کارت، تابلو، کوسن و محصولات تبلیغاتی']}
            />
            <FeatureRow
              number="۰۳"
              title="قیمت‌گذاری متناسب با روش چاپ"
              description="برای روش‌های چاپ مختلف، قیمت جداگانه تعیین کنید تا هزینه نهایی با روش تولید و مدل فروش شما هماهنگ باشد."
              image={ASSETS.devices}
              imageAlt="نمایش محیط لومیس روی لپ‌تاپ، تبلت و موبایل"
              bullets={['چاپ مستقیم روی پارچه', 'چاپ سیلک و سابلیمیشن', 'چاپ دیجیتال و گلدوزی']}
            />
            <FeatureRow
              number="۰۴"
              title="طراحی با موبایل و تبلت"
              description="مشتریان با موبایل، تبلت یا رایانه وارد طراح می‌شوند، محصولشان را شخصی‌سازی می‌کنند و سفارش را همان‌جا ثبت می‌کنند."
              image={ASSETS.devices}
              imageAlt="طراحی محصولات با لومیس روی موبایل و تبلت"
              reverse
              bullets={['تجربه طراحی سازگار با صفحه‌های مختلف', 'امکان شخصی‌سازی با لمس صفحه', 'پیش‌نمایش طراحی در تمام مراحل']}
            />
            <FeatureRow
              number="۰۵"
              title="فایل نهایی آماده چاپ"
              description="پس از ثبت سفارش، فایل طراحی به آن پیوست می‌شود تا تیم شما بتواند آن را برای تولید و چاپ دریافت کند."
              image={ASSETS.print}
              imageAlt="نمونه طرح‌های گرافیکی آماده خروجی و چاپ"
              bullets={['خروجی با وضوح بالا', 'آماده‌سازی خودکار فایل پس از ثبت سفارش', 'فرایند ساده‌تر تحویل به واحد تولید']}
            />
            <FeatureRow
              number="۰۶"
              title="ارائه طرح‌های رایگان و پولی"
              description="طرح‌های آماده‌تان را به سادگی در اختیار مشتریان بگذارید؛ می‌توانید بعضی طرح‌ها را رایگان ارائه کنید و برای طرح‌های دیگر قیمت تعیین کنید."
              image={ASSETS.products}
              imageAlt="مجموعه طرح‌ها و محصولات قابل شخصی‌سازی در لومیس"
              reverse
              bullets={['ارائه طرح‌های رایگان برای جذب مشتری', 'فروش طرح‌های ویژه با قیمت دلخواه', 'تنوع بیشتر برای انتخاب مشتریان']}
            />
          </div>
        </div>
      </section>

      <ScreenshotSection/>
      {/* Workflow / CTA */}
      <section id="workflow"
               className="relative isolate overflow-hidden bg-[#101f2c] px-5 py-20 lg:px-8 lg:py-24">
        <div className="pointer-events-none absolute -left-20 -top-28 h-96 w-96 rounded-full bg-[#0cae9e]/20 blur-3xl"/>
        <div className="pointer-events-none absolute -bottom-48 right-1/3 h-96 w-96 rounded-full bg-[#1f7890]/20 blur-3xl"/>
        <div className="relative mx-auto max-w-5xl text-center">
          <SectionHeading
            eyebrow="شروع کنید"
            title="لومیس را در عمل ببینید"
            description="دموی لومیس را ببینید و با روند طراحی محصول، پیش‌نمایش و ثبت سفارش آشنا شوید."
            // light
          />
          <div className="flex flex-wrap items-center justify-center gap-3">
            <PrimaryButton href="https://demo.lumise.com/classic/">مشاهده دمو</PrimaryButton>
            <a href="#contact"
               className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#55d7c8] hover:text-[#78e7da]">ارتباط
              با ما</a>
          </div>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-400">
            <span className="flex items-center gap-2"><CheckIcon/> طراحی آسان</span>
            <span className="flex items-center gap-2"><CheckIcon/> خروجی آماده چاپ</span>
            <span className="flex items-center gap-2"><CheckIcon/> پشتیبانی چند دستگاه</span>
          </div>
        </div>
      </section>

      <AppFooter/>
    </main>
  );
}
