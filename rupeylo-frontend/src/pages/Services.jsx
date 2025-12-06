// src/pages/Services.jsx
import React from "react";
import { FaHandHoldingUsd, FaUsers, FaMobileAlt, FaCogs } from "react-icons/fa";

const IMG_PATH = "/mnt/data/Screenshot 2025-11-19 152352.png";

export default function ServicesPage() {
  return (
    <div className="min-h-screen bg-white text-1A1A1A">
      <ServicesHero img={IMG_PATH} />
      <ServicesGrid />
    </div>
  );
}

/* ---------------------------
   Services Hero Banner
   --------------------------- */
function ServicesHero({ img }) {
  return (
    <section className="w-full bg-white py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        
        {/* LEFT */}
        <div>
          <p className="text-rupeylo font-semibold uppercase tracking-wide mb-2">
            Our Services
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight text-1A1A1A">
            Tech-powered financial services for every customer
          </h1>

          <p className="text-gray-600 mt-4 text-lg max-w-xl">
            Explore lending services, partner programs, micro-finance support, CRM tools,
            and complete NBFC-backed loan operations — all with secure digital processing.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#services-grid"
              className="inline-block bg-rupeylo text-white font-semibold px-6 py-3 rounded-xl shadow-lg hover:bg-[#27B0A3] transition"
            >
              Explore Services
            </a>

            <a
              href="/contact"
              className="inline-block border border-gray-300 text-1A1A1A px-6 py-3 rounded-xl hover:bg-gray-100 transition"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="flex justify-center md:justify-end">
          <div className="w-72 md:w-[420px] rounded-xl overflow-hidden shadow-xl">
            <img src={img} className="w-full h-full object-cover block" />
          </div>
        </div>

      </div>
    </section>
  );
}

/* ---------------------------
   Services Grid (Icon Grid)
   --------------------------- */
function ServicesGrid() {
  const services = [
    {
      title: "Loan Credit Services",
      icon: <FaHandHoldingUsd />,
      short: "Instant disbursal, e-KYC, EMI setup & assessment.",
      long:
        "NBFC-powered loan processing with automated credit rules, fast e-KYC, repayment scheduling and secure disbursal.",
    },
    {
      title: "Partner / DSA Program",
      icon: <FaUsers />,
      short: "High payouts, CRM access & real-time performance.",
      long:
        "Become an LSP/DSA partner with zero investment, track leads live, manage earnings and access our lender portal.",
    },
    {
      title: "Digital Financial Support",
      icon: <FaMobileAlt />,
      short: "Women loans, MSME support & micro-credit services.",
      long:
        "Dedicated support through women entrepreneurship loans, MSME scaling funds, micro-credit & financial inclusion programs.",
    },
    {
      title: "Tech & CRM Solutions",
      icon: <FaCogs />,
      short: "Verification, dashboard reports & API services.",
      long:
        "Smart CRM integrations including auto-verification, payout reconciliation, analytics dashboard and API toolkits.",
    },
  ];

  return (
    <section id="services-grid" className="py-20 px-6 bg-white">
      <div className="max-w-7xl mx-auto">

        <div className="text-center mb-10">
          <h2 className="text-3xl md:text-4xl font-extrabold text-1A1A1A">Services We Offer</h2>
          <p className="text-gray-600 max-w-2xl mx-auto mt-3">
            Hover on any card to reveal detailed information about each service.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((s, idx) => (
            <article
              key={idx}
              className="
                group relative overflow-hidden rounded-2xl p-6 bg-[#F6F6F6] border border-transparent
                transition-all duration-300
                hover:-translate-y-3 hover:shadow-xl
                hover:border-rupeylo/30
              "
            >
              <div className="relative z-10 flex justify-center mb-4 text-rupeylo text-4xl">
                {s.icon}
              </div>

              <h3 className="relative z-10 text-xl font-semibold text-center mb-3 text-1A1A1A">{s.title}</h3>

              {/* Short text */}
              <p className="relative z-10 text-gray-600 text-center mb-4 group-hover:opacity-0 transition duration-300">
                {s.short}
              </p>

              {/* Long text */}
              <div className="relative z-10 text-gray-700 text-sm opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-300">
                <p className="mb-4">{s.long}</p>

                <div className="flex justify-center">
                  <a
                    href="/contact"
                    className="inline-flex items-center gap-2 bg-rupeylo text-white px-4 py-2 rounded-lg font-semibold hover:bg-[#27B0A3] transition"
                  >
                    Learn More
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}
