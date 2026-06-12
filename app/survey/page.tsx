"use client";

import { useMemo, useState } from "react";
import { surveyData } from "../../data/survey-data";

type Lang = "en" | "fa";
type AnswerValue = string | number;

const ui = {
  en: {
    title: "Personality-Based Residential Design Preferences",
    subtitle:
      "This prototype was generated from your Excel survey files. Database connection will be added in the next step.",
    language: "فارسی",
    start: "Start Survey",
    next: "Next",
    back: "Back",
    submit: "Submit Survey",
    review: "Review",
    sectionIntro: "Intro",
    sectionBfi: "Part 1 · BFI-44 Personality",
    sectionPlan: "Part 2 · Plan Design Questionnaire",
    sectionPart4: "Part 4 · Architectural Preferences",
    sectionReview: "Review & Submit",
    sectionResults: "Results",
    introTitle: "Welcome",
    introText:
      "You will answer personality and architectural preference questions. The survey includes an interactive 100 m² apartment area allocation question.",
    estimatedTime: "Estimated time: 30–45 minutes",
    areaTitle: "Interactive Area Allocation",
    areaText:
      "Define your preferred area distribution for a two-bedroom apartment with a total area of 100 m². The visualization updates automatically.",
    total: "Total",
    remaining: "Remaining",
    over: "The total assigned area is above 100 m². Please reduce one or more spaces.",
    bfiScale:
      "1 = Disagree strongly · 4 = Neutral · 7 = Agree strongly",
    choose: "Choose an option",
    optionalText: "Type your answer",
    resultsTitle: "Your Personality Summary",
    giftTitle: "Gift Card Request",
    giftText:
      "If you would like to request the $10 Amazon gift card, enter your email address below. This will later be stored separately from your survey responses.",
    emailPlaceholder: "Email address",
    savedLater:
      "Database and automatic gift-code assignment will be added in the next implementation step.",
    low: "Low",
    medium: "Medium",
    high: "High",
    completionNote:
      "This page currently runs locally. Your answers are not saved until we connect Supabase.",
  },
  fa: {
    title: "ترجیحات طراحی مسکن بر اساس ویژگی‌های شخصیتی",
    subtitle:
      "این نمونه اولیه بر اساس فایل‌های اکسل پرسشنامه شما ساخته شده است. اتصال به دیتابیس در گام بعدی اضافه می‌شود.",
    language: "English",
    start: "شروع پرسشنامه",
    next: "بعدی",
    back: "قبلی",
    submit: "ارسال پرسشنامه",
    review: "بازبینی",
    sectionIntro: "معرفی",
    sectionBfi: "بخش ۱ · شخصیت‌شناسی BFI-44",
    sectionPlan: "بخش ۲ · پرسشنامه طراحی پلان",
    sectionPart4: "بخش ۴ · ترجیحات معماری",
    sectionReview: "بازبینی و ارسال",
    sectionResults: "نتایج",
    introTitle: "خوش آمدید",
    introText:
      "در این پرسشنامه به سوالات شخصیت‌شناسی و ترجیحات معماری پاسخ می‌دهید. این پرسشنامه شامل یک سوال تعاملی برای تقسیم‌بندی مساحت آپارتمان ۱۰۰ متر مربعی است.",
    estimatedTime: "زمان تقریبی: ۳۰ تا ۴۵ دقیقه",
    areaTitle: "تقسیم‌بندی تعاملی مساحت",
    areaText:
      "تقسیم‌بندی دلخواه خود را برای یک آپارتمان دوخوابه با مساحت کل ۱۰۰ متر مربع مشخص کنید. نمودار به صورت خودکار به‌روزرسانی می‌شود.",
    total: "مجموع",
    remaining: "باقی‌مانده",
    over: "مجموع مساحت‌های واردشده بیشتر از ۱۰۰ متر مربع است. لطفاً یک یا چند فضا را کاهش دهید.",
    bfiScale:
      "۱ = کاملاً مخالفم · ۴ = نظری ندارم · ۷ = کاملاً موافقم",
    choose: "یک گزینه را انتخاب کنید",
    optionalText: "پاسخ خود را بنویسید",
    resultsTitle: "خلاصه شخصیت‌شناسی شما",
    giftTitle: "درخواست کارت هدیه",
    giftText:
      "اگر مایل هستید کارت هدیه ۱۰ دلاری آمازون دریافت کنید، ایمیل خود را وارد کنید. در مرحله بعد، این ایمیل جدا از پاسخ‌های پژوهشی ذخیره خواهد شد.",
    emailPlaceholder: "آدرس ایمیل",
    savedLater:
      "اتصال دیتابیس و اختصاص خودکار کد هدیه در گام بعدی پیاده‌سازی می‌شود.",
    low: "پایین",
    medium: "متوسط",
    high: "بالا",
    completionNote:
      "این صفحه فعلاً به صورت محلی اجرا می‌شود. پاسخ‌ها تا زمان اتصال Supabase ذخیره نمی‌شوند.",
  },
};

