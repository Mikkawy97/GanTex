"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Parallax } from "react-parallax";

export default function VisionMission() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle("dark");
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();

    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    const handleResize = () => {
      checkMobile();
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <div className="bg-white dark:bg-black text-slate-900 dark:text-slate-100 antialiased font-sans">
      {/* Navigation - Transparent */}
      <nav className="fixed w-full z-50 top-0 backdrop-blur-md border-b border-white/10">
        <div className="max-w-7xl mx-auto flex items-center justify-between px-4 sm:px-6 h-20">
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
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
              href="/"
            >
              Home
            </Link>
            <Link
              className="text-emerald-600 dark:text-emerald-500 font-medium"
              href="/vision-mission"
            >
              Vision & Mission
            </Link>
            <Link
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
              href="/services"
            >
              Services
            </Link>
            <Link
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
              href="/contact"
            >
              Contact
            </Link>
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-2">
            <button
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              onClick={toggleDarkMode}
            >
              <span className="material-icons text-lg">brightness_medium</span>
            </button>

            {/* Mobile Menu Button */}
            <button
              className="md:hidden p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              onClick={toggleMobileMenu}
            >
              <span className="material-icons text-lg">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-20 left-0 right-0 bg-white/95 dark:bg-black/95 backdrop-blur-xl border-b border-slate-200 dark:border-slate-800 md:hidden z-40 transition-all duration-300 ${
          mobileMenuOpen
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-full pointer-events-none"
        }`}
      >
        <div className="px-6 py-4 space-y-4">
          <Link
            className="block py-3 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors text-lg"
            href="/"
            onClick={() => setMobileMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            className="block py-3 text-emerald-600 dark:text-emerald-500 font-medium transition-colors text-lg"
            href="/vision-mission"
            onClick={() => setMobileMenuOpen(false)}
          >
            Vision & Mission
          </Link>
          <Link
            className="block py-3 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors text-lg"
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            className="block py-3 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors text-lg"
            href="/contact"
            onClick={() => setMobileMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Hero Section - Parallax */}
      <Parallax
        blur={{ min: -15, max: 15 }}
        bgImage="https://lh3.googleusercontent.com/aida-public/AB6AXuA6FFCVeU49_4ra-FLb69BJyF1QpeG3gG_XprY4q4QbC4jiIBBsvHJb16BmA7GB9myDPipPzcWLNgfx6Ma3JP5_ZwFxia6VhZwQHxllmJi_F9ef9B-mQVknwD5mSIuQ8AOfWkvXiAx64a5xd07vU20O87pg-_4zKGNXtiKUSi1cQ_AQZjVW6z8s4kTm3BMCzf4vbmpjJvmqHJssW4Rd9xbxmh9amkdNhTdlnhzwFbqYKhTAcLSy9qhmsl4SdBrNqn0ZDEd8i-5lvAc"
        bgImageAlt="Abstract textile threads"
        strength={isMobile ? 200 : 600}
        bgClassName="opacity-20 dark:opacity-10"
      >
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-6">
          <div className="absolute inset-0 bg-gradient-to-b from-slate-50/50 to-white/50 dark:from-slate-900/50 dark:to-black/50"></div>

          <div
            className="relative z-10 text-center max-w-5xl mx-auto"
            style={{
              transform: !isMobile
                ? `translateY(${scrollY * 0.5}px) scale(${
                    1 - scrollY * 0.0003
                  })`
                : "none",
              opacity: Math.max(1 - scrollY / 800, 0),
            }}
          >
            <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-500 mb-3 sm:mb-4">
              Our Purpose
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-none tracking-tight">
              We Are{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-cyan-500 bg-clip-text text-transparent">
                Gande Tex
              </span>
            </h1>
            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-slate-600 dark:text-slate-400 font-light max-w-3xl mx-auto">
              Redefining the fabric of business in Egypt and beyond.
            </p>
          </div>
        </section>
      </Parallax>

      {/* Vision Section - Multi-layer Parallax */}
      <Parallax
        blur={{ min: -20, max: 20 }}
        bgImage="https://lh3.googleusercontent.com/aida-public/AB6AXuAAeF6EUUX8jU8pUvdveRCpRZRJORbtOljZhpZjEQeeqieSOfs98H36XGKHsOOiRvOGfrTsvJ9syISpcCDuX5knKUpqb3DUhH1MGJGTCfIT7inQP6ww48QmL1IPmmMg57Pk3TcLrlu7UXPYFjtezOt15Ys1N0f3aHbHv9BIiLuy8ttIYQDy2UhKycTHaTL25KJ4i0m_VopAvDUMzy-7_n0kdzkUiKUxnz7rsvyLnklGvkQ_ZaeIR6Nl9UCJNdEmZu8q3Xk2xwhMAfA"
        bgImageAlt="Vision background"
        strength={isMobile ? 200 : 800}
      >
        <section
          className="relative min-h-screen flex items-center justify-center py-16 sm:py-24 md:py-32"
          id="vision"
        >
          <div className="absolute inset-0 bg-black/70 dark:bg-black/80"></div>

          <div
            className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6"
            style={{
              transform: !isMobile
                ? `translateY(${(scrollY - 800) * 0.2}px)`
                : "none",
            }}
          >
            <div className="text-center mb-12 sm:mb-16">
              <div
                className="inline-flex items-center justify-center w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 mb-6 sm:mb-8 rounded-full bg-slate-700/30 backdrop-blur-sm border-2 border-white/20"
                style={{
                  transform: !isMobile
                    ? `translateY(${(scrollY - 800) * -0.1}px) rotate(${
                        (scrollY - 800) * 0.05
                      }deg)`
                    : "none",
                }}
              >
                <span className="material-icons text-5xl sm:text-6xl md:text-8xl text-white/90">
                  visibility
                </span>
              </div>
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-emerald-400 mb-3 sm:mb-4">
                LOOKING FORWARD
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 tracking-tight">
                Our Vision
              </h2>
            </div>

            <div
              className="max-w-4xl mx-auto bg-slate-700/40 backdrop-blur-xl p-6 sm:p-8 md:p-10 lg:p-12 rounded-2xl sm:rounded-3xl border border-white/10"
              style={{
                transform: !isMobile
                  ? `scale(${1 + (scrollY - 1000) * 0.0002})`
                  : "none",
              }}
            >
              <blockquote className="text-lg sm:text-xl md:text-2xl lg:text-3xl xl:text-4xl text-white/90 font-light leading-relaxed mb-4 sm:mb-6 md:mb-8 text-center">
                "To set a new standard for textile management for other
                businesses especially in the hospitality industry."
              </blockquote>
              <hr className="border-white/20 my-6 sm:my-8" />
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-slate-300 text-center leading-relaxed">
                Gande Tex aims to become a trusted partner that transforms how
                businesses source, manage, and maintain their textiles.
              </p>
            </div>
          </div>

          {/* Parallax Layers */}
          <div
            className="absolute top-20 left-20 w-40 sm:w-52 md:w-64 h-40 sm:h-52 md:h-64 bg-emerald-500/5 rounded-full blur-3xl"
            style={{
              transform: !isMobile
                ? `translateY(${(scrollY - 800) * 0.4}px)`
                : "none",
            }}
          ></div>
          <div
            className="absolute bottom-20 right-20 w-40 sm:w-52 md:w-64 h-40 sm:h-52 md:h-64 bg-cyan-500/5 rounded-full blur-3xl"
            style={{
              transform: !isMobile
                ? `translateY(${(scrollY - 800) * -0.3}px)`
                : "none",
            }}
          ></div>
        </section>
      </Parallax>

      {/* Mission Section - Layered Parallax */}
      <section
        className="relative py-16 sm:py-24 md:py-32 bg-white dark:bg-black overflow-hidden"
        id="mission"
      >
        <div
          className="absolute inset-0 opacity-5 dark:opacity-10"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%2364748b" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            transform: !isMobile
              ? `translateY(${(scrollY - 1200) * 0.15}px)`
              : "none",
          }}
        ></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="flex flex-col md:flex-row items-center gap-8 sm:gap-12 md:gap-16">
            {/* Left Content */}
            <div
              className="w-full md:w-1/2 order-2 md:order-1"
              style={{
                transform: !isMobile
                  ? `translateX(${Math.max((scrollY - 1400) * -0.1, -50)}px)`
                  : "none",
                opacity: Math.min((scrollY - 1200) / 300, 1),
              }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                  <span className="material-icons text-emerald-600 text-xl sm:text-2xl">
                    handshake
                  </span>
                </div>
                <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-xs sm:text-sm">
                  PURPOSE DRIVEN
                </h2>
              </div>

              <h3 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white mb-6 sm:mb-8 leading-tight">
                Our Mission
              </h3>

              <div className="space-y-4 sm:space-y-6">
                <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-slate-900 dark:text-slate-200 font-medium leading-relaxed">
                  "Our mission is to bridge the gap between textile supply and
                  service in Egypt's B2B sector through an eco-conscious
                  approach."
                </p>
                <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-400 leading-relaxed">
                  We aim to be the one-stop textile partner for businesses by
                  delivering high-quality products and value-added services that
                  simplify operations, build long-term partnerships, and make
                  sustainability an accessible standard in the industry.
                </p>
              </div>

              <div className="mt-6 sm:mt-8 md:mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <div className="flex items-start gap-3">
                  <span className="material-icons text-emerald-600 flex-shrink-0 mt-0.5 text-xl sm:text-2xl">
                    verified
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base mb-1">
                      Quality Products
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Sourcing only the best fabrics.
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-icons text-emerald-600 flex-shrink-0 mt-0.5 text-xl sm:text-2xl">
                    all_inclusive
                  </span>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm sm:text-base mb-1">
                      Long-term Partners
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                      Building lasting relationships.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Image */}
            <div
              className="w-full md:w-1/2 order-1 md:order-2"
              style={{
                transform: !isMobile
                  ? `translateX(${Math.min(
                      (scrollY - 1400) * 0.1,
                      50
                    )}px) translateY(${(scrollY - 1400) * -0.05}px)`
                  : "none",
                opacity: Math.min((scrollY - 1200) / 300, 1),
              }}
            >
              <div className="relative rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl h-64 sm:h-80 md:h-96 lg:h-[500px]">
                <Image
                  src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=800&q=80"
                  alt="Sustainable textile production and partnership"
                  fill
                  className="object-cover"
                  unoptimized
                />
                <div className="absolute bottom-4 sm:bottom-6 left-4 sm:left-6 right-4 sm:right-6 bg-white/95 dark:bg-slate-800/95 backdrop-blur-sm px-4 sm:px-5 py-3 rounded-xl shadow-lg">
                  <div className="flex items-center gap-2 sm:gap-3">
                    <span className="material-icons text-emerald-600 text-2xl sm:text-3xl">
                      eco
                    </span>
                    <div>
                      <p className="text-[10px] sm:text-xs text-slate-500 dark:text-slate-400 uppercase font-bold">
                        FOCUS
                      </p>
                      <p className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                        Eco-Conscious Approach
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer - Apple Minimalist */}
      <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div className="md:col-span-2">
              <Image
                src="/logo.png"
                alt="Gantex Logo"
                width={180}
                height={72}
                className="h-16 w-auto object-contain mb-4"
              />
              <p className="text-sm text-slate-600 dark:text-slate-400 max-w-sm">
                Transforming how businesses source, manage, and maintain their
                textiles.
              </p>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-sm">Quick Links</h5>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li>
                  <Link
                    className="hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors"
                    href="/"
                  >
                    Home
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors"
                    href="#"
                  >
                    Services
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors"
                    href="#"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-sm">Contact</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Cairo, Egypt
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                info@gandetex.com
              </p>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-xs text-slate-500 dark:text-slate-600 text-center">
            <p>© 2023 Gande Tex. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
