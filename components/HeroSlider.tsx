"use client";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import type { StaticImageData } from "next/image";
import { Pagination, Autoplay } from "swiper/modules";

import img1 from "@/public/images/img4.avif";
import img2 from "@/public/images/img5.jpg";
import img3 from "@/public/images/img3.jpg";
import "../styles/hero.scss";
type ProjectItem = {
  title: string;
  desc: string;
  image: StaticImageData;
};
type Lang = "en" | "ar";
type ProjectData = {
  sectionTitle: string;
  items: ProjectItem[];
};
export default function HeroSlider({ lang }: { lang: Lang }) {

const data: Record<Lang, ProjectData> = {
  en: {
    sectionTitle: "Featured Projects",
    items: [
      { title: "Luxury Villa", desc: "Modern villa...", image: img1 },
      { title: "Beach Apartment", desc: "Near beach...", image: img2 },
        { title: "Beach Apartment", desc: "Near beach...", image: img3 },
    ],
  },

  ar: {
    sectionTitle: "المشاريع المميزة",
    items: [
      { title: "فيلا فاخرة", desc: "فيلا حديثة...", image: img1 },
      { title: "شقة شاطئية", desc: "قريبة من البحر...", image: img2 },
      { title: "شقة شاطئية", desc: "قريبة من البحر...", image: img3 }
    ],
  },
};

  return (
    <section className="projects">
      <h2>{data[lang].sectionTitle}</h2>

      <Swiper
        modules={[Pagination, Autoplay]}
        spaceBetween={20}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 3000 }}
      >
        {data[lang].items.map((item, index) => (
          <SwiperSlide key={index}>
            <div
              className="slide-card"
              style={{
                backgroundImage: `url(${item.image.src})`,
              }}
            >
              <div className="overlay">
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}