const traitLabels = {
  Extraversion: { en: "Extraversion", fa: "برون‌گرایی" },
  Agreeableness: { en: "Agreeableness", fa: "توافق‌پذیری" },
  Conscientiousness: { en: "Conscientiousness", fa: "وظیفه‌شناسی" },
  Neuroticism: { en: "Neuroticism", fa: "روان‌رنجوری" },
  Openness: { en: "Openness", fa: "گشودگی نسبت به تجربه" },
};

const optionFa: Record<string, string> = {
  "Yes": "بله",
  "No": "خیر",
  "Adjacent / Connected": "مجاور / متصل",
  "Separate": "جدا",
  "Close": "نزدیک",
  "Neutral": "خنثی",
  "Far": "دور",
  "Low": "پایین",
  "Medium": "متوسط",
  "High": "بالا",
  "Option 1": "گزینه ۱",
  "Option 2": "گزینه ۲",
  "Option 3": "گزینه ۳",
  "Option 4": "گزینه ۴",
  "Dining area": "فضای غذاخوری",
  "Library / reading space": "کتابخانه / فضای مطالعه",
  "Workspace": "فضای کار",
  "Storage": "انبار",
  "Laundry": "رخت‌شوی‌خانه",
  "Meditation / relaxation space": "فضای مراقبه / آرامش",
  "Play area": "فضای بازی",
  "Exercise / fitness area": "فضای ورزش",
  "Other": "سایر",
  "Bedroom": "اتاق خواب",
  "Living room": "اتاق نشیمن",
  "Kitchen": "آشپزخانه",
  "Near entrance": "نزدیک ورودی",
  "Separate room / area": "اتاق / فضای جداگانه",
  "Integrated into an existing space": "ادغام‌شده در یک فضای موجود",
  "Separate area": "فضای جداگانه",
  "More privacy": "حریم خصوصی بیشتر",
  "More openness": "بازبودن بیشتر",
  "Better circulation clarity": "خوانایی بهتر مسیر حرکت",
  "More efficient use of space": "استفاده کارآمدتر از فضا",
  "Better separation between public and private zones": "جدایی بهتر میان فضاهای عمومی و خصوصی",
  "Visual connection to living space": "ارتباط بصری با فضای نشیمن",
  "Separation from noise / smell / privacy": "جدایی از نظر صدا / بو / حریم خصوصی",
  "Small": "کوچک",
  "Large": "بزرگ",
  "One large window": "یک پنجره بزرگ",
  "Multiple smaller windows": "چند پنجره کوچک‌تر",
  "Corner window": "پنجره گوشه‌ای",
  "Full-height glazing": "شیشه‌کاری تمام‌ارتفاع",
  "Centered on wall": "در مرکز دیوار",
  "Near corner": "نزدیک گوشه",
  "Facing main view": "رو به منظره اصلی",
  "High clerestory": "پنجره بالای دیوار",
  "Mixed placement": "جانمایی ترکیبی",
  "More natural light": "نور طبیعی بیشتر",
  "Open and connected spaces": "فضاهای باز و متصل",
  "Separated and controlled spaces": "فضاهای جدا و کنترل‌شده",
  "Flexible and multi-functional": "انعطاف‌پذیر و چندعملکردی",
  "Fixed and clearly defined": "ثابت و کاملاً تعریف‌شده",
  "Larger floor area": "مساحت کف بیشتر",
  "Higher ceiling": "سقف بلندتر",
  "Rest and relaxation": "استراحت و آرامش",
  "Social interaction": "تعامل اجتماعی",
  "Focus and productivity": "تمرکز و بهره‌وری",
  "Comfort and coziness": "راحتی و صمیمیت",
  "Openness and freedom": "بازبودن و آزادی",
  "Privacy and retreat": "حریم خصوصی و خلوت",
  "Multi-functional use": "استفاده چندعملکردی",
  "Intimate and compact": "صمیمی و فشرده",
  "Balanced and proportionate": "متعادل و متناسب",
  "Open and expansive": "باز و گسترده",
  "Tall and vertical": "بلند و عمودی",
  "Wide and horizontal": "گسترده و افقی",
  "Clearly separated": "کاملاً جدا",
  "Gently connected": "اتصال نرم و تدریجی",
  "Visually connected but functionally distinct": "از نظر بصری متصل اما از نظر عملکردی متمایز",
  "Open and continuous": "باز و پیوسته",
  "Function-specific (fixed use)": "عملکرد مشخص و ثابت",
  "A balance of both": "تعادل میان هر دو",
  "More open and connected": "بازتر و متصل‌تر",
  "More separated and controlled": "جدا‌تر و کنترل‌شده‌تر",
  "Flexible and adaptable": "انعطاف‌پذیر و سازگار",
  "Clearly defined and stable": "تعریف‌شده و پایدار",
  "Warm and natural (e.g., wood, soft textures)": "گرم و طبیعی، مانند چوب و بافت‌های نرم",
  "Minimal and smooth": "مینیمال و صاف",
  "Textured and aged (patina-rich)": "بافت‌دار و دارای پاتینا",
  "Clean and reflective": "تمیز و بازتابنده",
  "Mixed and layered": "ترکیبی و لایه‌مند",
  "Not important": "مهم نیست",
  "Slightly important": "کمی مهم",
  "Moderately important": "تا حدی مهم",
  "Very important": "بسیار مهم",
  "Warm tones": "رنگ‌های گرم",
  "Neutral tones": "رنگ‌های خنثی",
  "Cool tones": "رنگ‌های سرد",
  "High contrast": "کنتراست بالا",
  "Soft and low contrast": "نرم و کم‌کنتراست",
  "Soft and diffused": "نرم و پخش‌شده",
  "Direct and bright": "مستقیم و روشن",
  "Warm and low-contrast": "گرم و کم‌کنتراست",
  "Dramatic and high-contrast": "دراماتیک و پرکنتراست",
  "Balanced natural and artificial light": "تعادل میان نور طبیعی و مصنوعی",
  "Creating calmness": "ایجاد آرامش",
  "Enhancing spatial perception (making space feel larger)": "تقویت ادراک فضایی و بزرگ‌تر نشان دادن فضا",
  "Supporting activity and focus": "حمایت از فعالیت و تمرکز",
  "Creating intimacy": "ایجاد صمیمیت",
  "Connecting interior to exterior": "اتصال داخل به بیرون",
  "Calm and ordered": "آرام و منظم",
  "Dynamic and expressive": "پویا و بیانی",
  "Soft and flowing (curved)": "نرم و سیال",
  "Clear and geometric": "شفاف و هندسی",
  "Minimal and restrained": "مینیمال و کنترل‌شده",
  "Horizontal emphasis": "تأکید افقی",
  "Vertical emphasis": "تأکید عمودی",
  "Balanced": "متعادل",
  "Very calm and consistent": "بسیار آرام و یکنواخت",
  "Moderately varied": "تنوع متوسط",
  "Dynamic and changing": "پویا و متغیر",
  "Repetition and consistency": "تکرار و یکنواختی",
  "Variation and contrast": "تنوع و تضاد",
  "Soft and gradual transitions": "گذار نرم و تدریجی",
  "Sharp and clear transitions": "گذار تیز و واضح",
  "Gradual blending": "ترکیب تدریجی",
  "Mixed strategies": "راهبردهای ترکیبی",
  "Strong contrast": "تضاد قوی",
  "Smooth gradient": "گرادیان نرم",
  "Clearly separated from outside": "کاملاً جدا از بیرون",
  "Connected through views and light": "متصل از طریق دید و نور",
  "Gradually blended (inside–outside continuity)": "ترکیب تدریجی داخل و بیرون",
  "One large opening": "یک بازشو بزرگ",
  "Multiple smaller openings": "چند بازشوی کوچک‌تر",
  "Limited openings for privacy": "بازشوهای محدود برای حفظ حریم خصوصی",
  "Ocean / water": "دریا / آب",
  "Forest / natural landscape": "جنگل / منظر طبیعی",
  "Urban / city view": "منظر شهری",
  "Mountain": "کوهستان",
  "Courtyard / internal garden": "حیاط / باغ داخلی",
  "Indoor plants": "گیاهان داخلی",
  "Water features (fountain, waterfall)": "عناصر آبی مانند آب‌نما",
  "Natural materials": "مصالح طبیعی",
  "Strong daylight presence": "حضور قوی نور روز",
  "Green walls / vertical garden": "دیوار سبز / باغ عمودی",
};

