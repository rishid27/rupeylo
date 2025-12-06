import React, { useState } from "react";
import { FaFilePdf, FaDownload } from "react-icons/fa";
import { motion } from "framer-motion";

export default function DownloadsPage() {
  const [activeTab, setActiveTab] = useState("Policies");

  const tabs = ["Policies", "Agreements", "Brochures"];

  const downloads = {
    Policies: [
      { title: "Product Policy", file: "/downloads/product-policy.pdf" },
      { title: "Privacy Policy PDF", file: "/downloads/privacy-policy.pdf" },
      { title: "KYC Guidelines", file: "/downloads/kyc-guidelines.pdf" },
    ],
    Agreements: [
      { title: "Partner MOU", file: "/downloads/partner-mou.pdf" },
      { title: "Loan Agreement Sample", file: "/downloads/loan-agreement.pdf" },
    ],
    Brochures: [
      { title: "Loan Application Brochure", file: "/downloads/loan-brochure.pdf" },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 px-6 py-20">
      {/* Page Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-center text-rupeylo mb-4">
        Downloads
      </h1>
      <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">
        Access important documents for the RUPEYLO Partner Program, Loan Products, Policies, and Guidelines.
      </p>

      {/* Tabs */}
      <div className="flex justify-center mb-12 space-x-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-6 py-2 rounded-full font-semibold transition 
              ${activeTab === tab ? "bg-rupeylo text-white shadow-lg" : "bg-gray-100 text-gray-700 hover:bg-gray-200"}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Downloads Grid */}
      <motion.div
        key={activeTab} // triggers animation on tab change
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 max-w-6xl mx-auto"
      >
        {downloads[activeTab].map((item, idx) => (
          <motion.a
            key={idx}
            href={item.file}
            download
            whileHover={{ scale: 1.05 }}
            className="relative flex flex-col items-center p-6 rounded-3xl bg-white/20 backdrop-blur-md border border-rupeylo/20 shadow-lg hover:shadow-2xl transition-transform duration-300 cursor-pointer overflow-hidden group"
          >
            {/* Top Gradient Accent */}
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-rupeylo to-[#27B0A3] opacity-80"></div>

            {/* Icon */}
            <div className="flex items-center justify-center w-20 h-20 mb-4 rounded-full bg-white/30 shadow-inner group-hover:animate-bounce transition-all duration-300">
              <FaFilePdf className="text-rupeylo text-5xl" />
            </div>

            {/* Title */}
            <h4 className="text-gray-900 font-bold text-center text-lg mb-2">{item.title}</h4>

            {/* Description */}
            <p className="text-sm text-gray-600 text-center mb-4 max-w-[200px]">
              Click below to download this file instantly.
            </p>

            {/* Download Button */}
            <span className="flex items-center gap-2 text-sm font-semibold text-white bg-rupeylo px-4 py-2 rounded-full shadow hover:bg-[#27B0A3] transition-all duration-300">
              <FaDownload /> Download
            </span>

            {/* Floating Glow Circle */}
            <span className="absolute -top-8 -right-8 w-20 h-20 bg-rupeylo/20 rounded-full blur-2xl animate-pulse opacity-50"></span>
          </motion.a>
        ))}
      </motion.div>
    </div>
  );
}
