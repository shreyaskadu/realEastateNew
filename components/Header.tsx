"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import "../styles/header.scss";

export default function Header({ lang }: { lang: string }) {
  const pathname = usePathname();
  const router = useRouter();

  const switchLang = (newLang: string) => {
    const segments = pathname.split("/");
    segments[1] = newLang; // replace lang segment
    router.push(segments.join("/"));
  };

  return (
    <header className="header">
      <div className="container">
        <h2 className="logo">
          {lang === "ar" ? "شركة العقارات" : "Real Estate Company"}
        </h2>

        <nav className="nav">
          <Link href={`/${lang}`}>
            {lang === "ar" ? "الرئيسية" : "Home"}
          </Link>

          <Link href={`/${lang}/projects`}>
            {lang === "ar" ? "المشاريع" : "Projects"}
          </Link>

          <Link href={`/${lang}/offplan`}>
            {lang === "ar" ? "مشاريع قيد الإنشاء" : "Off-Plan"}
          </Link>

          <Link href={`/${lang}/contact`}>
            {lang === "ar" ? "اتصل بنا" : "Contact"}
          </Link>

          {/* Language Button */}
  <div className="lang-switch">
  <button
    className={lang === "en" ? "active" : ""}
    onClick={() => switchLang("en")}
  >
    {lang === "ar" ? "EN" : "EN"}
  </button>

  <button
    className={lang === "ar" ? "active" : ""}
    onClick={() => switchLang("ar")}
  >
    {lang === "ar" ? "العربية" : "AR"}
  </button>
</div>
        </nav>
      </div>
    </header>
  );
}