const steps = ["intro", "bfi", "plan", "part4", "review", "results"] as const;

export default function SurveyPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Record<string, AnswerValue>>({});
  const [email, setEmail] = useState("");
  const t = ui[lang];
  const isFa = lang === "fa";

  const scores = useMemo(() => calculateScores(answers), [answers]);

  const setAnswer = (id: string, value: AnswerValue) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const currentStep = steps[step];

  return (
    <main
      dir={isFa ? "rtl" : "ltr"}
      className="min-h-screen bg-slate-950 text-white"
    >
      <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a href="/" className="text-xl font-black">
            Archi-Code
          </a>
          <button
            onClick={() => setLang(isFa ? "en" : "fa")}
            className="rounded-full border border-white/20 px-4 py-2 text-sm"
          >
            {t.language}
          </button>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-10">
        <div className="mb-8">
          <p className="mb-2 text-sm uppercase tracking-[0.3em] text-blue-300">
            Current Study
          </p>
          <h1 className="text-4xl font-black">{t.title}</h1>
          <p className="mt-4 max-w-3xl leading-8 text-slate-300">{t.subtitle}</p>
        </div>

        <StepBar step={step} setStep={setStep} lang={lang} />

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6 shadow-xl md:p-10">
          {currentStep === "intro" && <Intro lang={lang} />}

          {currentStep === "bfi" && (
            <BfiSection lang={lang} answers={answers} setAnswer={setAnswer} />
          )}

          {currentStep === "plan" && (
            <PlanSection lang={lang} answers={answers} setAnswer={setAnswer} />
          )}

          {currentStep === "part4" && (
            <Part4Section lang={lang} answers={answers} setAnswer={setAnswer} />
          )}

          {currentStep === "review" && (
            <ReviewSection lang={lang} answers={answers} scores={scores} />
          )}

          {currentStep === "results" && (
            <ResultsSection
              lang={lang}
              scores={scores}
              email={email}
              setEmail={setEmail}
            />
          )}
        </div>

        <div className="mt-8 flex justify-between">
          <button
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(0, s - 1))}
            className="rounded-2xl border border-white/20 px-6 py-3 disabled:opacity-30"
          >
            {t.back}
          </button>

          {step < steps.length - 2 ? (
            <button
              onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
              className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold hover:bg-blue-400"
            >
              {t.next}
            </button>
          ) : step === steps.length - 2 ? (
            <button
              onClick={() => setStep(steps.length - 1)}
              className="rounded-2xl bg-emerald-500 px-6 py-3 font-semibold hover:bg-emerald-400"
            >
              {t.submit}
            </button>
          ) : (
            <a
              href="/"
              className="rounded-2xl bg-blue-500 px-6 py-3 font-semibold hover:bg-blue-400"
            >
              Archi-Code Home
            </a>
          )}
        </div>
      </div>
    </main>
  );
}

