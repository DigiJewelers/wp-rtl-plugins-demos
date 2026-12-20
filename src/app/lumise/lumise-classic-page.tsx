'use client';

import { useState, type ReactNode } from 'react';
import Image from 'next/image';
import {
  ArrowLeft,
  Info,
  LayoutDashboard,
  Palette,
  Sparkles,
  Store,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { type DemoId, DEMOS } from './content';

// -----------------------------------------------------------------------------
// Shared page data
// -----------------------------------------------------------------------------
//todo
const buy_url = "https://www.rtl-theme.com/";
const buy_original_url = "https://codecanyon.net/item/lumise-product-designer-woocommerce-wordpress/21222684";


const ASSETS = {
  hero: '/lumise/img/landing/scre.JPG',
  products: 'https://lumise.com/wp-content/themes/lumise/assets/img/classic/product.jpg',
  devices: 'https://lumise.com/wp-content/themes/lumise/assets/img/classic/apple-decives.jpg',
  print: '/lumise/img/landing/lading-5.jpg',
};

const DEMO_ICONS: Record<DemoId, LucideIcon> = {
  editor: Palette,
  admin: LayoutDashboard,
  store: Store,
};

const screenshots = [
  {
    image: '/lumise/img/screenshots/screenshot-1.webp',
    title: 'محیط اصلی طراحی',
    subtitle: 'مشتریان می‌توانند طرح دلخواه خود را برای محصولات ایجاد و سفارش‌گذاری کنند.',
    number: '۰۱',
  },
  {
    image: '/lumise/img/screenshots/screenshot-2.webp',
    title: 'تنوع فونت‌ها',
    subtitle: 'امکان افزودن متن، انتخاب فونت و ویرایش نوشته‌ها در طرح دلخواه.',
    number: '۰۲',
  },
  {
    image: '/lumise/img/screenshots/screenshot-3.webp',
    title: 'سبد خرید محصولات سفارشی',
    subtitle: 'مشاهده محصول طراحی‌شده و افزودن آن به سبد خرید برای تکمیل سفارش.',
    number: '۰۳',
  },
  {
    image: '/lumise/img/screenshots/screenshot-4.webp',
    title: 'استیکرها و ابزار طراحی',
    subtitle: 'استفاده از استیکرهای آماده یا بارگذاری تصاویر دلخواه برای طراحی.',
    number: '۰۴',
  },
  {
    image: '/lumise/img/screenshots/screenshot-5.webp',
    title: 'داشبورد مدیریت',
    subtitle: 'نمایش آمار سفارش‌ها، استیکرها و اطلاعات کلی فروشگاه در یک نگاه.',
    number: '۰۵',
  },
  {
    image: '/lumise/img/screenshots/screenshot-6.webp',
    title: 'تنظیمات و مدیریت',
    subtitle: 'مدیریت و شخصی‌سازی تنظیمات ویرایشگر، زبان‌ها، فونت‌ها و سایر امکانات.',
    number: '۰۶',
  },
  {
    image: '/lumise/img/screenshots/screenshot-7.webp',
    title: 'مدیریت استیکرها',
    subtitle: 'افزودن و مدیریت استیکرهای رایگان و پولی برای استفاده مشتریان.',
    number: '۰۷',
  },
  {
    image: '/lumise/img/screenshots/screenshot-9.webp',
    title: 'محصولات پایه',
    subtitle: 'تعریف محصولات مختلف با قابلیت‌ها و ویژگی‌های اختصاصی برای سفارشی‌سازی.',
    number: '۰۸',
  },
  {
    image: '/lumise/img/screenshots/screenshot-10.webp',
    title: 'ساخت تمپلیت‌های آماده',
    subtitle: 'ایجاد طرح‌های آماده با ترکیب چند آیتم برای استفاده سریع مشتریان.',
    number: '۰۹',
  },
  {
    image: '/lumise/img/screenshots/screenshot-11.webp',
    title: 'دکمه سفارشی‌سازی محصول',
    subtitle: 'ورود مستقیم مشتری به ویرایشگر از طریق دکمه سفارشی‌سازی در صفحه محصول.',
    number: '۱۰',
  },
];

const reviews = [
  {
    quote:
      'این افزونه واقعاً با فکر و توجه به تجربه کاربری طراحی شده است. بیشتر نیازهای من را پوشش داد و تیم پشتیبانی هم سریع، پاسخ‌گو و بسیار کمک‌کننده بود.',
    author: 'mygiftstory',
  },
  {
    quote:
      'پشتیبانی عالی و پاسخ‌گویی بسیار سریع. تیمی دوستانه هستند و وقتی اشتباهی می‌کنم، مرحله‌به‌مرحله راهنمایی‌ام می‌کنند. به همه کسانی که کسب‌وکارشان را شروع می‌کنند پیشنهادش می‌کنم.',
    author: 'Terrance007',
  },
  {
    quote:
      'رابط کاربری شفاف و ساختار بسیار ساده‌ای دارد. ابزارهای زیادی مثل کانوا را امتحان کردم، اما این یکی برای من بهترین بود. قیمت مناسب و پشتیبانی فوق‌العاده‌ای هم دارد.',
    author: 'freecee',
  },
  {
    quote:
      'تیم بسیار حرفه‌ای و پشتیبانی سریع و عالی. بابت تمام تلاش‌ها از آن‌ها ممنونم. از نظر طراحی، سهولت استفاده، پشتیبانی و انعطاف‌پذیری یک محصول ده از ده است.',
    author: 'Samcefforts',
  },
  {
    quote:
      'از توسعه‌دهندگان لومیس ممنونم. امکانات بسیار کامل و رابط کاربری فوق‌العاده است. کار با آن در مقایسه با افزونه‌های ویرایش دیگری که امتحان کرده‌ام بسیار راحت‌تر است.',
    author: 'Milad02',
  },
  {
    quote:
      'دقیقاً همان ابزاری بود که برای وب‌سایت لباس سفارشی‌ام دنبالش می‌گشتم. تیم پشتیبانی سریع و خوش‌برخورد است. بابت این محصول عالی متشکرم.',
    author: 'GavinTheFirst',
  },
];

const featureItems = [
  {
    number: '۰۱',
    title: 'شروع آسان، استفاده راحت',
    description:
      'طراح را راه‌اندازی کنید و بدون پیچیدگی در اختیار مشتریانتان بگذارید. محیط ساده و روشن لومیس کمک می‌کند مشتری سریع‌تر طرح دلخواهش را بسازد.',
    image: ASSETS.hero,
    imageAlt: 'رابط کاربری و محیط طراحی لومیس',
    bullets: ['محیط ساده و قابل یادگیری', 'راه‌اندازی آسان در فروشگاه', 'تمرکز بیشتر بر فروش و تولید'],
  },
  {
    number: '۰۲',
    title: 'امکان طراحی برای محصولات متنوع',
    description:
      'برای محصولات مختلف، امکان طراحی و شخصی‌سازی فراهم کنید؛ از پوشاک و ماگ تا کارت، تابلو، برچسب و هدایای تبلیغاتی.',
    image: ASSETS.products,
    imageAlt: 'نمونه محصولات قابل شخصی‌سازی با لومیس',
    bullets: ['تی‌شرت، هودی و پوشاک', 'قاب موبایل و لوازم جانبی', 'کارت، تابلو، کوسن و محصولات تبلیغاتی'],
    reverse: true,
  },
  {
    number: '۰۳',
    title: 'طراحی با موبایل و تبلت',
    description:
      'مشتریان با موبایل، تبلت یا رایانه وارد طراح می‌شوند، محصولشان را شخصی‌سازی می‌کنند و سفارش را همان‌جا ثبت می‌کنند.',
    image: ASSETS.devices,
    imageAlt: 'طراحی محصولات با لومیس روی موبایل و تبلت',
    bullets: [
      'تجربه طراحی سازگار با صفحه‌های مختلف',
      'امکان شخصی‌سازی با لمس صفحه',
      'پیش‌نمایش طراحی در تمام مراحل',
    ],
    reverse: false,
  },
  {
    number: '۰۴',

    title: 'قیمت‌گذاری متناسب با روش چاپ',
    description:
      'برای روش‌های چاپ مختلف، قیمت جداگانه تعیین کنید تا هزینه نهایی با روش تولید و مدل فروش شما هماهنگ باشد.',
    image: '/lumise/img/landing/print-types.webp',
    imageAlt: 'نمایش محیط لومیس روی لپ‌تاپ، تبلت و موبایل',
    bullets: ['چاپ مستقیم روی پارچه', 'چاپ سیلک و سابلیمیشن', 'چاپ دیجیتال و گلدوزی'],
    reverse: true,
  },
  {
    number: '۰۵',
    title: 'فایل نهایی آماده چاپ',
    description:
      'پس از ثبت سفارش، فایل طراحی به آن پیوست می‌شود تا تیم شما بتواند آن را برای تولید و چاپ دریافت کند.',
    image: ASSETS.print,
    imageAlt: 'نمونه طرح‌های گرافیکی آماده خروجی و چاپ',
    bullets: [
      'خروجی با وضوح بالا',
      'آماده‌سازی خودکار فایل پس از ثبت سفارش',
      'فرایند ساده‌تر تحویل به واحد تولید',
    ],
  },
  {
    number: '۰۶',
    title: 'ارائه طرح‌های رایگان و پولی',
    description:
      'طرح‌های آماده‌تان را به سادگی در اختیار مشتریان بگذارید؛ می‌توانید بعضی طرح‌ها، تصاویر، فونت ها و تمپلیت های آماده را رایگان و یا پولی ارائه کنید.',
    image: '/lumise/img/landing/Lumise-Classic-Product-Sticker-Collage.png',
    imageAlt: 'مجموعه طرح‌ها و محصولات قابل شخصی‌سازی در لومیس',
    imageMaxWidth: 300,
    bullets: [
      'ارائه طرح‌های رایگان برای جذب مشتری',
      'فروش طرح‌های ویژه با قیمت دلخواه',
      'تنوع بیشتر برای انتخاب مشتریان',
    ],
    reverse: true,
  },
];

const pageLinks: Array<[string, string]> = [
  ['امکانات', '#features'],
  ['طرح‌ها و فایل‌ها', '#designs'],
  // ['تصاویر محیط', '#screenshots'],
  ['دموها', '#demos'],
  ['نظرات مشتریان', '#reviews'],
  ['ارتباط با ما', '#contact'],
];

// -----------------------------------------------------------------------------
// Shared UI components
// -----------------------------------------------------------------------------

function ArrowIcon({ left = false }: { left?: boolean }) {
  return (
    <ArrowLeft
      aria-hidden="true"
      size={16}
      strokeWidth={1.8}
      className={left ? '' : 'rotate-180'}
    />
  );
}

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className="h-5 w-5 shrink-0 text-[#16bfae]"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m4 10 4 4 8-8" />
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
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#16bfae]/20 ${
        outline
          ? 'border border-slate-200 bg-white text-slate-700 hover:border-[#16bfae] hover:text-[#079f92]'
          : 'bg-[#16bfae] text-white shadow-[0_12px_30px_rgba(22,191,174,.20)] hover:bg-[#0da998]'
      }`}
    >
      {children}
      <ArrowIcon left />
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
    <div className="mx-auto mb-10 max-w-3xl text-center md:mb-12">
      <div
        className={`mb-4 inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-extrabold ${
          dark
            ? 'border-[#62dccc]/20 bg-[#62dccc]/10 text-[#8ae8dc]'
            : 'border-[#cfeee7] bg-[#e9f9f5] text-[#078f83]'
        }`}
      >
        <Sparkles size={14} aria-hidden="true" />
        {eyebrow}
      </div>

      <h2
        id={id}
        className={`text-3xl font-black leading-[1.55] tracking-tight sm:text-4xl md:text-[2.7rem] ${
          dark ? 'text-white' : 'text-slate-950'
        }`}
      >
        {title}
      </h2>

      <p
        className={`mx-auto mt-4 max-w-3xl text-sm leading-8 md:text-base ${
          dark ? 'text-slate-300' : 'text-slate-600'
        }`}
      >
        {description}
      </p>
    </div>
  );
}

function StarRating({ small = false }: { small?: boolean }) {
  return (
    <div
      className={`flex items-center gap-0.5 text-[#f5ad36] ${small ? 'text-sm' : 'text-lg'}`}
      role="img"
      aria-label="امتیاز پنج از پنج"
    >
      {Array.from({ length: 5 }, (_, index) => (
        <span key={index}>★</span>
      ))}
    </div>
  );
}

