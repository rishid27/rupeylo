// src/components/AboutHeroSection.jsx
import React from "react";
import { Link } from "react-router-dom";

export default function AboutHeroSection() {
  // image path (you can move this file to public/assets and change the path to '/assets/about-hero.jpg')
  const imgPath = "/assets/background.jpg";

  const VALUES = [
    {
      id: "trust",
      title: "Trust & Transparency",
      desc: "Clear terms, transparent pricing and honest communication at every step.",
    },
    {
      id: "customer",
      title: "Customer First Approach",
      desc: "Human-first support and personalised lending solutions.",
    },
    {
      id: "digital",
      title: "Digital Convenience",
      desc: "End-to-end secure digital journey — apply, verify and receive funds instantly.",
    },
    {
      id: "secure",
      title: "Secure & Compliant Lending",
      desc: "RBI-aligned checks, encrypted data and audited operations.",
    },
    {
      id: "inclusion",
      title: "Financial Inclusion",
      desc: "Products designed for salaried, self-employed and micro-businesses.",
    }
  ];

  // --- CORE VALUES CAROUSEL STATE + HELPERS ---
  const [index, setIndex] = React.useState(0);
  const length = VALUES.length;
  const intervalRef = React.useRef(null);

  const stopAutoplay = React.useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const startAutoplay = React.useCallback(() => {
    stopAutoplay();
    intervalRef.current = setInterval(() => {
      setIndex(i => (i + 1) % length);
    }, 4000);
  }, [length, stopAutoplay]);

  const prev = React.useCallback(() => {
    setIndex(i => (i - 1 + length) % length);
  }, [length]);

  const next = React.useCallback(() => {
    setIndex(i => (i + 1) % length);
  }, [length]);

  const stopAndRestart = React.useCallback(() => {
    stopAutoplay();
    setTimeout(() => startAutoplay(), 4000);
  }, [startAutoplay, stopAutoplay]);

  React.useEffect(() => {
    startAutoplay();
    return () => stopAutoplay();
  }, [startAutoplay, stopAutoplay]);

  // --- INNER COMPONENT: WhatWeDoTabs (keeps file self-contained) ---
  function WhatWeDoTabs() {
    const SERVICES = [
      {
        id: "salary",
        title: "Instant Salary Loans",
        desc: "Fast and flexible salary advances designed for working professionals.",
        bullets: [
          "Minimal documentation",
          "Instant approval & quick disbursal",
          "Simple EMIs"
        ]
      },
      {
        id: "business",
        title: "Business Loans",
        desc: "Smart and quick working capital for MSMEs and entrepreneurs.",
        bullets: [
          "Collateral-free credit",
          "Flexible repayment",
          "Designed for small businesses"
        ]
      },
      {
        id: "personal",
        title: "Personal Loans",
        desc: "Convenient credit for emergencies, bills and planned needs.",
        bullets: [
          "Fully digital processing",
          "Transparent charges",
          "Quick eligibility checks"
        ]
      },
      {
        id: "micro",
        title: "Micro Credit Solutions",
        desc: "Small-ticket micro-loans for self-employed and micro-business owners.",
        bullets: [
          "Low documentation",
          "Easy eligibility",
          "Ideal for daily-income earners"
        ]
      }
    ];

    const [active, setActive] = React.useState("salary");
    const current = SERVICES.find((s) => s.id === active);

    return (
      <div className="grid md:grid-cols-2 gap-12 items-start">
        {/* LEFT TAB LIST */}
        <div className="space-y-3">
          {SERVICES.map((s) => (
            <button
              key={s.id}
              onClick={() => setActive(s.id)}
              className={`w-full text-left p-4 rounded-lg border transition duration-300 
                ${active === s.id
                  ? "border-rupeylo bg-rupeylo/10 text-rupeylo font-semibold"
                  : "border-gray-300 text-gray-700 hover:border-rupeylo"}
              `}
            >
              {s.title}
            </button>
          ))}
        </div>

        {/* RIGHT CONTENT PANEL */}
        <div className="p-6 bg-gray-50 rounded-2xl shadow-md">
          <h3 className="text-2xl font-extrabold text-gray-900 mb-2">{current.title}</h3>
          <p className="text-gray-700 mb-5">{current.desc}</p>

          <ul className="space-y-2 mb-6">
            {current.bullets.map((b, idx) => (
              <li key={idx} className="flex items-center gap-2">
                <span className="text-rupeylo text-xl">✔</span>
                <p className="text-gray-700">{b}</p>
              </li>
            ))}
          </ul>

          <div className="rounded-lg overflow-hidden shadow-lg">
            <img
              src={imgPath}
              alt={current.title}
              className="w-full h-72 object-cover"
            />
          </div>
        </div>
      </div>
    );
  }

  // --- MAIN RENDER ---
  return (
    <div>
      {/* HERO BANNER */}
      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `url('${imgPath}')`,
          minHeight: "340px",
        }}
      >
        <div className="absolute inset-0 bg-black/45"></div>

        <div className="max-w-6xl mx-auto px-6 py-20 relative z-10">
          <p className="text-rupeylo font-semibold uppercase tracking-wider mb-3">
            About RUPEYLO
          </p>

          <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
            We make lending simple, fast & transparent
          </h1>

          <p className="text-white/90 text-lg mb-6">
            RUPEYLO (powered by Sun Log Credits Pvt. Ltd.) delivers digital loans with an NBFC-backed
            underwriting framework, secure processing and quick disbursals.
          </p>

          <div className="flex gap-4">
            <Link to="/products" className="inline-block px-5 py-3 bg-rupeylo text-white rounded-md font-semibold">
              Explore Products
            </Link>

            <Link to="/contact" className="inline-block px-5 py-3 border border-white/30 text-white rounded-md">
              Contact Us
            </Link>
          </div>
        </div>

        <div className="absolute left-0 right-0 -bottom-6">
          <svg viewBox="0 0 1440 40" className="w-full h-6 block">
            <path d="M0,40 C240,0 1200,0 1440,40 L1440 40 L0 40 Z" fill="white" />
          </svg>
        </div>
      </section>

      {/* TWO COLUMN ABOUT SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* LEFT IMAGE */}
          <div className="w-full">
            <div className="rounded-lg overflow-hidden shadow-lg">
              <img
                src={imgPath}
                alt="About RUPEYLO"
                className="w-full h-96 object-cover"
              />
            </div>
          </div>

          {/* RIGHT TEXT */}
          <div>
            <p className="text-rupeylo font-semibold uppercase text-sm mb-3">Who we are</p>

            <h2 className="text-3xl font-extrabold mb-4">
              Digital lending with NBFC-grade compliance
            </h2>

            <p className="text-gray-700 mb-6">
              RUPEYLO.com operates under Sun Log Credits Pvt. Ltd. (registered NBFC) to deliver fast,
              transparent and responsible credit for salaried professionals and micro-businesses.
            </p>

            <ul className="space-y-3 mb-6">
              <li className="flex gap-3">
                <span className="text-rupeylo text-xl">✔</span> Secure operations & audited processes
              </li>
              <li className="flex gap-3">
                <span className="text-rupeylo text-xl">✔</span> RBI-compliant underwriting
              </li>
              <li className="flex gap-3">
                <span className="text-rupeylo text-xl">✔</span> Customer-first service & financial inclusion
              </li>
            </ul>

            <div className="flex gap-4">
              <Link to="/apply" className="px-5 py-3 bg-rupeylo text-white rounded-md font-semibold">Apply Now</Link>
              <Link to="/partner" className="px-5 py-3 border border-gray-300 rounded-md">Become Partner</Link>
            </div>
          </div>
        </div>
      </section>

      {/* 🔥 CORE VALUES - LEFT ROTATING TEXT / RIGHT FIXED IMAGE */}
      <section className="px-6 py-16 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* LEFT: rotating text + controls */}
            <div className="order-2 md:order-1">
              <div className="flex items-start justify-between mb-6">
                <div>
                  <p className="text-rupeylo font-semibold uppercase tracking-wide text-sm">Our Core Values</p>
                  <h2 className="text-3xl font-extrabold mt-1">What drives RUPEYLO</h2>
                </div>

                {/* arrows (desktop) */}
                <div className="hidden md:flex items-center gap-3">
                  <button
                    onClick={() => { prev(); stopAndRestart(); }}
                    aria-label="Previous"
                    className="w-10 h-10 rounded-md border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button
                    onClick={() => { next(); stopAndRestart(); }}
                    aria-label="Next"
                    className="w-10 h-10 rounded-md border border-gray-200 flex items-center justify-center hover:bg-gray-50"
                  >
                    <svg className="w-4 h-4 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* rotating items container */}
              <div
                className="relative h-56 md:h-48"
                onMouseEnter={stopAutoplay}
                onMouseLeave={startAutoplay}
              >
                {VALUES.map((v, i) => (
                  <div
                    key={v.id}
                    className={`absolute inset-0 transition-all duration-700 ease-in-out ${i === index ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}
                    aria-hidden={i !== index}
                  >
                    <h3 className="text-2xl md:text-3xl font-extrabold mb-3 text-gray-900">{v.title}</h3>
                    <p className="text-gray-700 text-lg leading-relaxed">{v.desc}</p>
                  </div>
                ))}
              </div>

              {/* dots (mobile + desktop) */}
              <div className="mt-6 flex items-center gap-3">
                {VALUES.map((v, i) => (
                  <button
                    key={v.id}
                    onClick={() => { setIndex(i); stopAndRestart(); }}
                    className={`w-3 h-3 rounded-full transition ${i === index ? "bg-rupeylo" : "bg-gray-300"}`}
                    aria-label={`Show ${v.title}`}
                  />
                ))}
              </div>
            </div>

            {/* RIGHT: fixed image */}
            <div className="order-1 md:order-2 flex justify-center md:justify-end">
              <div className="w-full md:w-[520px] rounded-lg overflow-hidden shadow-2xl">
                <img src={imgPath} alt="Core value visual" className="w-full h-[320px] md:h-[420px] object-cover block" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE DO – INTERACTIVE TABBED PANEL */}
      <section className="px-6 py-16 bg-white">
        <div className="max-w-6xl mx-auto">
          {/* HEADER */}
          <div className="text-center mb-12">
            <p className="text-rupeylo font-semibold uppercase tracking-wider text-sm">
              What We Do
            </p>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Seamless Digital Lending For Everyone
            </h2>
          </div>

          {/* Tabs component */}
          <WhatWeDoTabs />
        </div>
      </section>
    </div>
  );
}

// Note: If you prefer WhatWeDoTabs to live in a separate file, move this function
// into src/components/WhatWeDoTabs.jsx and import it. Kept here to be self-contained.
function WhatWeDoTabs() {
  const imgPath = "/mnt/data/Screenshot 2025-11-19 152352.png";

  const SERVICES = [
    {
      id: "salary",
      title: "Instant Salary Loans",
      desc: "Fast and flexible salary advances designed for working professionals.",
      bullets: [
        "Minimal documentation",
        "Instant approval & quick disbursal",
        "Simple EMIs"
      ]
    },
    {
      id: "business",
      title: "Business Loans",
      desc: "Smart and quick working capital for MSMEs and entrepreneurs.",
      bullets: [
        "Collateral-free credit",
        "Flexible repayment",
        "Designed for small businesses"
      ]
    },
    {
      id: "personal",
      title: "Personal Loans",
      desc: "Convenient credit for emergencies, bills and planned needs.",
      bullets: [
        "Fully digital processing",
        "Transparent charges",
        "Quick eligibility checks"
      ]
    },
    {
      id: "micro",
      title: "Micro Credit Solutions",
      desc: "Small-ticket micro-loans for self-employed and micro-business owners.",
      bullets: [
        "Low documentation",
        "Easy eligibility",
        "Ideal for daily-income earners"
      ]
    }
  ];

  const [active, setActive] = React.useState("salary");
  const current = SERVICES.find((s) => s.id === active);

  return (
    <div className="grid md:grid-cols-2 gap-12 items-start">
      {/* LEFT TAB LIST */}
      <div className="space-y-3">
        {SERVICES.map((s) => (
          <button
            key={s.id}
            onClick={() => setActive(s.id)}
            className={`w-full text-left p-4 rounded-lg border transition duration-300 
              ${active === s.id
                ? "border-rupeylo bg-rupeylo/10 text-rupeylo font-semibold"
                : "border-gray-300 text-gray-700 hover:border-rupeylo"}
            `}
          >
            {s.title}
          </button>
        ))}
      </div>

      {/* RIGHT CONTENT PANEL */}
      <div className="p-6 bg-gray-50 rounded-2xl shadow-md">
        <h3 className="text-2xl font-extrabold text-gray-900 mb-2">{current.title}</h3>
        <p className="text-gray-700 mb-5">{current.desc}</p>

        <ul className="space-y-2 mb-6">
          {current.bullets.map((b, idx) => (
            <li key={idx} className="flex items-center gap-2">
              <span className="text-rupeylo text-xl">✔</span>
              <p className="text-gray-700">{b}</p>
            </li>
          ))}
        </ul>

        <div className="rounded-lg overflow-hidden shadow-lg">
          <img
            src={imgPath}
            alt={current.title}
            className="w-full h-72 object-cover"
          />
        </div>
      </div>
    </div>
  );
}
