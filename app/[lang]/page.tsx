import { use } from "react";
import Image from "next/image";
import { getText } from "@/lib/translations/getText";
import "../../styles/home.scss";
import HeroSlider from "@/components/HeroSlider";
import type { Lang } from "@/types/translations";
import img1 from "@/public/images/img4.avif";
import img2 from "@/public/images/img5.jpg";
import img3 from "@/public/images/img3.jpg";
export default function Home({
  params,
}: {
  params: Promise<{ lang: Lang }>;
}) {
  const { lang } = use(params);

  const t = getText(lang);

  return (
    <div>
      <HeroSlider lang={lang} />

      <section className="section">
        <h2>{t.home.sectionTitle}</h2>
        <p>{t.home.sectionDesc}</p>
      </section>
      {/* FEATURE 1 */}
      <section className="feature-row">
        <div className="feature-image">
          <Image src={img1} alt="Early Investment" />
        </div>
        <div className="feature-content">
          <h2>Buy Early, Save More</h2>
          <p>
            Off-plan properties allow you to invest at the lowest possible price
            before project completion. Benefit from price appreciation as the
            project develops.
          </p>
        </div>
      </section>

      {/* FEATURE 2 */}
      <section className="feature-row">
        <div className="feature-image">
          <Image src={img2} alt="Payment Plan" />
        </div>
        <div className="feature-content">
          <h2>Flexible Payment Plans</h2>
          <p>
            Pay in easy installments during construction and even after
            handover. Designed to make property ownership stress-free and
            accessible.
          </p>
        </div>
      </section>

      {/* FEATURE 3 */}
      <section className="feature-row">
        <div className="feature-image">
          <Image src={img3} alt="High ROI" />
        </div>
        <div className="feature-content">
          <h2>High Return on Investment</h2>
          <p>
            Off-plan properties in prime locations deliver strong rental yields
            and capital appreciation after completion.
          </p>
        </div>
      </section>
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