function Reveal({
                  children,
                  delay = 0,
                  className = '',
                }: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function Accent({ children }: { children: ReactNode }) {
  return <span className="text-[#079f92]">{children}</span>;
}

// -----------------------------------------------------------------------------
// Page components — kept in this file and composed by LumisePage.
// -----------------------------------------------------------------------------

function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-100 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
        <a href="#home" className="flex items-center gap-2.5" aria-label="لومیس، صفحه اصلی">
          <img src="/lumise/img/landing/logo_envato (3).webp"
               width="45"
               alt="افزونه لومیس - طراحی سفارشی محصولات چاپی "/>

          <span className="text-2xl font-black text-slate-900">لومیس</span>
        </a>

        <nav className="hidden items-center gap-6 lg:flex"
             aria-label="منوی اصلی">
          {pageLinks.map(([label, href]) => (
            <a
              key={href}
              href={href}
              className="text-sm font-semibold text-slate-600 transition hover:text-[#079f92]"
            >
              {label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <a
            href={buy_url}
            className="rounded-full border border-slate-200 px-5 py-3 text-sm font-bold text-slate-700 transition hover:border-[#16bfae] hover:text-[#079f92]"
          >
            خرید افزونه از راست‌چین
          </a>
          <a
            href="#demos"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#16bfae] px-5 py-3 text-sm font-bold text-white shadow-sm shadow-teal-100 transition hover:-translate-y-0.5 hover:bg-[#0da998]"
          >
            مشاهده دمو <ArrowIcon left />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-xl text-slate-700 transition hover:border-[#16bfae] lg:hidden"
          aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-slate-100 bg-white px-5 py-4 shadow-lg lg:hidden"
          aria-label="منوی موبایل"
        >
          <div className="mx-auto grid max-w-7xl gap-1">
            {pageLinks.map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 transition hover:bg-[#f0faf7] hover:text-[#079f92]"
              >
                {label}
              </a>
            ))}
            <a
              href={buy_url}
              className="mt-2 rounded-full border border-slate-200 px-5 py-3 text-center text-sm font-bold text-slate-700"
            >
              خرید افزونه از راست‌چین
            </a>
            <a
              href="#demos"
              rel="noopener noreferrer"
              className="rounded-full bg-[#16bfae] px-5 py-3 text-center text-sm font-bold text-white"
            >
              مشاهده دمو
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}

function AppFooter() {
  const footerLinks = [
    ['امکانات لومیس', '#features'],
    ['طرح‌ها و فایل‌های آماده', '#designs'],
    ['تصاویر محیط', '#screenshots'],
    ['نظرات مشتریان', '#reviews'],
  ];

  return (
    <footer id="contact" className="bg-[#102331] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8 lg:py-16">
        <div className="sm:col-span-2 lg:col-span-1">
          <a href="#home" className="inline-flex items-center gap-2.5">
            <img src="/lumise/img/landing/logo_envato (3).webp"
                 width="45"
                 alt="افزونه لومیس - طراحی سفارشی محصولات چاپی "/>

            <span className="text-2xl font-black">لومیس</span>
          </a>
          <p className="mt-5 max-w-xs text-sm leading-8 text-slate-300">
            ابزار طراحی آنلاین محصول برای فروشگاه‌هایی که می‌خواهند محصولات سفارشی و چاپی بفروشند.
          </p>
          <div className="mt-5 flex items-center gap-2 text-xs text-slate-300">
            <span className="text-[#62dccc]">●</span>
            طراحی، شخصی‌سازی و آماده‌سازی برای چاپ
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-extrabold">دسترسی سریع</h3>
          <div className="grid gap-3 text-sm text-slate-300">
            {footerLinks.map(([label, href]) => (
              <a key={href} href={href} className="transition hover:text-[#8ae8dc]">
                {label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-sm font-extrabold">شروع کار</h3>
          <div className="grid gap-3 text-sm text-slate-300">
            <a href="#home" className="transition hover:text-[#8ae8dc]">معرفی لومیس</a>
            <a href="#demos" className="transition hover:text-[#8ae8dc]">مشاهده دموها</a>
            <a href={buy_url} className="transition hover:text-[#8ae8dc]">صفحه محصول</a>
          </div>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-extrabold">آماده شروع هستید؟</h3>
          <p className="text-sm leading-8 text-slate-300">
            دمو را ببینید یا افزونه لومیس را تهیه کنید و امکان طراحی محصول را به فروشگاهتان اضافه کنید.
          </p>
          <div className="mt-5 grid gap-3">
            <a
              href={buy_url}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#8ae8dc] transition hover:text-white"
            >
              خرید افزونه <ArrowIcon left />
            </a>
            <a
              href="#demos"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#8ae8dc] transition hover:text-white"
            >
              مشاهده دمو <ArrowIcon left />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-5 py-5 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between lg:px-8">
          <span>© ۲۰۲۶ لومیس. تمامی حقوق محفوظ است.</span>
          <a href="#home" className="transition hover:text-white">بازگشت به بالای صفحه</a>
        </div>
      </div>
    </footer>
  );
}

function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden bg-[linear-gradient(180deg,#f1fbf8_0%,#ffffff_100%)]"
    >
      <div className="pointer-events-none absolute -right-36 -top-32 h-[28rem] w-[28rem] rounded-full bg-[#c9f5ed]/50 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-0 h-[34rem] w-[34rem] rounded-full bg-[#e8f4ff]/60 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 lg:grid-cols-[.94fr_1.06fr] lg:gap-16 lg:px-8 lg:py-24">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#cfeee7] bg-white/90 px-4 py-2 text-xs font-bold text-[#078f83] shadow-sm">
            <span className="h-2 w-2 rounded-full bg-[#16bfae]" />
            ابزار طراحی آنلاین محصول برای فروشگاه شما
          </div>

          <h1 className="max-w-2xl text-4xl font-black leading-[1.5] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.55rem]">
            طراح محصول برای <Accent>ووکامرس</Accent> و وردپرس
          </h1>

          <p className="mt-6 max-w-xl text-base leading-9 text-slate-600 sm:text-lg">
            با لومیس به مشتریانتان اجازه دهید محصول دلخواهشان را در سایت شما طراحی کنند، پیش‌نمایش آن را ببینند و سفارش بدهند. فایل نهایی هم برای تولید آماده است.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PrimaryButton href={buy_url}>   خرید افزونه از راست‌چین</PrimaryButton>
            <PrimaryButton href="#demos" outline>مشاهده دمو</PrimaryButton>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-3 border-t border-slate-200/80 pt-6">
            <div className="flex items-center gap-2">
              <StarRating small />
              <span className="text-sm font-extrabold text-slate-800">۴٫۹۲/۵</span>
            </div>
            <span className="hidden h-5 w-px bg-slate-200 sm:block" />
            <span className="text-sm text-slate-500">رضایت مشتریان</span>
            <span className="text-sm font-bold text-slate-800">+۱۳٬۵۰۰ مشتری</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[650px] lg:ml-0">
          <div className="absolute -inset-5 rounded-[2.4rem] bg-gradient-to-br from-[#baf2e8] via-[#eefaf8] to-[#dcecff] blur-2xl" />
          <div className="relative rounded-[1.8rem] border border-white bg-white p-2.5 shadow-[0_35px_90px_rgba(21,52,68,.16)]">
            <Image
              src={ASSETS.hero}
              alt="نمای محیط طراحی محصول لومیس"
              width={1200}
              height={900}
              priority
              sizes="(max-width: 1024px) 100vw, 55vw"
              className="h-auto w-full rounded-[1.25rem]"
            />
          </div>

          <div className="absolute -left-7 -top-18 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_15px_45px_rgba(15,35,55,.13)] sm:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7fbf6] text-lg text-[#0caa9b]">✦</span>
            <div>
              <div className="text-xs font-extrabold text-slate-900">فایل آماده چاپ</div>
              <div className="mt-1 text-[10px] text-slate-400">به‌صورت خودکار آماده می‌شود</div>
            </div>
          </div>

          <div className="absolute -bottom-5 -right-5 hidden items-center gap-3 rounded-2xl border border-slate-100 bg-white px-4 py-3 shadow-[0_15px_45px_rgba(15,35,55,.13)] sm:flex">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#e7fbf6] text-lg text-[#0caa9b]">↗</span>
            <div>
              <div className="text-xs font-extrabold text-slate-900">سفارش شخصی‌سازی‌شده جدید</div>
              <div className="mt-1 text-[10px] text-slate-400">مدیریت آسان سفارش‌ها</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function DesignsSection() {
  return (
    <section id="designs" className="bg-white px-5 py-14 lg:px-8 lg:py-16">
      <div className="mx-auto grid max-w-7xl items-center gap-7 rounded-[2rem] border border-[#d8f1eb] bg-[#f2fbf8] p-7 sm:p-10 lg:grid-cols-[1fr_auto] lg:px-12">

        <div className="flex gap-3   items-center">
          <div>
            <img src="/lumise/img/landing/present-box.png" width="140"  alt="افزونه لومیس - طراحی سفارشی محصولات چاپی "/>
          </div>
          <div>
            <div className="mb-3 text-xs font-extrabold text-[#079f92]">هدیه‌ای برای شروع سریع‌تر نسخه فارسی</div>
            <h2 className="text-2xl font-extrabold leading-[1.55] text-slate-950 sm:text-3xl">
              بیش از ۴۰۰۰ فایل کاربردی، رایگان و هدیه
            </h2>
            <p className="mt-4 max-w-3xl text-sm leading-8 text-slate-600">با خرید این نسخه فارسی از راست‌چین، به مجموعه‌ای بزرگ از فایل‌ها، طرح‌های آماده، تصاویر، کلیپ‌آرت ها و فونت های رایگان دسترسی خواهید داشت.</p>
          </div>
        </div>
        <PrimaryButton href="#features" >آشنایی با امکانات</PrimaryButton>
      </div>
    </section>
  );
}

function ReviewCard({ quote, author }: { quote: string; author: string }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200/80 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-[#c7e9e2] hover:shadow-[0_16px_40px_rgba(15,55,60,.07)]">
      <StarRating small />
      <p className="mt-4 flex-1 text-sm leading-8 text-slate-600">«{quote}»</p>
      <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#e9f9f5] text-sm font-extrabold text-[#079f92]">
          {author.slice(-1)}
        </div>
        <div>
          <div className="text-sm font-bold text-slate-900">{author}</div>
          <div className="mt-1 text-xs text-slate-400">مشتری لومیس</div>
        </div>
      </div>
    </article>
  );
}

function ReviewsSection() {
  const customerGroups = ['فروشگاه‌های آنلاین', 'تولیدکنندگان پوشاک', 'استودیوهای طراحی', 'چاپخانه‌ها', 'برندهای سفارشی'];

  return (
    <section id="reviews" className="bg-white px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="تجربه مشتریان"
          title={
          <>
            طراحی و فروش محصولات سفارشی، ساده‌تر از همیشه</>
          }
          description="مشتریان از سادگی طراحی، امکانات کاربردی و همراهی تیم پشتیبانی لومیس می‌گویند."
        />
        <div className="py-3"></div>

        <div className="relative max-w-3xl mx-auto">
          <div className="mx-auto mb-10 grid w-full items-center grid-cols-2 overflow-hidden rounded-2xl border border-[#dceee9] bg-[#f5fbf9] text-center sm:grid-cols-2">
            <div className="p-6">
              <div className="text-3xl font-black tracking-tight text-slate-950">۴٫۹۲<span className="text-lg text-slate-400">/۵</span></div>
              <div className="mt-2 text-xs text-slate-500">امتیاز رضایت مشتریان</div>
              <div className="mt-2 flex justify-center"><StarRating small /></div>
            </div>
            <div className="border-r border-[#dceee9] p-6">
              <div className="text-3xl font-black tracking-tight text-slate-950">+۱۳٬۵۰۰</div>
              <div className="mt-2 text-xs text-slate-500">مشتری در سراسر جهان</div>
              <div className="mt-2 flex justify-center"><StarRating small /></div>
            </div>
          </div>
          <img src="/lumise/img/landing/lumise-icon-1.png" width="140" className="-top-21 left-0 absolute" alt="افزونه لومیس - طراحی سفارشی محصولات چاپی"/>
        </div>

        <div className="mb-9 flex flex-wrap items-center justify-center gap-2">
          {customerGroups.map((name) => (
            <span key={name} className="rounded-full border bg-[#079f92] text-white px-4 py-2 text-xs font-semibold text-slate-500">
              {name}
            </span>
          ))}
        </div>

        <div id="review-list" className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {reviews.map((review) => (
            <ReviewCard key={review.author} {...review} />
          ))}
        </div>

        <div className="mt-9 text-center">
          <a
            href={buy_original_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-bold text-slate-700 transition hover:bg-[#16bfae] hover:text-white"
          >
            مشاهده همه نظرات مشتریان <ArrowIcon left />
          </a>
        </div>
      </div>
    </section>
  );
}

function DemoCard({ demo, index }: { demo: (typeof DEMOS)[number]; index: number }) {
  const Icon = DEMO_ICONS[demo.id];

  return (
    <Reveal delay={index * 0.05}>
      <motion.a
        href={demo.href}
        target="_blank"
        rel="noopener noreferrer"
        whileHover={{ y: -3 }}
        className="group flex h-full flex-col rounded-2xl border border-[#dceee9] bg-white p-6 shadow-sm transition-colors hover:border-[#9fded2] hover:shadow-[0_14px_35px_rgba(15,55,60,.07)]"
      >
        <div className="mb-5 flex items-center justify-between gap-3">
          <span className="flex h-11 w-11 items-center justify-center rounded-xl   transition-colors  bg-[#16bfae]  text-white">
            <Icon size={21} aria-hidden="true" />
          </span>
        </div>

        <h3 className="text-base font-extrabold text-slate-900">{demo.title}</h3>
        <p dir="ltr" className="mt-1 text-right text-[11px] font-semibold text-[#079f92]">
          {demo.label}
        </p>
        <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{demo.description}</p>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
          <span className="text-xs font-extrabold text-[#079f92]">مشاهده دمو آنلاین</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#e9f9f5] text-[#079f92] transition group-hover:bg-[#16bfae] group-hover:text-white">
            <ArrowIcon left />
          </span>
        </div>
      </motion.a>
    </Reveal>
  );
}

function DemosSection() {
  return (
    <section
      id="demos"
      aria-labelledby="demos-title"
      className="scroll-mt-24 bg-[#f2faf8] px-5 py-16 lg:px-8 lg:py-20"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="demos-title"
          eyebrow="دموهای نسخه اصلی"
          title={<>دموی <Accent>نسخه آنلاین</Accent> را ببینید</>}
          description="با ورود به دموها، محیط کلی، امکانات و تجربه کاربری افزونه لومیس را پیش از خرید بررسی کنید."
        />

        <div className="mx-auto mb-8 flex max-w-3xl items-start gap-3 rounded-xl border border-[#d8eee8] bg-white/80 px-4 py-3.5 text-right">
          <Info size={18} className="mt-0.5 shrink-0 text-[#079f92]" aria-hidden="true" />
          <p className="text-xs leading-7 text-slate-600 sm:text-sm">
            <strong className="text-slate-800">توجه:</strong> دموها انگلیسی هستند؛ اما نسخه ارائه‌شده به شما کاملاً <span className="font-bold text-[#079f92]">فارسی، راست‌چین و با فونت فارسی</span> خواهد بود.
          </p>
        </div>


     <div className="relative">
        <div className="grid gap-4 md:grid-cols-3">
          {DEMOS.map((demo, index) => (
            <DemoCard key={demo.id} demo={demo} index={index} />
          ))}
        </div>
       <img src="/lumise/img/landing/lumise-icon-2.png" width="180" className="-top-20 rotate-12 left-0 absolute" alt="افزونه لومیس - طراحی سفارشی محصولات چاپی"/>
     </div>
      </div>
    </section>
  );
}

function FeatureRow({data}:{data:any}) {
  return (
    <div className={`grid items-center gap-9 lg:grid-cols-2 lg:gap-16 ${data?.reverse ? 'lg:[&>div:first-child]:order-2' : ''}`}>
      <div>
        <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#e9f9f5] text-sm font-extrabold text-[#079f92]">
          {data?.number}
        </div>
        <h3 className="text-2xl font-extrabold leading-[1.55] text-slate-950 sm:text-3xl">{data?.title}</h3>
        <p className="mt-4 text-sm leading-8 text-slate-600 sm:text-base">{data?.description}</p>
        <ul className="mt-5 grid gap-3">
          {data?.bullets && data?.bullets.map((item:any) => (
            <li key={item} className="flex items-start gap-3 text-sm font-medium leading-7 text-slate-700">
              <span className="mt-1"><CheckIcon /></span>
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative">
        <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-[#dff9f4] via-[#f2fbfa] to-[#eaf3f7] blur-2xl" />
        <div className="relative overflow-hidden rounded-3xl border border-[#e4efed] bg-white p-2 shadow-[0_20px_60px_rgba(15,45,55,.09)]">
          <img
            src={data?.image}
            alt={data?.imageAlt}
            style={{maxWidth:data?.imageMaxWidth}}
            loading="lazy"
            decoding="async"
            className="h-auto mx-auto w-full rounded-[1.25rem] object-contain"
          />
        </div>
      </div>
    </div>
  );
}

function FeaturesSection() {
  return (
    <section id="features" className="scroll-mt-24 bg-white px-5 py-20 lg:px-8 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="از طراحی تا تولید"
          title="با لومیس چه کارهایی می‌توانید انجام دهید؟"
          description="امکانات موردنیاز برای فروش محصولاتی مثل پوشاک، ماگ، قاب موبایل، تابلو و هدایای تبلیغاتی را در یک طراح آنلاین در اختیار داشته باشید."
        />

        <div className="grid gap-20 lg:gap-24">
          {featureItems.map((feature) => (
            <Reveal key={feature.number}>
              <FeatureRow data={feature} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function ScreenshotSection() {
  return (
    <section
      id="screenshots"
      aria-labelledby="screenshots-title"
      className="scroll-mt-24 bg-[#f4faf8] px-5 py-20 lg:px-8 lg:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          id="screenshots-title"
          eyebrow="داخل محیط طراحی"
          title={<>نگاهی نزدیک به <Accent>محیط لومیس</Accent></>}
          description="رابط طراحی، ابزارهای ویرایش و امکاناتی که مشتریان در مسیر ساخت محصول اختصاصی با آن کار می‌کنند."
        />

        <div className="grid gap-5 md:grid-cols-2 lg:gap-6">
          {screenshots.map((shot, index) => (
            <Reveal key={shot.number} delay={index % 2 === 0 ? 0 : 0.06}>
              <motion.figure
                whileHover={{ y: -3 }}
                className="group h-full overflow-hidden rounded-2xl border border-[#e0eeeb] bg-white p-3 shadow-sm transition-shadow hover:shadow-[0_16px_40px_rgba(15,55,60,.07)]"
              >
                <div className="relative flex aspect-[16/10] items-center justify-center overflow-hidden rounded-xl bg-[#f0f8f6]">
                  <a
                    href={shot.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`مشاهده تصویر ${shot.title} در تب جدید`}
                    className="absolute inset-0"
                  >
                    <Image
                      src={shot.image}
                      alt={shot.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                    />
                  </a>
                  <span className="pointer-events-none absolute left-4 top-4 flex h-9 w-9 items-center justify-center rounded-lg border border-slate-100 bg-white/95 text-xs font-black text-[#079f92] shadow-sm">
                    {shot.number}
                  </span>
                </div>

                <figcaption className="px-3 pb-3 pt-5">
                  <h3 className="text-base font-extrabold text-slate-900">{shot.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-slate-500">{shot.subtitle}</p>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WorkflowSection() {
  return (
    <section
      id="workflow"
      className="relative isolate overflow-hidden bg-[#102331] px-5 py-20 lg:px-8 lg:py-24"
    >
      <div className="pointer-events-none absolute -left-20 -top-28 h-96 w-96 rounded-full bg-[#16bfae]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 right-1/3 h-96 w-96 rounded-full bg-[#1f7890]/20 blur-3xl" />

      <div className="relative mx-auto max-w-5xl text-center">
        <SectionHeading
          eyebrow="شروع کنید"
          title="لومیس را در عمل ببینید"
          description="دموی لومیس را ببینید و با روند طراحی محصول، پیش‌نمایش و ثبت سفارش آشنا شوید."
          dark
        />
        <div className="flex flex-wrap items-center justify-center gap-3">
          <PrimaryButton href="#demos">مشاهده دمو</PrimaryButton>
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#55d7c8] hover:text-[#8ae8dc]"
          >
            ارتباط با ما
          </a>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs text-slate-300">
          <span className="flex items-center gap-2"><CheckIcon /> طراحی آسان</span>
          <span className="flex items-center gap-2"><CheckIcon /> خروجی آماده چاپ</span>
          <span className="flex items-center gap-2"><CheckIcon /> پشتیبانی چند دستگاه</span>
        </div>
      </div>
    </section>
  );
}
function PrintingTechnologyPricingSection() {
  const technologies = [
    { code: 'DTG', title: 'چاپ مستقیم روی پارچه', subtitle: 'Direct to garment' },
    { code: 'Silk', title: 'چاپ سیلک', subtitle: 'Silk printing' },
    { code: 'Sublimation', title: 'چاپ سابلیمیشن', subtitle: 'Sublimation printing' },
    { code: 'Screen', title: 'چاپ اسکرین', subtitle: 'Screen printing' },
    { code: 'Digital', title: 'چاپ دیجیتال', subtitle: 'Digital printing' },
    { code: 'Embroidery', title: 'گلدوزی', subtitle: 'Embroidery' },
  ];

  return (
    <section
      id="printing-pricing"
      dir="rtl"
      className="relative isolate overflow-hidden bg-[#102331] px-5 py-14 lg:px-8 lg:py-16"
    >
      <div className="pointer-events-none absolute -left-32 -top-32 h-72 w-72 rounded-full bg-[#16bfae]/15 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#55d7c8]/20 bg-[#55d7c8]/10 px-3 py-1.5 text-[11px] font-bold text-[#72e2d4]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#55d7c8]" />
            تنظیمات قیمت‌گذاری
          </span>

          <h2 className="text-2xl font-black leading-relaxed text-white sm:text-4xl">
            قیمت‌گذاری برای{' '}
            <span className="text-[#62ddce]">هر فناوری چاپ</span>
          </h2>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-slate-400">
            برای هر روش چاپ، قیمت اختصاصی تعریف کنید و هزینه محصولات را متناسب
            با شیوه تولید کسب‌وکارتان تنظیم کنید.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
          {technologies.map((technology, index) => (
            <article
              key={technology.code}
              className="group flex items-center gap-3 rounded-xl border border-white/[0.08] bg-white/[0.04] px-3 py-3.5 transition-all duration-300 hover:border-[#55d7c8]/40 hover:bg-white/[0.07] sm:px-4"
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#55d7c8]/10 text-[11px] font-extrabold text-[#72e2d4] transition-colors group-hover:bg-[#55d7c8]/20">
                {technology.code === 'Sublimation'
                  ? 'SUB'
                  : technology.code === 'Embroidery'
                    ? 'EMB'
                    : technology.code}
              </span>

              <div className="min-w-0">
                <h3 className="truncate text-sm font-bold text-white transition-colors group-hover:text-[#72e2d4]">
                  {technology.title}
                </h3>
                <p className="mt-1 truncate text-[11px] text-slate-500" dir="ltr">
                  {technology.subtitle}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}// -----------------------------------------------------------------------------
// Main page
// -----------------------------------------------------------------------------

export default function LumisePage() {
  return (
    <main dir="rtl" lang="fa" className="min-h-screen overflow-hidden bg-white text-right text-slate-900">
      <style jsx global>{`
          html {
              scroll-behavior: smooth;
          }

          ::selection {
              background: #baf2e9;
              color: #102a2a;
          }

          @media (prefers-reduced-motion: reduce) {
              html {
                  scroll-behavior: auto;
              }
          }
      `}</style>

      <AppHeader />
      <HeroSection />
      <DesignsSection />
      <ReviewsSection />
      <DemosSection />
      <FeaturesSection />
      <PrintingTechnologyPricingSection/>
      {/*<ScreenshotSection />*/}
      {/*<WorkflowSection />*/}
      <AppFooter />
    </main>
  );
}
