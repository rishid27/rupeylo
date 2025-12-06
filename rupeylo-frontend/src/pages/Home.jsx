// src/pages/Home.jsx
import React from "react";
import { Link } from "react-router-dom";

function Home() {
  const TABS = [
    {
      id: "digital",
      title: "Digital Banking",
      img: "/assets/digital.jpg",
      heading: "Digital Banking",
      description: `Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec felis, suscipit eu, tincidunt dignissim.`,
      features: [
        { title: "Background Check", text: "Fast verification for secure onboarding." },
        { title: "Quick Response", text: "Speedy support for all digital transactions." },
      ],
    },
    {
      id: "insurance",
      title: "Insurance Policies",
      img: "/assets/insurance.jpg",
      heading: "Insurance Policies",
      description: `Find tailored insurance solutions to protect your family and business.`,
      features: [
        { title: "Policy Customization", text: "Plans built for your needs." },
        { title: "Fast Claims", text: "Hassle-free claim processing." },
      ],
    },
    {
      id: "loans",
      title: "All kinds of Loans",
      img: "/assets/allkindofloan.jpg",
      heading: "All kinds of Loans",
      description: `Personal, business and MSME loans with competitive rates.`,
      features: [
        { title: "Flexible Tenure", text: "EMI options that fit your cashflow." },
        { title: "Minimal Documentation", text: "Quick approval pipelines." },
      ],
    },
    {
      id: "accounts",
      title: "Bank Accounts",
      img: "/assets/bank.jpg",
      heading: "Bank Accounts",
      description: `Savings and current accounts built for modern business and personal banking.`,
      features: [
        { title: "Easy Setup", text: "Open accounts online within minutes." },
        { title: "Auto Pay", text: "Seamless auto-debit & reconciliation." },
      ],
    }
  ];

  const [active, setActive] = React.useState(TABS[0].id);
  const activeTab = TABS.find(t => t.id === active);

  return (
    <div>

      {/* HERO SECTION */}
      <section
        className="relative bg-cover bg-center"
        style={{
          backgroundImage: `url('/assets/heron.jpg')`,
        }}
      >
        <div className="absolute inset-0 hero-overlay-conatin"></div>

        <div className="max-w-6xl mx-auto px-6 py-28 lg:py-36 relative z-10">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            {/* LEFT */}
            <div className="text-white">
              <h1 className="h1-giant font-extrabold tracking-tight mb-4">
                Open our <span className="text-rupeylo">Current</span>
                <br />
                Account Online
              </h1>

              <p className="max-w-lg text-lg mb-6 opacity-90">
                This statistic is based on our average personal current account online opening time from the last 12 months.
              </p>

              <div className="flex gap-4">
                <Link to="/contact" className="px-6 py-3 rounded-md bg-rupeylo text-white font-semibold shadow">Make an Appointment</Link>
                <Link to="/products" className="px-6 py-3 rounded-md border border-white/40 text-white hover:bg-white/10">Learn More</Link>
              </div>
            </div>

            {/* RIGHT CARD */}
            {/* <div className="hidden md:block">
              <div className="bg-white/6 backdrop-blur-sm p-6 rounded-xl text-white">
                <h4 className="font-semibold mb-2">Quick Eligibility</h4>
                <p className="text-sm mb-4">Check if you qualify in seconds.</p>
                <form onSubmit={(e) => e.preventDefault()}>
                  <input className="w-full p-3 rounded mb-3 border border-white/20 bg-transparent placeholder-white/70 text-white" placeholder="Full name" />
                  <input className="w-full p-3 rounded mb-3 border border-white/20 bg-transparent placeholder-white/70 text-white" placeholder="Mobile number" />
                  <button className="w-full py-3 rounded bg-rupeylo text-white">Check Now</button>
                </form>
              </div>
            </div> */}
          </div>
        </div>

        <div className="h-12 md:h-24" aria-hidden="true"></div>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* IMAGE BLOCK */}
          <div className="relative">
            <div className="overflow-hidden rounded-lg shadow-lg">
              <img src="/assets/about.jpg" alt="" className="w-full object-cover h-[520px]" />
            </div>

            <div className="absolute left-6 top-6 bg-white rounded-md shadow-md p-4 flex items-center gap-3">
              <div className="flex flex-col items-center">
                <div className="text-yellow-400 text-lg">★★★★★</div>
                <div className="text-xs text-gray-700 font-semibold mt-1">5 Star Rating Bank</div>
              </div>
            </div>

            <div className="absolute -right-10 top-1/4 -translate-y-1/2">
              <div className="relative">
                <div className="w-44 h-44 rounded-full bg-rupeylo flex items-center justify-center text-white font-extrabold text-4xl shadow-2xl">
                  40
                </div>

                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                  <div className="text-xs text-white mt-24 text-center">Years of<br />Experience</div>
                </div>

                <div className="absolute -left-0 -top-0 w-[176px] h-[174px] rounded-full border-8 border-white/40"></div>
              </div>
            </div>
          </div>

          {/* CONTENT */}
          <div className="py-6">
            <div className="text-sm text-rupeylo font-semibold uppercase mb-3">About Us</div>
            <h2 className="text-4xl font-extrabold mb-4">Financial Guidance for Every Stage of Life.</h2>
            <p className="text-gray-600 mb-8">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Donec felis, suscipit eu, tincidunt dignissim nisl.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-rupeylo/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-rupeylo" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M12 8v4l3 3" /></svg>
                </div>
                <div>
                  <div className="font-semibold text-lg">Solution Focused</div>
                  <div className="text-gray-500 text-sm">Practical solutions tailored to you.</div>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-rupeylo/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-rupeylo" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M5 13l4 4L19 7" /></svg>
                </div>
                <div>
                  <div className="font-semibold text-lg">99.99% Success</div>
                  <div className="text-gray-500 text-sm">We maintain industry-leading reliability.</div>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <Link to="/services" className="inline-block px-6 py-3 bg-rupeylo text-white rounded-md font-semibold">Discover More</Link>
            </div>
          </div>
        </div>
      </section>

      {/* ⭐ WHY CHOOSE US + FEATURED PRODUCTS SECTION ⭐ */}
      {/* WHY CHOOSE US */}
<section className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-4xl font-semibold mb-10">Why Choose Us</h2>

  <div className="grid md:grid-cols-3 gap-10">
    {[
      {
        icon: "💳",
        title: "100% Digital Processing",
        text: "Complete your loan journey online with seamless documentation."
      },
      {
        icon: "⚡",
        title: "Quick Approval & Fast Disbursal",
        text: "Get loans approved instantly with minimum waiting time."
      },
      {
        icon: "🤝",
        title: "Trusted NBFC Partnership",
        text: "We are associated with verified and regulated NBFC partners."
      },
      {
        icon: "✔️",
        title: "Easy Eligibility",
        text: "Simple eligibility criteria designed for everyone."
      },
      {
        icon: "🔒",
        title: "Secure & Transparent",
        text: "Your data and loan process remain completely safe and clear."
      },
      {
        icon: "💬",
        title: "Friendly Support",
        text: "Our team is always ready to assist you."
      },
    ].map((item, i) => (
      <div key={i} className="flex items-start gap-4">
        <div className="text-4xl">{item.icon}</div>
        <div>
          <h4 className="text-2xl font-semibold mb-1">{item.title}</h4>
          <p className="text-1xl text-gray-600 leading-relaxed">{item.text}</p>
        </div>
      </div>
    ))}
  </div>
</section>


{/* FEATURED PRODUCTS */}
<section className="max-w-6xl mx-auto px-6 py-16">
  <h2 className="text-4xl font-semibold mb-10">Featured Products</h2>

  <div className="grid md:grid-cols-3 gap-12">
    {[
      { icon: "🪙", title: "Pay Day Loan" },
      { icon: "👤", title: "Personal Loan" },
      { icon: "🏢", title: "Business Loan" },
      { icon: "📉", title: "Micro Loan" },
      { icon: "💼", title: "Salary Advance Loan" },
    ].map((item, i) => (
      <div key={i} className="flex items-start gap-4">
        <div className="text-4xl">{item.icon}</div>
        <div>
          <h4 className="text-2xl font-semibold mb-1">{item.title}</h4>
          <p className="text-1xl text-gray-600 leading-relaxed">
            Short description of the product will go here.
          </p>
        </div>
      </div>
    ))}
  </div>
</section>


      {/* SERVICES TABS SECTION */}
      <section className="relative bg-white">
        <div className="max-w-6xl mx-auto px-6 py-12 md:py-20">

          <div className="text-center mb-8">
            <div className="text-rupeylo font-semibold uppercase text-sm">Our Services</div>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-3">Online Banking at Fingertips</h2>
          </div>

          {/* Tabs */}
          <div className="flex justify-center mb-10">
            <div className="bg-white shadow-strong rounded-md inline-flex overflow-hidden">
              {TABS.map(tab => {
                const isActive = tab.id === active;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActive(tab.id)}
                    className={`${isActive ? "bg-rupeylo text-white font-semibold" : "text-gray-700"} px-6 md:px-10 py-4 transition`}
                  >
                    {tab.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tab Content */}
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-extrabold mb-4">{activeTab.heading}</h3>
              <p className="text-gray-600 mb-6">{activeTab.description}</p>

              <div className="grid grid-cols-1 gap-4">
                {activeTab.features.map((f, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-rupeylo/10 flex items-center justify-center">
                      {idx === 0 ? (
                        <svg className="w-5 h-5 text-rupeylo" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M5 13l4 4L19 7" /></svg>
                      ) : (
                        <svg className="w-5 h-5 text-rupeylo" fill="none" stroke="currentColor"><path strokeWidth="1.5" d="M12 8v4l3 3" /></svg>
                      )}
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">{f.title}</div>
                      <div className="text-sm text-gray-500">{f.text}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link to="/services" className="inline-block px-6 py-3 bg-rupeylo text-white rounded-md font-semibold">Discover More</Link>
              </div>
            </div>

            <div className="flex justify-center md:justify-end">
              <div className="w-full md:w-[520px] rounded-lg overflow-hidden shadow-2xl">
                <img src={activeTab.img} alt="" className="w-full object-contain" />
              </div>
            </div>
          </div>

        </div>
      </section>
      {/** ---------------- TESTIMONIALS SECTION ---------------- */}
{/* place this directly below the "Why Choose Us" section */}
{(() => {
  const TESTIMONIALS = [
    {
      text:
        "“Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.”",
      name: "Fullname",
      company: "Company",
      img: "/assets/testimonial.jpg",
    },
    {
      text:
        "“Curabitur non nulla sit amet nisl tempus convallis quis ac lectus. Praesent sapien massa, convallis a pellentesque nec, egestas non nisi.”",
      name: "Another Person",
      company: "Another Company",
      img: "/assets/testimonial.jpg",
    },
    {
      text:
        "“Integer tincidunt. Cras dapibus. Vivamus elementum semper nisi. Aenean vulputate eleifend tellus.”",
      name: "Third Person",
      company: "Third Company",
      img: "/assets/testimonial.jpg",
    },
  ];

  const [tIdx, setTIdx] = React.useState(0);
  const curr = TESTIMONIALS[tIdx];

  function prev() {
    setTIdx((i) => (i - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }
  function next() {
    setTIdx((i) => (i + 1) % TESTIMONIALS.length);
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
        {/* LEFT: Title + controls */}
        <div className="md:col-span-3">
          <h3 className="text-4xl font-extrabold mb-8">Testimonials</h3>

          <div className="flex items-center gap-4">
            <button
              onClick={prev}
              aria-label="Previous testimonial"
              className="w-14 h-14 rounded-lg border border-gray-300 flex items-center justify-center text-xl hover:bg-gray-50 transition"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <button
              onClick={next}
              aria-label="Next testimonial"
              className="w-14 h-14 rounded-lg border border-gray-300 flex items-center justify-center text-xl hover:bg-gray-50 transition"
            >
              <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>

        {/* CENTER: testimonial text */}
        <div className="md:col-span-6">
          <blockquote key={tIdx} className="text-gray-800 text-lg md:text-xl leading-relaxed">
            {curr.text}
          </blockquote>

          <div className="mt-6">
            <div className="text-md font-semibold">{curr.name}</div>
            <div className="text-sm text-gray-500">{curr.company}</div>
          </div>
        </div>

        {/* RIGHT: image */}
        <div className="md:col-span-3 flex justify-center md:justify-end">
          <div className="w-56 h-56 rounded-lg overflow-hidden">
            <img
              src={curr.img}
              alt={curr.name}
              className="w-full h-full object-cover transform transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
})()}


    </div>
  );
}

export default Home;
