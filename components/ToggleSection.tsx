"use client";

import { useState } from "react";

export default function ToggleSection({ lang }: { lang: string }) {
  const [tab, setTab] = useState<"form" | "faq">("form");

  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How to book a property?",
      a: "You can book a property by contacting our sales team or submitting the form.",
    },
    {
      q: "What is the payment plan?",
      a: "We offer flexible payment plans including installments after booking.",
    },
    {
      q: "Do you provide site visits?",
      a: "Yes, we arrange free site visits for all interested buyers.",
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="toggle-section">
      {/* Tabs */}
      <div className="tabs">
        <button
          className={tab === "form" ? "active" : ""}
          onClick={() => setTab("form")}
        >
          Contact Form
        </button>

        <button
          className={tab === "faq" ? "active" : ""}
          onClick={() => setTab("faq")}
        >
          FAQ
        </button>
      </div>

      {/* CONTENT */}
      <div className="tab-content">
        {tab === "form" ? (
          <form className="form">
            <input placeholder="Name" />
            <input placeholder="Email" />
            <textarea placeholder="Message" />
            <button>Send Message</button>
          </form>
        ) : (
          <div className="faq">
            <h3>Frequently Asked Questions</h3>

            {faqs.map((item, index) => (
              <div key={index} className="faq-item">
                <div
                  className="faq-question"
                  onClick={() => toggleFAQ(index)}
                >
                  <span>{item.q}</span>
                  <span>{openIndex === index ? "−" : "+"}</span>
                </div>

                {openIndex === index && (
                  <div className="faq-answer">
                    {item.a}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}