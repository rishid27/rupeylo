// src/components/Header.jsx
import React from "react";
import { Link, NavLink } from "react-router-dom";

const menu = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/products", label: "Products" },
  { to: "/services", label: "Services" },
  { to: "/partner", label: "Partner" },
  { to: "/downloads", label: "Downloads" },
  { to: "/contact", label: "Contact" },
];

export default function Header() {
  return (
    // make the whole header sticky at top
    <header className="sticky top-0 z-50 w-full">
      {/* Use a wrapper to keep thin top bar + main nav visually attached */}
      <div className="backdrop-blur bg-white/80 shadow-sm">
        {/* Top thin dark info bar */}
        <div className="bg-gray-900 text-gray-200 text-sm">
          <div className="max-w-6xl mx-auto px-6 py-2 flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div className="hidden sm:flex items-center gap-3">
                <svg className="w-4 h-4 text-rupeylo" fill="currentColor" viewBox="0 0 24 24"><path d="M2 12h20"/></svg>
                <span>info@rupeylo.com</span>
              </div>
              <div className="hidden lg:flex items-center gap-3">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor"><path strokeWidth="2" d="M21 10v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-6"/></svg>
                <span>Find Nearest Branch</span>
              </div>
            </div>

            <div className="text-xs opacity-90">Trusted NBFC partner • Sun Log Credits Pvt. Ltd.</div>
          </div>
        </div>

        {/* Main nav (white) */}
        <div className="bg-white">
          <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
            {/* LEFT: logo */}
            <Link to="/" className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-md bg-rupeylo flex items-center justify-center text-white font-bold text-xl shadow">
                  R
                </div>
                <div className="flex flex-col leading-tight">
                  <span className="text-lg font-bold text-gray-900">RUPEYLO</span>
                  <span className="text-xs text-gray-500 -mt-0.5">Instant Finance</span>
                </div>
              </div>
            </Link>

            {/* CENTER: menu (desktop) */}
            <nav className="hidden xl:flex gap-8 items-center">
              {menu.map((m) => (
                <NavLink
                  key={m.to}
                  to={m.to}
                  className={({ isActive }) =>
                    isActive ? "text-rupeylo font-semibold" : "text-gray-700 hover:text-rupeylo transition"
                  }
                >
                  {m.label}
                </NavLink>
              ))}
            </nav>

            {/* RIGHT: actions */}
            <div className="hidden md:flex items-center gap-4">
              <button className="px-4 py-2 border rounded-md text-gray-700 hover:bg-gray-50">Login</button>
              <Link to="/products" className="px-4 py-2 rounded-md bg-rupeylo text-white font-semibold shadow-md">Open Account</Link>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <MobileMenu menu={menu}/>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

function MobileMenu({ menu }) {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen(!open)} className="p-2 border rounded-md">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>

      {open && (
        <div className="absolute right-0 mt-2 w-56 bg-white shadow-lg rounded p-3 z-50">
          {menu.map((m) => (
            <Link key={m.to} to={m.to} onClick={() => setOpen(false)} className="block py-2 px-2 hover:bg-gray-50 rounded">
              {m.label}
            </Link>
          ))}
          <div className="mt-2">
            <Link to="/products" onClick={() => setOpen(false)} className="block text-center px-3 py-2 bg-rupeylo text-white rounded">Open Account</Link>
          </div>
        </div>
      )}
    </div>
  );
}
