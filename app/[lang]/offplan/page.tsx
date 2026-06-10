import Image from "next/image";
import img1 from "@/public/images/img4.avif";
import img2 from "@/public/images/img5.jpg";
import img3 from "@/public/images/img3.jpg";
import '../../../styles/off-plan.scss'
export default function OffPlanPage() {
  return (
    <div className="page">

      {/* HERO */}
      <section className="offplan-hero">
        <h1>Off-Plan Investment Opportunities</h1>
        <p>
          Invest early in premium properties with flexible payment plans,
          high ROI potential, and world-class developments in prime locations.
        </p>
      </section>

      {/* STATS */}
      <section className="stats-row">
        <div className="stat-box">
          <h2>20%+</h2>
          <p>Expected ROI</p>
        </div>

        <div className="stat-box">
          <h2>50+</h2>
          <p>Ongoing Projects</p>
        </div>

        <div className="stat-box">
          <h2>5 Years</h2>
          <p>Flexible Payment Plans</p>
        </div>

        <div className="stat-box">
          <h2>100%</h2>
          <p>Trusted Developers</p>
        </div>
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

      {/* TIMELINE */}
      <section className="timeline">
        <div className="timeline-item">
          <h3>1. Booking</h3>
          <p>Choose your unit and pay a small booking amount.</p>
        </div>

        <div className="timeline-item">
          <h3>2. Construction Phase</h3>
          <p>Pay in installments as construction progresses.</p>
        </div>

        <div className="timeline-item">
          <h3>3. Completion</h3>
          <p>Get your property ready for handover and occupancy.</p>
        </div>

        <div className="timeline-item">
          <h3>4. Rental / Resale</h3>
          <p>Start earning rental income or resell at higher value.</p>
        </div>
      </section>

      {/* CTA */}
      <section className="offplan-cta">
        <h2>Start Your Investment Journey Today</h2>
        <p>
          Secure your future with high-value off-plan properties in top
          locations. Limited units available.
        </p>

        <button>Book Consultation</button>
      </section>

    </div>
  );
}