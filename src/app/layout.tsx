import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const dastkhatBar = localFont({
  src: "../fonts/DastkhatBarFaNum-Variable.woff2",
  variable: "--font-dastkhat",
  display: "swap",
  weight: "100 900",
});

export const metadata: Metadata = {
  title: "باشگاه توانمندسازی و نوآوری توانا | دانشگاه فردوسی مشهد",
  description:
    "سامانه یکپارچه استعدادیابی، برگزاری رویدادهای مهارتی و اتصال دانشجویان دانشگاه فردوسی مشهد به زیست‌بوم نوآوری",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${dastkhatBar.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        {/* اسکریپت جلوگیری از پرش تم هنگام رفرش صفحه (تشخیص تم ذخیره شده کاربر) */}
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const savedTheme = localStorage.getItem('tavana-theme');
                if (savedTheme === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className="font-sans bg-bg-primary text-text-primary antialiased min-h-screen flex flex-col selection:bg-brand selection:text-zinc-950">
        {children}
      </body>
    </html>
  );
}