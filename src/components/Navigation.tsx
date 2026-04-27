"use client";

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const navLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "New Patients", href: "#new-patients" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-soft py-3"
          : "bg-navy-950/30 backdrop-blur-sm py-5"
      }`}
      role="banner"
    >
      <div className="container-site section-padding">
        <nav
          className="flex items-center justify-between"
          aria-label="Main navigation"
        >
          <a
            href="#home"
            className="flex items-center gap-3 group"
            aria-label="NJ Team Dental Center — Home"
          >
            <div className="relative w-10 h-10 rounded-xl bg-navy-900 flex items-center justify-center overflow-hidden">
              <span className="text-white font-heading font-bold text-lg leading-none">
                NJ
              </span>
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-teal-400" />
            </div>
            <div className="hidden sm:block">
              <span className={`block font-heading font-bold text-body leading-tight tracking-tight transition-colors duration-300 ${scrolled ? "text-navy-900" : "text-white"}`}>
                NJ Team Dental
              </span>
              <span className={`block text-caption leading-none transition-colors duration-300 ${scrolled ? "text-navy-500" : "text-navy-200"}`}>
                Old Bridge, NJ
              </span>
            </div>
          </a>

          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`px-4 py-2 text-body-sm font-medium rounded-lg transition-colors duration-200 ${scrolled ? "text-navy-700 hover:text-teal-600" : "text-white/90 hover:text-teal-300"}`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <a
              href="tel:7326793600"
              className={`hidden md:flex items-center gap-2 text-body-sm font-semibold transition-colors ${scrolled ? "text-navy-800 hover:text-teal-600" : "text-white hover:text-teal-300"}`}
              aria-label="Call us at 732-679-3600"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>732-679-3600</span>
            </a>

            <a
              href="#appointment"
              className={`hidden sm:inline-flex items-center px-5 py-2.5 text-body-sm font-semibold rounded-xl transition-all duration-200 hover:shadow-soft-md ${scrolled ? "bg-navy-900 text-white hover:bg-navy-800" : "bg-white text-navy-900 hover:bg-white/90"}`}
            >
              Book an Appointment
            </a>

            <button
              type="button"
              className={`lg:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-colors ${scrolled ? "text-navy-800 hover:bg-navy-50" : "text-white hover:bg-white/10"}`}
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
            >
              {mobileOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>
      </div>

      {/* Mobile Menu */}
      <div
        id="mobile-menu"
        className={`lg:hidden fixed inset-0 top-0 bg-white z-40 transition-transform duration-300 ease-out ${
          mobileOpen ? "translate-x-0" : "translate-x-full"
        }`}
        aria-hidden={!mobileOpen}
      >
        <div className="flex flex-col h-full pt-24 pb-8 px-6">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="px-4 py-3.5 text-lg font-heading font-semibold text-navy-800 hover:text-teal-600 hover:bg-navy-50 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-3">
            <a
              href="tel:7326793600"
              className="flex items-center justify-center gap-2 px-6 py-3.5 border-2 border-navy-200 text-navy-800 font-semibold rounded-xl hover:border-teal-400 transition-colors"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              732-679-3600
            </a>
            <a
              href="#appointment"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center px-6 py-3.5 bg-navy-900 text-white font-semibold rounded-xl hover:bg-navy-800 transition-colors"
            >
              Book an Appointment
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
