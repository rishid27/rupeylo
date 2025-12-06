import React from "react";
import { Link } from "react-router-dom";
import { FaHandHoldingUsd, FaLaptopCode, FaUsers, FaChartLine } from "react-icons/fa";
import { motion } from "framer-motion";

const HERO_IMG = "/assets/partner-hero.jpg"; // replace with your image path

export default function PartnerPage() {
  const steps = [
    "Submit basic details",
    "Receive Partner/DSA Code",
    "Start sourcing customers",
    "Track approval & payouts in CRM",
  ];

  const whoCanJoin = [
    { role: "Influencers", img: "/assets/influencer.jpg", description: "Promote RUPEYLO services and earn per lead." },
    { role: "Freelancers", img: "/assets/freelancer.jpg", description: "Leverage your network to generate leads easily." },
    { role: "Loan Agents", img: "/assets/loan-agent.jpg", description: "Access our NBFC-backed loan portal for clients." },
    { role: "Small DSAs", img: "/assets/dsa.jpg", description: "Expand your business with RUPEYLO partnership." },
    { role: "Job Seekers", img: "/assets/job-seeker.jpg", description: "Earn while building skills in finance & CRM." },
    { role: "Students", img: "/assets/student.jpg", description: "Flexible earning opportunity while studying." },
  ];

  const benefits = [
    { icon: <FaHandHoldingUsd />, title: "Best Payout Per Approved Lead", description: "Earn the highest payout for each approved lead quickly and reliably." },
    { icon: <FaLaptopCode />, title: "Instant CRM Access", description: "Get immediate access to our partner CRM for easy tracking." },
    { icon: <FaUsers />, title: "Training & Support", description: "Receive expert guidance and marketing support to succeed." },
    { icon: <FaChartLine />, title: "Marketing Material", description: "Access ready-to-use promotional materials to boost your campaigns." },
  ];

  return (
    <div className="bg-white text-gray-900 min-h-screen">

      {/* HERO SECTION */}
      <section
        className="relative bg-cover bg-center"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      >
        <div className="absolute inset-0 bg-white/30"></div>
        <div className="max-w-6xl mx-auto px-6 py-32 relative z-10 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Partner with <span className="text-rupeylo">RUPEYLO</span> & Start Earning
          </h1>
          <p className="text-gray-700 max-w-lg mb-6">
            Join our Partner / DSA / Influencer / Agency Program and start earning instantly.
          </p>
          <Link
            to="/contact"
            className="inline-block px-8 py-3 bg-rupeylo text-white font-semibold rounded-lg shadow-lg hover:bg-[#27B0A3] transition"
          >
            Start Earning with RUPEYLO
          </Link>
        </div>
        <div className="h-16 md:h-24" aria-hidden="true"></div>
      </section>

      {/* PARTNER PROGRAM SECTION */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <h2 className="text-3xl md:text-4xl font-extrabold text-rupeylo text-center mb-12">
          PARTNER PROGRAM (DSA / INFLUENCER / AGENCY)
        </h2>

        {/* WHO CAN JOIN */}
        <div className="mb-12">
          <h3 className="text-xl font-semibold mb-6 text-gray-900">Who Can Join?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {whoCanJoin.map((p, idx) => (
              <div key={idx} className="relative group overflow-hidden rounded-xl shadow-lg border border-gray-200">
                <img
                  src={p.img}
                  alt={p.role}
                  className="w-full h-72 object-cover transform group-hover:scale-105 transition duration-500"
                />
                <div className="absolute bottom-0 left-0 w-full bg-white/90 text-gray-900 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <h3 className="text-lg font-bold">{p.role}</h3>
                  <p className="text-sm mt-1">{p.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* BENEFITS - VERTICAL TIMELINE */}
        <div className="mb-20 relative max-w-4xl mx-auto">
          <h3 className="text-3xl font-bold mb-12 text-gray-900 text-center">Why Choose Us</h3>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-rupeylo/30 h-full"></div>

            {benefits.map((b, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: idx % 2 === 0 ? -100 : 100 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.2 }}
                className={`mb-12 flex flex-col md:flex-row items-center justify-${idx % 2 === 0 ? 'start md:flex-row-reverse' : 'end'} w-full relative`}
              >
                {/* Dot with icon */}
                <div className="flex-shrink-0 w-14 h-14 bg-rupeylo text-white rounded-full flex items-center justify-center z-10">
                  {b.icon}
                </div>

                {/* Card */}
                <div className={`bg-white p-6 rounded-xl shadow-lg border border-rupeylo/30 max-w-md ${idx % 2 === 0 ? 'ml-8 md:mr-16' : 'mr-8 md:ml-16'}`}>
                  <h4 className="text-lg font-bold text-gray-900 mb-2">{b.title}</h4>
                  <p className="text-gray-600 text-sm">{b.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* HOW TO JOIN */}
      {/* HOW TO JOIN - ENHANCED HORIZONTAL ROADMAP */}
<div className="mb-32 px-4">
  <h3 className="text-3xl font-bold mb-12 text-gray-900 text-center">How to Join</h3>

  <div className="relative max-w-6xl mx-auto">
    {/* Scrollable container with snap */}
    <div className="relative flex space-x-12 overflow-x-auto snap-x snap-mandatory py-8">
      
      {/* Horizontal line behind the steps */}
      <div className="absolute top-10 left-0 right-0 h-1 bg-rupeylo/20"></div>
      
      {steps.map((step, idx) => (
        <motion.div
          key={idx}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: idx * 0.2 }}
          className="flex flex-col items-center snap-center cursor-pointer group relative"
        >
          {/* Connecting line fill effect */}
          {idx < steps.length - 1 && (
            <div className="absolute top-5 left-1/2 w-full h-1 bg-rupeylo/10 z-0"></div>
          )}

          {/* Step Circle */}
          <div className="w-16 h-16 flex items-center justify-center rounded-full bg-rupeylo text-white font-bold text-lg mb-3 
                          transition-transform duration-300 group-hover:scale-125 group-hover:shadow-2xl relative z-10">
            {idx + 1}
            {/* Glow animation */}
            <span className="absolute w-20 h-20 bg-rupeylo/30 rounded-full -z-10 animate-ping opacity-50"></span>
          </div>

          {/* Icon */}
          <motion.div
            whileHover={{ scale: 1.3 }}
            className="text-rupeylo text-4xl mb-2"
          >
            {benefits[idx % benefits.length].icon}
          </motion.div>

          {/* Step Title */}
          <h4 className="text-gray-900 font-semibold text-center">{step}</h4>

          {/* Step Description */}
          <p className="text-gray-600 text-xs text-center mt-1 max-w-[180px]">
            {idx === 0 && "Fill your basic details to register as a RUPEYLO partner instantly."}
            {idx === 1 && "Receive your unique Partner/DSA code to start referring clients."}
            {idx === 2 && "Start sourcing customers easily using your network and marketing materials."}
            {idx === 3 && "Track approvals and payouts in real-time using our partner CRM."}
          </p>
        </motion.div>
      ))}
    </div>
  </div>
</div>


        {/* CTA */}
        <div className="text-center mt-16">
          <Link
            to="/contact"
            className="inline-block px-10 py-4 bg-rupeylo text-white font-semibold rounded-xl shadow-lg hover:bg-[#27B0A3] transition"
          >
            Start Earning with RUPEYLO
          </Link>
        </div>
      </section>
    </div>
  );
}
