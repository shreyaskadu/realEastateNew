import { getText } from "@/lib/translations/getText";
import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaWhatsapp,
} from "react-icons/fa";
import ToggleSection from '../../../components/ToggleSection'
import '../../../styles/contact.scss'
import MapEmbed from "@/components/Map";
export default async function Contact({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  const t = getText(lang);

  return (
    <div className="contact-page">
      {/* HERO */}
      <div className="contact-hero">
        <h1>{t.contact.title}</h1>
        <p>{t.contact.desc}</p>
      </div>

      {/* INFO CARDS */}
      <div className="info-grid">
        <div className="info-card">
          <FaPhone />
          <h3>Call Us</h3>
          <p>+966 98765 43210</p>
        </div>

        <div className="info-card">
          <FaEnvelope />
          <h3>Email</h3>
          <p>info@realestate.com</p>
        </div>

        <div className="info-card">
          <FaMapMarkerAlt />
          <h3>Location</h3>
          <p>Dubai / Saudi Arabia Office</p>
        </div>
      </div>
      <div>
      <h2>Our Location</h2>

      <MapEmbed  /> 
      {/* Example: Jeddah */}
    </div>
      {/* TOGGLE SECTION */}
      <ToggleSection lang={lang} />

      {/* WHATSAPP FLOAT BUTTON */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        className="whatsapp-float"
      >
        <FaWhatsapp />
      </a>
    </div>
  );
}