function StepBar({
  step,
  setStep,
  lang,
}: {
  step: number;
  setStep: (step: number) => void;
  lang: Lang;
}) {
  const t = ui[lang];
  const labels = [
    t.sectionIntro,
    t.sectionBfi,
    t.sectionPlan,
    t.sectionPart4,
    t.sectionReview,
    t.sectionResults,
  ];

  return (
    <div className="grid gap-2 md:grid-cols-6">
      {labels.map((label, index) => (
        <button
          key={label}
          onClick={() => setStep(index)}
          className={`rounded-2xl border px-3 py-3 text-sm ${
            index === step
              ? "border-blue-400 bg-blue-500/20 text-white"
              : "border-white/10 bg-white/[0.04] text-slate-300"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

function Intro({ lang }: { lang: Lang }) {
  const t = ui[lang];
  return (
    <section>
      <h2 className="mb-4 text-3xl font-bold">{t.introTitle}</h2>
      <p className="max-w-3xl leading-8 text-slate-300">{t.introText}</p>
      <p className="mt-6 rounded-2xl bg-blue-500/10 p-4 text-blue-100">
        {t.estimatedTime}
      </p>
      <p className="mt-4 text-sm text-amber-200">{t.completionNote}</p>
    </section>
  );
}

function BfiSection({
  lang,
  answers,
  setAnswer,
}: {
  lang: Lang;
  answers: Record<string, AnswerValue>;
  setAnswer: (id: string, value: AnswerValue) => void;
}) {
  const t = ui[lang];
  return (
    <section>
      <h2 className="mb-3 text-3xl font-bold">{t.sectionBfi}</h2>
      <p className="mb-8 text-slate-300">{t.bfiScale}</p>

      <div className="space-y-5">
        {surveyData.bfiQuestions.map((q) => (
          <div
            key={q.id}
            className="rounded-2xl border border-white/10 bg-slate-950/40 p-5"
          >
            <p className="mb-4 leading-8">
              <span className="text-blue-300">{q.number}. </span>
              {lang === "fa" ? q.textFa : q.text}
            </p>
            <div className="grid grid-cols-7 gap-2">
              {[1, 2, 3, 4, 5, 6, 7].map((value) => (
                <button
                  key={value}
                  onClick={() => setAnswer(q.id, value)}
                  className={`rounded-xl border py-3 ${
                    Number(answers[q.id]) === value
                      ? "border-blue-400 bg-blue-500 text-white"
                      : "border-white/10 bg-white/[0.04] text-slate-300"
                  }`}
                >
                  {value}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PlanSection({
  lang,
  answers,
  setAnswer,
}: {
  lang: Lang;
  answers: Record<string, AnswerValue>;
  setAnswer: (id: string, value: AnswerValue) => void;
}) {
  const groups = groupBySection(surveyData.planQuestions as unknown as SurveyQuestion[]);
  const isFa = lang === "fa";
  return (
    <section>
      <h2 className="mb-6 text-3xl font-bold">{ui[lang].sectionPlan}</h2>
      <AreaAllocation lang={lang} answers={answers} setAnswer={setAnswer} />

      <div className="mt-10 space-y-8">
        {groups.map((group) => (
          <div key={group.title} className="rounded-[2rem] border border-white/10 p-6">
            <h3 className="mb-5 text-2xl font-bold">
              {isFa ? group.titleFa : group.title}
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {group.questions.map((q) => (
                <QuestionControl
                  key={q.id}
                  lang={lang}
                  question={q}
                  answers={answers}
                  setAnswer={setAnswer}
                  optionsSource={surveyData.planOptions}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function AreaAllocation({
  lang,
  answers,
  setAnswer,
}: {
  lang: Lang;
  answers: Record<string, AnswerValue>;
  setAnswer: (id: string, value: AnswerValue) => void;
}) {
  const t = ui[lang];
  const values = surveyData.areaSpaces.map((space) => ({
    ...space,
    value: Number(answers[`area_${space.id}`] || 0),
  }));

  const getSpace = (id: string) =>
    values.find((space) => space.id === id) ?? {
      id,
      label: id,
      labelFa: id,
      color: "#64748b",
      value: 0,
    };

  const living = getSpace("living");
  const bedroom1 = getSpace("bedroom1");
  const bedroom2 = getSpace("bedroom2");
  const kitchen = getSpace("kitchen");
  const bathroom = getSpace("bathroom");
  const guestToilet = getSpace("guestToilet");
  const other = getSpace("other");

  const total = values.reduce((sum, item) => sum + item.value, 0);
  const remaining = Math.max(0, 100 - total);
  const scaleTotal = total > 100 ? total : 100;

  const labelOf = (space: { label: string; labelFa: string }) =>
    lang === "fa" ? space.labelFa : space.label;

  const bedroomsTotal = bedroom1.value + bedroom2.value;
  const kitchenBathroomTotal = kitchen.value + bathroom.value;
  const guestOtherTotal = guestToilet.value + other.value;

  const columns = [
    {
      id: "living",
      value: living.value,
      content: (
        <SingleSpaceBlock
          label={labelOf(living)}
          value={living.value}
          color={living.color}
        />
      ),
    },
    {
      id: "bedrooms",
      value: bedroomsTotal,
      content: (
        <StackedSpaceBlock
          spaces={[
            {
              id: bedroom1.id,
              label: labelOf(bedroom1),
              value: bedroom1.value,
              color: bedroom1.color,
            },
            {
              id: bedroom2.id,
              label: labelOf(bedroom2),
              value: bedroom2.value,
              color: bedroom2.color,
            },
          ]}
        />
      ),
    },
    {
      id: "kitchen-bathroom",
      value: kitchenBathroomTotal,
      content: (
        <StackedSpaceBlock
          spaces={[
            {
              id: kitchen.id,
              label: labelOf(kitchen),
              value: kitchen.value,
              color: kitchen.color,
            },
            {
              id: bathroom.id,
              label: labelOf(bathroom),
              value: bathroom.value,
              color: bathroom.color,
            },
          ]}
        />
      ),
    },
    {
      id: "guest-other",
      value: guestOtherTotal,
      content: (
        <StackedSpaceBlock
          spaces={[
            {
              id: guestToilet.id,
              label: labelOf(guestToilet),
              value: guestToilet.value,
              color: guestToilet.color,
            },
            {
              id: other.id,
              label: labelOf(other),
              value: other.value,
              color: other.color,
            },
          ]}
        />
      ),
    },
  ].filter((column) => column.value > 0);

  return (
    <div className="rounded-[2rem] border border-blue-400/20 bg-blue-500/10 p-6">
      <h3 className="mb-3 text-2xl font-bold">{t.areaTitle}</h3>
      <p className="mb-6 leading-8 text-slate-300">{t.areaText}</p>

      <div className="grid gap-8 md:grid-cols-2">
        <div className="space-y-4">
          {values.map((space) => (
            <label key={space.id} className="block">
              <div className="mb-2 flex items-center justify-between">
                <span>{lang === "fa" ? space.labelFa : space.label}</span>
                <span className="text-sm text-slate-400">m²</span>
              </div>
              <input
                type="number"
                min={0}
                max={100}
                value={answers[`area_${space.id}`] || ""}
                onChange={(e) => setAnswer(`area_${space.id}`, Number(e.target.value))}
                className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-400"
              />
            </label>
          ))}
        </div>

        <div>
          <div className="mb-4 flex justify-between text-sm">
            <span>
              {t.total}: <b>{total.toFixed(1)} m²</b>
            </span>
            <span>
              {t.remaining}: <b>{remaining.toFixed(1)} m²</b>
            </span>
          </div>

          <div className="flex h-80 overflow-hidden rounded-[2rem] border border-white/10 bg-slate-800">
            {total === 0 ? (
              <div className="flex h-full w-full items-center justify-center p-6 text-center text-sm leading-7 text-slate-300">
                {lang === "fa"
                  ? "با وارد کردن مساحت فضاها، پیش‌نمایش تقسیم‌بندی آپارتمان در این بخش نمایش داده می‌شود."
                  : "Enter area values to generate the apartment area preview."}
              </div>
            ) : (
              <>
                {columns.map((column) => (
                  <div
                    key={column.id}
                    className="h-full border-r border-slate-950/40 last:border-r-0"
                    style={{
                      width: `${(column.value / scaleTotal) * 100}%`,
                    }}
                  >
                    {column.content}
                  </div>
                ))}

                {total <= 100 && remaining > 0 && (
                  <div
                    className="flex h-full items-center justify-center bg-slate-700 p-2 text-center text-xs text-slate-300"
                    style={{ width: `${remaining}%` }}
                  >
                    {t.remaining}
                  </div>
                )}
              </>
            )}
          </div>

          {total > 100 && (
            <p className="mt-4 rounded-2xl bg-red-500/20 p-4 text-red-100">
              {t.over}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function SingleSpaceBlock({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div
      title={`${label}: ${value} m²`}
      className="flex h-full w-full items-center justify-center p-2 text-center text-xs font-semibold text-white"
      style={{ backgroundColor: color }}
    >
      <span className="rounded bg-black/35 px-2 py-1 leading-5">
        {label}
        <br />
        {value} m²
      </span>
    </div>
  );
}

function StackedSpaceBlock({
  spaces,
}: {
  spaces: { id: string; label: string; value: number; color: string }[];
}) {
  const visibleSpaces = spaces.filter((space) => space.value > 0);
  const total = visibleSpaces.reduce((sum, space) => sum + space.value, 0);

  return (
    <div className="flex h-full w-full flex-col">
      {visibleSpaces.map((space) => (
        <div
          key={space.id}
          title={`${space.label}: ${space.value} m²`}
          className="flex min-h-8 items-center justify-center border-b border-slate-950/40 p-2 text-center text-xs font-semibold text-white last:border-b-0"
          style={{
            height: `${total > 0 ? (space.value / total) * 100 : 0}%`,
            backgroundColor: space.color,
          }}
        >
          <span className="rounded bg-black/35 px-2 py-1 leading-5">
            {space.label}
            <br />
            {space.value} m²
          </span>
        </div>
      ))}
    </div>
  );
}

function Part4Section({
  lang,
  answers,
  setAnswer,
}: {
  lang: Lang;
  answers: Record<string, AnswerValue>;
  setAnswer: (id: string, value: AnswerValue) => void;
}) {
  return (
    <section>
      <h2 className="mb-6 text-3xl font-bold">{ui[lang].sectionPart4}</h2>

      <div className="space-y-8">
        {surveyData.part4Sections.map((space) => (
          <div key={space.id} className="rounded-[2rem] border border-white/10 p-6">
            <h3 className="mb-5 text-2xl font-bold">
              {lang === "fa" ? space.titleFa : space.title}
            </h3>
            <div className="grid gap-5 md:grid-cols-2">
              {space.questions.map((q) => (
                <QuestionControl
                  key={q.id}
                  lang={lang}
                  question={q as unknown as SurveyQuestion}
                  answers={answers}
                  setAnswer={setAnswer}
                  optionsSource={surveyData.part4Options}
                />
              ))}
            </div>
          </div>
        ))}

        <div className="rounded-[2rem] border border-white/10 p-6">
          <h3 className="mb-5 text-2xl font-bold">
            {lang === "fa" ? "ترجیحات کلی" : "Global Preferences"}
          </h3>
          <div className="grid gap-5 md:grid-cols-2">
            {surveyData.globalQuestions.map((q) => (
              <QuestionControl
                key={q.id}
                lang={lang}
                question={q as unknown as SurveyQuestion}
                answers={answers}
                setAnswer={setAnswer}
                optionsSource={surveyData.part4Options}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

type SurveyQuestion = {
  id: string;
  text: string;
  textFa?: string;
  type: string;
  optionsKey?: string | null;
  section?: string;
  sectionFa?: string;
};

function QuestionControl({
  lang,
  question,
  answers,
  setAnswer,
  optionsSource,
}: {
  lang: Lang;
  question: SurveyQuestion;
  answers: Record<string, AnswerValue>;
  setAnswer: (id: string, value: AnswerValue) => void;
  optionsSource: Record<string, readonly string[]>;
}) {
  const label = lang === "fa" && question.textFa ? question.textFa : question.text;

  if (question.type === "text") {
    return (
      <label className="block">
        <span className="mb-2 block leading-7">{label}</span>
        <textarea
          value={String(answers[question.id] || "")}
          onChange={(e) => setAnswer(question.id, e.target.value)}
          placeholder={ui[lang].optionalText}
          className="min-h-28 w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-400"
        />
      </label>
    );
  }

  const options = question.optionsKey ? optionsSource[question.optionsKey] || [] : [];

  return (
    <label className="block">
      <span className="mb-2 block leading-7">{label}</span>
      <select
        value={String(answers[question.id] || "")}
        onChange={(e) => setAnswer(question.id, e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-400"
      >
        <option value="">{ui[lang].choose}</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {lang === "fa" ? optionFa[option] || option : option}
          </option>
        ))}
      </select>
    </label>
  );
}

function ReviewSection({
  lang,
  answers,
  scores,
}: {
  lang: Lang;
  answers: Record<string, AnswerValue>;
  scores: TraitScore[];
}) {
  return (
    <section>
      <h2 className="mb-6 text-3xl font-bold">{ui[lang].sectionReview}</h2>
      <p className="mb-6 text-slate-300">
        {lang === "fa"
          ? "در این مرحله نسخه اولیه امتیازهای شخصیت‌شناسی نمایش داده می‌شود. در گام بعدی، ذخیره‌سازی پاسخ‌ها و صفحه بازبینی کامل‌تر اضافه خواهد شد."
          : "This prototype shows preliminary personality scores. In the next step, we will add database storage and a more complete review page."}
      </p>

      <PersonalityChart lang={lang} scores={scores} />

      <div className="mt-8 rounded-2xl bg-slate-950/50 p-5 text-sm text-slate-300">
        {Object.keys(answers).length}{" "}
        {lang === "fa" ? "پاسخ در این صفحه ثبت شده است." : "answers are currently stored in this local page state."}
      </div>
    </section>
  );
}

function ResultsSection({
  lang,
  scores,
  email,
  setEmail,
}: {
  lang: Lang;
  scores: TraitScore[];
  email: string;
  setEmail: (value: string) => void;
}) {
  const t = ui[lang];
  return (
    <section>
      <h2 className="mb-6 text-3xl font-bold">{t.resultsTitle}</h2>
      <PersonalityChart lang={lang} scores={scores} />

      <div className="mt-10 rounded-[2rem] border border-white/10 bg-white/[0.06] p-6">
        <h3 className="mb-3 text-2xl font-bold">{t.giftTitle}</h3>
        <p className="mb-5 leading-8 text-slate-300">{t.giftText}</p>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.emailPlaceholder}
          className="w-full rounded-xl border border-white/10 bg-slate-950 px-4 py-3 text-white outline-none focus:border-blue-400 md:max-w-md"
        />
        <p className="mt-4 text-sm text-amber-200">{t.savedLater}</p>
      </div>
    </section>
  );
}

type TraitScore = {
  trait: keyof typeof traitLabels;
  score: number | null;
  level: "low" | "medium" | "high" | "incomplete";
};

function PersonalityChart({ lang, scores }: { lang: Lang; scores: TraitScore[] }) {
  const t = ui[lang];

  return (
    <div className="space-y-4">
      {scores.map((item) => {
        const label = traitLabels[item.trait][lang];
        const width = item.score ? (item.score / 7) * 100 : 0;
        return (
          <div key={item.trait} className="rounded-2xl bg-slate-950/50 p-4">
            <div className="mb-2 flex justify-between">
              <span className="font-semibold">{label}</span>
              <span className="text-slate-300">
                {item.score ? item.score.toFixed(2) : "—"} / 7 ·{" "}
                {item.level === "incomplete"
                  ? "—"
                  : item.level === "low"
                  ? t.low
                  : item.level === "medium"
                  ? t.medium
                  : t.high}
              </span>
            </div>
            <div className="h-3 overflow-hidden rounded-full bg-slate-800">
              <div
                className="h-full rounded-full bg-blue-400"
                style={{ width: `${width}%` }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function calculateScores(answers: Record<string, AnswerValue>): TraitScore[] {
  return Object.entries(surveyData.traitItems).map(([trait, items]) => {
    const values = (items as readonly number[])
      .map((item) => {
        const questionNumber = Math.abs(item);
        const raw = Number(answers[`bfi_${String(questionNumber).padStart(2, "0")}`]);
        if (!raw) return null;
        return item < 0 ? 8 - raw : raw;
      })
      .filter((value): value is number => value !== null);

    if (!values.length) {
      return { trait: trait as keyof typeof traitLabels, score: null, level: "incomplete" };
    }

    const score = values.reduce((sum, value) => sum + value, 0) / values.length;
    const level = score <= 3 ? "low" : score <= 5 ? "medium" : "high";
    return { trait: trait as keyof typeof traitLabels, score, level };
  });
}

function groupBySection(questions: SurveyQuestion[]) {
  const groups: {
    title: string;
    titleFa: string;
    questions: SurveyQuestion[];
  }[] = [];

  for (const question of questions) {
    const title = question.section || "Questions";
    const titleFa = question.sectionFa || title;
    let group = groups.find((item) => item.title === title);
    if (!group) {
      group = { title, titleFa, questions: [] };
      groups.push(group);
    }
    group.questions.push(question);
  }

  return groups;
}
