"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import { Navigation, Autoplay } from "swiper/modules";

import "../styles/hero.scss";

export default function HeroSlider({ lang }: { lang: string }) {
  const slides = [
    {
      en: {
        title: "Luxury Real Estate Development",
        desc: "Residential | Commercial | Hotels",
      },
      ar: {
        title: "تطوير عقاري فاخر",
        desc: "سكني | تجاري | فنادق",
      },
    },
    {
      en: {
        title: "Building the Future of Construction",
        desc: "High Quality Civil Engineering Solutions",
      },
      ar: {
        title: "نبني مستقبل الإنشاءات",
        desc: "حلول هندسية عالية الجودة",
      },
    },
    {
      en: {
        title: "Off-Plan Investment Opportunities",
        desc: "Safe & Profitable Real Estate Projects",
      },
      ar: {
        title: "فرص استثمار على الخارطة",
        desc: "مشاريع عقارية آمنة ومربحة",
      },
    },
  ];

  return (
    <Swiper
      modules={[Navigation, Autoplay]}
      navigation
      autoplay={{ delay: 3000 }}
      loop
    >
      {slides.map((slide, index) => (
        <SwiperSlide key={index}>
          <div className="hero-slide">
            <h1>
              {lang === "ar" ? slide.ar.title : slide.en.title}
            </h1>

            <p>
              {lang === "ar" ? slide.ar.desc : slide.en.desc}
            </p>

            <button>
              {lang === "ar" ? "تواصل معنا" : "Contact Us"}
            </button>
          </div>
        </SwiperSlide>
      ))}
    </Swiper>
  );
}