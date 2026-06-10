import { use } from "react";
import { getText } from "@/lib/translations/getText";
import { FaBuilding, FaMapMarkerAlt, FaSwimmingPool, FaCar } from "react-icons/fa";
import '../../../styles/projects.scss'
export default function Projects({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = use(params);
  const t = getText(lang);

  return (
    <div className="page">

      {/* Hero */}
      <section className="hero-section">
        <h1>{t.projects.title}</h1>
        <p>{t.projects.desc}</p>
      </section>

      {/* Featured Projects */}
      <section className="section">
        <h2>Featured Projects</h2>

        <div className="grid">
          {t.projects.items.map((item: string) => (
            <div className="card" key={item}>
              <FaBuilding size={30} />
              <h3>{item}</h3>
              <p>
                Premium residential development with modern architecture and
                world-class facilities.
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Project Statistics */}
      <section className="stats-section">
        <div className="stat-card">
          <h2>50+</h2>
          <p>Completed Projects</p>
        </div>

        <div className="stat-card">
          <h2>15+</h2>
          <p>Years Experience</p>
        </div>

        <div className="stat-card">
          <h2>10K+</h2>
          <p>Happy Customers</p>
        </div>

        <div className="stat-card">
          <h2>8</h2>
          <p>Countries Served</p>
        </div>
      </section>

      {/* Amenities */}
      <section className="section dark">
        <h2>Premium Amenities</h2>

        <div className="grid">
          <div className="card">
            <FaSwimmingPool size={28} />
            <h3>Swimming Pool</h3>
            <p>Luxury pool with relaxation areas.</p>
          </div>

          <div className="card">
            <FaCar size={28} />
            <h3>Parking</h3>
            <p>Secure covered parking spaces.</p>
          </div>

          <div className="card">
            <FaMapMarkerAlt size={28} />
            <h3>Prime Location</h3>
            <p>Easy access to schools, malls and airports.</p>
          </div>
        </div>
      </section>

      {/* Payment Plans */}
      <section className="section">
        <h2>Flexible Payment Plans</h2>

        <div className="grid">
          <div className="card">
            <h3>20 / 80 Plan</h3>
            <p>20% booking and 80% on handover.</p>
          </div>

          <div className="card">
            <h3>50 / 50 Plan</h3>
            <p>Convenient installment options.</p>
          </div>

          <div className="card">
            <h3>Post Handover</h3>
            <p>Pay after receiving your property.</p>
          </div>
        </div>
      </section>

      {/* Call To Action */}
      <section className="cta-section">
        <h2>Ready to Find Your Dream Property?</h2>
        <p>
          Contact our experts today and explore premium real estate opportunities.
        </p>

        <button>Contact Us</button>
      </section>

    </div>
  );
}