import React from "react";
import { FaFacebookF, FaTwitter, FaInstagram, FaLinkedinIn } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1A1A1A] text-gray-300 mt-12">
      <div className="max-w-6xl mx-auto p-8 grid md:grid-cols-3 gap-8">
        {/* About Section */}
        <div>
          <h3 className="text-2xl font-bold mb-2 text-[#2EC4B6]">RUPEYLO.COM</h3>
          <p className="text-sm opacity-80 mb-1">Powered by Sun Log Credits Pvt. Ltd.</p>
          <p className="text-sm opacity-80 leading-relaxed">
            Registered Office: 247, Office No-3/3, A.B.S. Tower, 3rd Floor, Mundka, West Delhi, New Delhi – 110041
          </p>
          <div className="flex space-x-4 mt-4 text-gray-300">
            <FaFacebookF className="hover:text-[#2EC4B6] transition-colors cursor-pointer" />
            <FaTwitter className="hover:text-[#2EC4B6] transition-colors cursor-pointer" />
            <FaInstagram className="hover:text-[#2EC4B6] transition-colors cursor-pointer" />
            <FaLinkedinIn className="hover:text-[#2EC4B6] transition-colors cursor-pointer" />
          </div>
        </div>

        {/* Contact Section */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-[#2EC4B6]">Contact</h4>
          <p className="text-sm opacity-80 hover:text-[#FF9F1C] cursor-pointer transition-colors">support@rupeylo.com</p>
          <p className="text-sm opacity-80 hover:text-[#FF9F1C] cursor-pointer transition-colors">info@rupeylo.com</p>
          <p className="text-sm opacity-80 mt-2">+91 — , +91 —</p>
        </div>

        {/* Quick Links Section */}
        <div>
          <h4 className="text-lg font-semibold mb-2 text-[#2EC4B6]">Quick Links</h4>
          <ul className="space-y-2">
            <li className="hover:text-[#FF9F1C] cursor-pointer transition-colors">Products</li>
            <li className="hover:text-[#FF9F1C] cursor-pointer transition-colors">Partner Program</li>
            <li className="hover:text-[#FF9F1C] cursor-pointer transition-colors">Downloads</li>
            <li className="hover:text-[#FF9F1C] cursor-pointer transition-colors">Privacy & Terms</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-[#111111]">
        <div className="max-w-6xl mx-auto text-sm p-4 flex flex-col md:flex-row justify-between items-center text-gray-400">
          <div>© {new Date().getFullYear()} RUPEYLO. Lending Powered by Sun Log Credits Pvt. Ltd.</div>
          <div className="mt-2 md:mt-0">NBFC Registration: <span className="font-medium text-[#2EC4B6]">ENTER_REG_NO</span></div>
        </div>
      </div>
    </footer>
  );
}
