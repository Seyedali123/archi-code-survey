"use client";

import Image from "next/image";
import { useState } from "react";

type Lang = "en" | "fa";

const content = {
  en: {
    language: "فارسی",
    navAbout: "About",
    navThemes: "Themes",
    navStudies: "Studies",
    navTools: "Tools",
    heroTitle: "Archi-Code",
    heroSubtitle:
      "Architecture × Computational Design × Human-Centered Environments",
    heroText:
      "A research platform exploring the relationship between human personality, spatial preferences, computational design, and AI-assisted architecture.",
    primaryButton: "Explore Research Studies",
    secondaryButton: "Learn More",
    aboutTitle: "What is Archi-Code?",
    aboutText:
      "Archi-Code is a research platform for developing interactive studies, design tools, and computational methods that connect architecture with human behavior, spatial preferences, and emerging AI technologies.",
    themesTitle: "Research Themes",
    theme1Title: "Residential Design",
    theme1Text:
      "Understanding how people prefer to organize, use, and experience residential spaces.",
    theme2Title: "Computational Design & AI",
    theme2Text:
      "Exploring design automation, generative systems, data-driven workflows, and AI-assisted architectural design.",
    theme3Title: "Human Behavior & Personality",
    theme3Text:
      "Studying how personality traits and human preferences may influence spatial and architectural decisions.",
    studiesTitle: "Current Research Studies",
    studyTitle: "Personality-Based Residential Design Preferences",
    studyText:
      "An interactive survey investigating the relationship between Big Five personality traits and preferences for apartment layouts, spatial organization, and architectural design features.",
    duration: "30–45 minutes",
    compensation: "$10 Amazon Gift Card",
    languages: "English & Persian",
    institution: "Virginia Tech",
    participate: "Participate Now",
    whyTitle: "Why Participate?",
    why1Title: "View Your Personality Summary",
    why1Text:
      "After submitting the survey, you will see a visual summary of your Big Five personality profile.",
    why2Title: "Support Future Housing Research",
    why2Text:
      "Your responses can help develop more personalized and human-centered housing design methods.",
    why3Title: "Request a Gift Card",
    why3Text:
      "Eligible participants may request a $10 Amazon gift card after completing the study.",
    toolsTitle: "Future Tools",
    tool1: "AI Floor Plan Generator",
    tool2: "Preference Analyzer",
    tool3: "Research Dashboard",
    comingSoon: "Coming Soon",
    footerText:
      "Archi-Code is developed as part of ongoing research in architecture, computational design, and human-centered environments.",
  },
  fa: {
    language: "English",
    navAbout: "درباره",
    navThemes: "محورها",
    navStudies: "مطالعات",
    navTools: "ابزارها",
    heroTitle: "آرکی-کد",
    heroSubtitle: "معماری × طراحی محاسباتی × محیط‌های انسان‌محور",
    heroText:
      "یک پلتفرم پژوهشی برای بررسی ارتباط میان شخصیت انسان، ترجیحات فضایی، طراحی محاسباتی، و معماری پشتیبانی‌شده با هوش مصنوعی.",
    primaryButton: "مشاهده مطالعات پژوهشی",
    secondaryButton: "اطلاعات بیشتر",
    aboutTitle: "آرکی-کد چیست؟",
    aboutText:
      "آرکی-کد یک پلتفرم پژوهشی برای توسعه مطالعات تعاملی، ابزارهای طراحی، و روش‌های محاسباتی است که معماری را به رفتار انسان، ترجیحات فضایی، و فناوری‌های نوین هوش مصنوعی پیوند می‌دهد.",
    themesTitle: "محورهای پژوهشی",
    theme1Title: "طراحی مسکونی",
    theme1Text:
      "بررسی اینکه افراد چگونه فضاهای مسکونی را سازماندهی، استفاده، و تجربه می‌کنند.",
    theme2Title: "طراحی محاسباتی و هوش مصنوعی",
    theme2Text:
      "کاوش در اتوماسیون طراحی، سیستم‌های مولد، فرایندهای داده‌محور، و طراحی معماری پشتیبانی‌شده با هوش مصنوعی.",
    theme3Title: "رفتار انسان و شخصیت",
    theme3Text:
      "مطالعه اینکه چگونه ویژگی‌های شخصیتی و ترجیحات انسانی می‌توانند بر تصمیم‌های فضایی و معماری اثر بگذارند.",
    studiesTitle: "مطالعات پژوهشی فعلی",
    studyTitle: "ترجیحات طراحی مسکن بر اساس ویژگی‌های شخصیتی",
    studyText:
      "یک پرسشنامه تعاملی برای بررسی ارتباط میان ویژگی‌های شخصیتی پنج‌عاملی و ترجیحات افراد در مورد پلان آپارتمان، سازماندهی فضایی، و ویژگی‌های طراحی معماری.",
    duration: "۳۰ تا ۴۵ دقیقه",
    compensation: "کارت هدیه ۱۰ دلاری آمازون",
    languages: "انگلیسی و فارسی",
    institution: "ویرجینیا تک",
    participate: "شرکت در پژوهش",
    whyTitle: "چرا شرکت کنم؟",
    why1Title: "مشاهده خلاصه شخصیت‌شناسی",
    why1Text:
      "پس از ارسال پرسشنامه، خلاصه‌ای تصویری از پروفایل شخصیت‌شناسی پنج‌عاملی خود مشاهده می‌کنید.",
    why2Title: "کمک به پژوهش مسکن آینده",
    why2Text:
      "پاسخ‌های شما می‌تواند به توسعه روش‌های طراحی مسکن شخصی‌سازی‌شده و انسان‌محور کمک کند.",
    why3Title: "درخواست کارت هدیه",
    why3Text:
      "شرکت‌کنندگان واجد شرایط می‌توانند پس از تکمیل مطالعه، کارت هدیه ۱۰ دلاری آمازون درخواست کنند.",
    toolsTitle: "ابزارهای آینده",
    tool1: "تولیدکننده پلان با هوش مصنوعی",
    tool2: "تحلیل‌گر ترجیحات",
    tool3: "داشبورد پژوهشی",
    comingSoon: "به‌زودی",
    footerText:
      "آرکی-کد به عنوان بخشی از پژوهش‌های مرتبط با معماری، طراحی محاسباتی، و محیط‌های انسان‌محور توسعه داده می‌شود.",
  },
};

