// src/pages/Products.jsx
import React from "react";

export default function Products() {
  const PRODUCTS = [
    {
      name: "Pay Day Loan",
      amount: "₹5,000 – ₹50,000",
      tenure: "14–90 days",
      features: ["Digital KYC", "Aadhaar + PAN", "Salary Slip Required"],
      icon: "💸",
    },
    {
      name: "Personal Loan",
      amount: "₹10,000 – ₹2,00,000",
      tenure: "Flexible tenure",
      features: ["Minimal documents", "100% Digital", "No collateral"],
      icon: "👤",
    },
    {
      name: "Business Loan",
      amount: "₹50,000 – ₹5,00,000",
      tenure: "For SMEs & shopkeepers",
      features: ["Easy evaluation", "Fast processing", "Flexible terms"],
      icon: "🏬",
    },
    {
      name: "Salary Advance Loan",
      amount: "Emergency Loan",
      tenure: "For salaried individuals",
      features: ["Fast processing", "Minimal documents", "Auto-debit repayment"],
      icon: "💼",
    },
    {
      name: "Micro Loan (Daily/Weekly)",
      amount: "₹2,000 – ₹20,000",
      tenure: "Daily / Weekly repayment",
      features: ["Self-employed friendly", "Easy short-term cycles", "Light documentation"],
      icon: "📅",
    },
  ];

  return (
    <div className="bg-gray-50">
      {/* HERO SECTION */}
      <section className="relative bg-gradient-to-r from-rupeylo to-rupeylo/70 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Our Loan Products</h1>
          <p className="text-white/90 text-lg max-w-2xl">
            Choose from our quick, secure, and NBFC-backed lending products designed for both salaried 
            & self-employed customers.
          </p>
        </div>

        <div className="absolute left-0 right-0 bottom-0">
          <svg viewBox="0 0 1440 40" className="w-full h-6 block">
            <path d="M0,40 C240,0 1200,0 1440,40 L1440 40 L0 40 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* PRODUCT CARDS */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PRODUCTS.map((p, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md p-7 hover:shadow-xl transition duration-300 border border-gray-100"
            >
              {/* ICON */}
              <div className="text-5xl mb-4">{p.icon}</div>

              {/* TITLE */}
              <h3 className="text-2xl font-bold mb-2 text-gray-900">{p.name}</h3>

              {/* AMOUNT & TENURE */}
              <p className="text-gray-600 mb-1"><strong>Amount:</strong> {p.amount}</p>
              <p className="text-gray-600 mb-4"><strong>Tenure:</strong> {p.tenure}</p>

              {/* FEATURES */}
              <ul className="space-y-2 mb-4">
                {p.features.map((f, i) => (
                  <li key={i} className="flex text-gray-700 gap-2">
                    <span className="text-rupeylo font-bold">✔</span> {f}
                  </li>
                ))}
              </ul>

              {/* CTA BUTTON */}
              <button className="w-full py-3 bg-rupeylo text-white rounded-lg font-semibold hover:bg-rupeylo/90 transition">
                Apply Now
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
