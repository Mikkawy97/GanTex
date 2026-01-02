"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header() {
  const [darkMode, setDarkMode] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <>
      <nav className="fixed w-full z-50 top-0 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-6 h-20">
          <Link className="flex items-center" href="/">
            <Image
              src="/logo.png"
              alt="Gantex Logo"
              width={180}
              height={72}
              className="h-16 w-auto object-contain"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-sm">
            <Link
              className="text-white hover:text-emerald-400 transition-colors"
              href="/"
            >
              Home
            </Link>
            <Link
              className="text-white hover:text-emerald-400 transition-colors"
              href="/vision-mission"
            >
              Vision & Mission
            </Link>
            <Link
              className="text-white hover:text-emerald-400 transition-colors"
              href="/services"
            >
              Services
            </Link>
            <Link
              className="text-white hover:text-emerald-400 transition-colors"
              href="/contact"
            >
              Contact
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-2">
            <button
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={toggleDarkMode}
            >
              <span className="material-icons text-lg text-white">
                brightness_medium
              </span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-white/10 transition-colors"
              onClick={toggleMobileMenu}
            >
              <span className="material-icons text-lg text-white">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-20 left-0 right-0 bg-black/95 backdrop-blur-xl border-b border-white/10 md:hidden z-40 transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="px-6 py-4 space-y-4">
          <Link
            className="block py-3 text-white hover:text-emerald-400 transition-colors text-lg"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            className="block py-3 text-white hover:text-emerald-400 transition-colors text-lg"
            href="/vision-mission"
            onClick={() => setMobileMenuOpen(false)}
          >
            Vision & Mission
          </Link>
          <Link
            className="block py-3 text-white hover:text-emerald-400 transition-colors text-lg"
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            className="block py-3 text-white hover:text-emerald-400 transition-colors text-lg"
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </>
  );
}
