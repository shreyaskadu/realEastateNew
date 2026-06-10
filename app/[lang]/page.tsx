import { use } from "react";
import { getText } from "@/lib/translations/getText";
import "../../styles/home.scss";
import HeroSlider from "@/components/HeroSlider";

export default function Home({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);
  const t = getText(lang);

  return (
    <div>
      {/* HERO */}
      <HeroSlider lang={lang} />

      {/* ABOUT SECTION */}
      <section className="section">
        <h2>{t.home.sectionTitle}</h2>
        <p>{t.home.sectionDesc}</p>
      </section>

      {/* SERVICES */}
      <section className="section dark">
        <h2>{t.home.servicesTitle}</h2>

        <div className="grid">
          {t.home.services.map((item: string) => (
            <div className="card" key={item}>
              {item}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}