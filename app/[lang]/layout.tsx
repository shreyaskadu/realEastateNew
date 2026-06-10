import { use } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function LangLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);

  return (
    <html lang={lang}>
      <body dir={lang === "ar" ? "rtl" : "ltr"}>
        <Header lang={lang} />
        {children}
        <Footer lang={lang} />
      </body>
    </html>
  );
}