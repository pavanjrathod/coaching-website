"use client";
import { useState, useEffect } from "react";

const navLinks = [
  { label: "Courses", href: "#courses" },
  { label: "Faculty", href: "#faculty" },
  { label: "Fees", href: "#fees" },
  { label: "Results", href: "#results" },
  { label: "Contact", href: "#enquiry" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0D1B2A]/95 backdrop-blur-md shadow-lg shadow-black/20 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-10 h-10 bg-[#F5A623] rounded-lg flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
            <span className="text-[#0D1B2A] font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
              V
            </span>
          </div>
          <div>
            <div
              className="text-white font-bold text-lg leading-tight"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Vidyapeeth
            </div>
            <div className="text-[#F5A623] text-xs font-medium tracking-widest uppercase">
              Academy
            </div>
          </div>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="nav-link text-white/80 hover:text-white text-sm font-medium tracking-wide transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA Button */}
        <a
          href="#enquiry"
          className="hidden md:inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2A] px-5 py-2.5 rounded-lg font-semibold text-sm hover:bg-amber-400 transition-all hover:shadow-lg hover:shadow-amber-400/30 hover:-translate-y-0.5"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          Free Counselling
        </a>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#0D1B2A] border-t border-white/10 px-6 py-4">
          <ul className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-white/80 hover:text-[#F5A623] font-medium transition-colors block py-1"
                >
                  {link.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href="#enquiry"
                onClick={() => setMenuOpen(false)}
                className="inline-block bg-[#F5A623] text-[#0D1B2A] px-5 py-2 rounded-lg font-semibold text-sm mt-2"
              >
                Free Counselling
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
}