export default function Home() {
  const [lang, setLang] = useState<Lang>("en");
  const t = content[lang];
  const isFa = lang === "fa";

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-950 text-white"
    >
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <div className="text-xl font-black tracking-wide">Archi-Code</div>

          <div className="hidden gap-8 text-sm text-slate-300 md:flex">
            <a className="hover:text-white" href="#about">
              {t.navAbout}
            </a>
            <a className="hover:text-white" href="#themes">
              {t.navThemes}
            </a>
            <a className="hover:text-white" href="#studies">
              {t.navStudies}
            </a>
            <a className="hover:text-white" href="#tools">
              {t.navTools}
            </a>
          </div>

          <button
            onClick={() => setLang(isFa ? "en" : "fa")}
            className="rounded-full border border-white/20 px-4 py-2 text-sm text-slate-200 hover:bg-white/10"
          >
            {t.language}
          </button>
        </div>
      </nav>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2">
        <div>
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-blue-300">
            Research Platform
          </p>

          <h1 className="mb-6 text-5xl font-black leading-tight md:text-7xl">
            {t.heroTitle}
          </h1>

          <p className="mb-6 text-2xl font-semibold leading-10 text-blue-100">
            {t.heroSubtitle}
          </p>

          <p className="mb-10 max-w-xl text-lg leading-8 text-slate-300">
            {t.heroText}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#studies"
              className="rounded-2xl bg-blue-500 px-7 py-4 font-semibold shadow-lg shadow-blue-500/20 hover:bg-blue-400"
            >
              {t.primaryButton}
            </a>

            <a
              href="#about"
              className="rounded-2xl border border-white/20 px-7 py-4 font-semibold text-slate-200 hover:bg-white/10"
            >
              {t.secondaryButton}
            </a>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-5 rounded-[2rem] bg-blue-500/20 blur-3xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-white/10 shadow-2xl">
            <Image
              src="/images/hero-image.png"
              alt="AI-assisted architecture and personality-based spatial preferences"
              width={1200}
              height={900}
              priority
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-8 md:p-12">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-blue-300">
            About
          </p>
          <h2 className="mb-5 text-4xl font-bold">{t.aboutTitle}</h2>
          <p className="max-w-4xl text-lg leading-9 text-slate-300">
            {t.aboutText}
          </p>
        </div>
      </section>

      <section id="themes" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          {t.themesTitle}
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <Card icon="🏠" title={t.theme1Title} text={t.theme1Text} />
          <Card icon="🤖" title={t.theme2Title} text={t.theme2Text} />
          <Card icon="🧠" title={t.theme3Title} text={t.theme3Text} />
        </div>
      </section>

      <section id="studies" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          {t.studiesTitle}
        </h2>

        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/10 to-blue-500/10 p-8 shadow-xl md:p-12">
          <div className="grid gap-10 md:grid-cols-2">
            <div>
              <p className="mb-3 text-sm uppercase tracking-[0.3em] text-blue-300">
                Current Study
              </p>
              <h3 className="mb-5 text-3xl font-bold">{t.studyTitle}</h3>
              <p className="leading-8 text-slate-300">{t.studyText}</p>
            </div>

            <div className="grid gap-4">
              <Info label="Duration" value={t.duration} />
              <Info label="Compensation" value={t.compensation} />
              <Info label="Languages" value={t.languages} />
              <Info label="Institution" value={t.institution} />

              <button className="mt-4 rounded-2xl bg-blue-500 px-8 py-4 text-lg font-semibold hover:bg-blue-400">
                {t.participate}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">{t.whyTitle}</h2>

        <div className="grid gap-6 md:grid-cols-3">
          <Card icon="📊" title={t.why1Title} text={t.why1Text} />
          <Card icon="🏘️" title={t.why2Title} text={t.why2Text} />
          <Card icon="🎁" title={t.why3Title} text={t.why3Text} />
        </div>
      </section>

      <section id="tools" className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-10 text-center text-4xl font-bold">
          {t.toolsTitle}
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          <Tool title={t.tool1} comingSoon={t.comingSoon} />
          <Tool title={t.tool2} comingSoon={t.comingSoon} />
          <Tool title={t.tool3} comingSoon={t.comingSoon} />
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 text-sm text-slate-400 md:flex-row md:items-center md:justify-between">
          <p>{t.footerText}</p>
          <p>Virginia Tech · School of Architecture · Archi-Code</p>
        </div>
      </footer>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-slate-950/50 p-4">
      <p className="text-xs uppercase tracking-[0.2em] text-blue-300">
        {label}
      </p>
      <p className="mt-1 text-lg font-semibold">{value}</p>
    </div>
  );
}

function Card({
  icon,
  title,
  text,
}: {
  icon: string;
  title: string;
  text: string;
}) {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-white/[0.06] p-7 shadow-xl transition hover:-translate-y-1 hover:bg-white/[0.09]">
      <div className="mb-5 text-5xl">{icon}</div>
      <h3 className="mb-3 text-2xl font-bold">{title}</h3>
      <p className="leading-8 text-slate-300">{text}</p>
    </div>
  );
}

function Tool({
  title,
  comingSoon,
}: {
  title: string;
  comingSoon: string;
}) {
  return (
    <div className="rounded-[2rem] border border-dashed border-white/20 bg-white/[0.04] p-7 text-center">
      <p className="mb-4 text-sm uppercase tracking-[0.3em] text-blue-300">
        {comingSoon}
      </p>
      <h3 className="text-2xl font-bold">{title}</h3>
    </div>
  );
}