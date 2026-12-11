import { TavanaEvent } from "@/types/wordpress";

const WP_API_URL = process.env.NEXT_PUBLIC_WP_API_URL || "";

export const MOCK_EVENTS: TavanaEvent[] = [
  {
    id: "evt-tavana-01",
    slug: "problem-validation-team-formation",
    title: "کارگاه اعتبارسنجی مسئله و تشکیل تیم‌های میان‌رشته‌ای",
    summary:
      "در این نشست عملی، دانشجویان مستعد از رشته‌های گوناگون روی چالش‌های واقعی صنعت تمرکز می‌کنند، پروفایل استعداد خود را تکمیل می‌کنند و تیم‌های اولیه را شکل می‌دهند.",
    stage: "توانمندسازی و تیم‌سازی",
    holderName: "باشگاه توانا با همکاری انجمن‌های علمی مهندسی",
    venue: "دانشگاه فردوسی مشهد، تالار فرهیختگان معاونت فرهنگی",
    format: "in_person",
    dateFa: "۴ آذر ۱۴۰۵",
    startsAt: "۱۵:۰۰",
    endsAt: "۱۹:۰۰",
    priceIrr: 1500000,
    studentPriceIrr: 750000,
    capacity: 60,
    registeredCount: 48,
    coverUrl:
      "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=85",
    cardNumber: "۶۰۳۷-۹۹۷۵-۹۹۱۲-۳۴۵۶",
    sessions: [
      { time: "۱۵:۰۰ تا ۱۶:۱۵", title: "سنجش مسئله و تفکیک ایده خام از فرصت واقعی" },
      { time: "۱۶:۱۵ تا ۱۷:۳۰", title: "هم‌رسانی مهارت‌های مکمل بر پایه نقشه استعداد" },
      { time: "۱۷:۳۰ تا ۱۹:۰۰", title: "تدوین بوم اولیه و ثبت در سامانه دبیرخانه" },
    ],
  },
  {
    id: "evt-tavana-02",
    slug: "team-readiness-assessment",
    title: "نشست ارزیابی آمادگی تیم‌ها و تکمیل پرونده ارجاع",
    summary:
      "توانا شتاب‌دهنده موازی نیست؛ درگاه آماده‌سازی و هدایت است. در این نشست، بلوغ ایده و وضعیت نمونه اولیه تیم‌ها بررسی می‌شود تا پرونده ارجاع تدوین شود.",
    stage: "ارزیابی و پرونده ارجاع",
    holderName: "کمیته تخصصی ارزیابی و گروه انفورماتیک توانا",
    venue: "دانشگاه فردوسی مشهد، فضای هم‌کوشی باشگاه توانا",
    format: "in_person",
    dateFa: "۱۲ آذر ۱۴۰۵",
    startsAt: "۱۴:۰۰",
    endsAt: "۱۸:۰۰",
    priceIrr: 0,
    studentPriceIrr: 0,
    capacity: 40,
    registeredCount: 31,
    coverUrl:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?auto=format&fit=crop&w=1200&q=85",
    cardNumber: "۶۰۳۷-۹۹۷۵-۹۹۱۲-۳۴۵۶",
    sessions: [
      { time: "۱۴:۰۰ تا ۱۵:۳۰", title: "ممیزی شاخص‌های بلوغ تیم و نمونه اولیه" },
      { time: "۱۵:۳۰ تا ۱۷:۰۰", title: "جلسه اختصاصی با منتورهای صنعتی و تخصصی" },
      { time: "۱۷:۰۰ تا ۱۸:۰۰", title: "تعیین مرکز مقصد پیشنهادی و ثبت پرونده" },
    ],
  },
  {
    id: "evt-tavana-03",
    slug: "mashhad-innovation-ecosystem",
    title: "رویداد پیوند استعدادهای فردوسی با زیست‌بوم نوآوری مشهد",
    summary:
      "نشست مشترک نمایندگان مراکز رشد، پارک علم و فناوری و مدیران صنعتی برای آشنایی با معیارهای پذیرش مراکز مقصد و مسیر تبدیل ایده به محصول.",
    stage: "شبکه‌سازی زیست‌بوم",
    holderName: "شورای راهبری باشگاه توانا و شبکه انجمن‌های علمی",
    venue: "دانشگاه فردوسی مشهد، آمفی‌تئاتر دانشکده مهندسی",
    format: "in_person",
    dateFa: "۲۱ آذر ۱۴۰۵",
    startsAt: "۱۶:۰۰",
    endsAt: "۲۰:۰۰",
    priceIrr: 2000000,
    studentPriceIrr: 1000000,
    capacity: 120,
    registeredCount: 94,
    coverUrl:
      "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=85",
    cardNumber: "۶۰۳۷-۹۹۷۵-۹۹۱۲-۳۴۵۶",
    sessions: [
      { time: "۱۶:۰۰ تا ۱۷:۱۵", title: "ارائه نقشه استعداد و گزارش ارجاع" },
      { time: "۱۷:۱۵ تا ۱۸:۴۵", title: "پنل مدیران مراکز رشد" },
      { time: "۱۸:۴۵ تا ۲۰:۰۰", title: "شبکه‌سازی و گفتگو با منتورها" },
    ],
  },
  {
    id: "evt-tavana-04",
    slug: "intelligent-systems-bootcamp",
    title: "بوت‌کمپ طراحی سیستم‌های هوشمند و اتوماسیون فرآیند",
    summary:
      "کارگاه عملی ویژه دانشجویان علاقه‌مند به حل مسائل فنی و پیاده‌سازی سامانه‌های داده‌محور؛ خروجی این دوره مستقیماً در پروفایل استعداد ثبت می‌شود.",
    stage: "استعدادیابی و مهارت‌افزایی",
    holderName: "گروه انفورماتیک باشگاه توانا",
    venue: "دانشگاه فردوسی مشهد، آزمایشگاه مرکزی رایانه",
    format: "hybrid",
    dateFa: "۲۷ آذر ۱۴۰۵",
    startsAt: "۰۹:۰۰",
    endsAt: "۱۳:۳۰",
    priceIrr: 1800000,
    studentPriceIrr: 900000,
    capacity: 45,
    registeredCount: 39,
    coverUrl:
      "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=85",
    cardNumber: "۶۰۳۷-۹۹۷۵-۹۹۱۲-۳۴۵۶",
    sessions: [
      { time: "۰۹:۰۰ تا ۱۰:۳۰", title: "معماری سامانه‌های هوشمند" },
      { time: "۱۰:۳۰ تا ۱۲:۰۰", title: "پیاده‌سازی عملی" },
      { time: "۱۲:۰۰ تا ۱۳:۳۰", title: "ارزیابی منتورها" },
    ],
  },
];

export async function getEvents(): Promise<TavanaEvent[]> {
  if (!WP_API_URL) {
    return MOCK_EVENTS;
  }

  try {
    const res = await fetch(`${WP_API_URL}/wp/v2/events?_embed`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return MOCK_EVENTS;
    const data = await res.json();
    return data.length ? data : MOCK_EVENTS;
  } catch {
    return MOCK_EVENTS;
  }
}