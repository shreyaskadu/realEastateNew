import "../styles/services.scss";

export default function Services() {
  const data = [
    "Real Estate Development",
    "Civil Construction",
    "Hotel Projects",
    "Off-Plan Sales",
  ];

  return (
    <section className="services">
      <h2>Our Services</h2>

      <div className="grid">
        {data.map((item) => (
          <div className="card" key={item}>
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}