"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Parallax } from "react-parallax";

export default function Services() {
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
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
              href="/vision-mission"
            >
              Vision & Mission
            </Link>
            <Link
              className="text-emerald-600 dark:text-emerald-500 font-medium"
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
            className="block py-3 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors text-lg"
            href="/vision-mission"
            onClick={() => setMobileMenuOpen(false)}
          >
            Vision & Mission
          </Link>
          <Link
            className="block py-3 text-emerald-600 dark:text-emerald-500 font-medium transition-colors text-lg"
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
        bgImage="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1920"
        bgImageAlt="Textile manufacturing"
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
              What We Offer
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-none tracking-tight px-4">
              Our{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-cyan-500 bg-clip-text text-transparent">
                Services
              </span>
            </h1>
            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-slate-600 dark:text-slate-400 font-light max-w-3xl mx-auto px-4">
              Comprehensive textile solutions for the hospitality industry
            </p>
          </div>

          {/* Floating Elements */}
          <div
            className="absolute top-1/4 left-10 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl"
            style={{ transform: `translateY(${scrollY * 0.3}px)` }}
          ></div>
          <div
            className="absolute bottom-1/4 right-10 w-40 h-40 bg-cyan-500/10 rounded-full blur-3xl"
            style={{ transform: `translateY(${scrollY * 0.2}px)` }}
          ></div>
        </section>
      </Parallax>

      {/* Linen Management Section */}
      <Parallax
        blur={{ min: -20, max: 20 }}
        bgImage="https://images.unsplash.com/photo-1631889992332-7a8a2c4d7e77?w=1920"
        bgImageAlt="Linen service"
        strength={isMobile ? 200 : 500}
      >
        <section
          className="relative min-h-screen flex items-center justify-center py-16 sm:py-24 md:py-32"
          id="vision"
        >
          <div className="absolute inset-0 bg-slate-900/80 dark:bg-black/80"></div>

          <div
            className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6"
            style={{
              transform: !isMobile
                ? `translateY(${(scrollY - 400) * 0.2}px)`
                : "none",
            }}
          >
            <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
              <div>
                <div
                  className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 sm:mb-8 rounded-xl sm:rounded-2xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-500/20"
                  style={{
                    transform: !isMobile
                      ? `rotate(${(scrollY - 400) * 0.05}deg)`
                      : "none",
                  }}
                >
                  <span className="material-icons text-4xl sm:text-5xl text-emerald-400">
                    local_laundry_service
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 sm:mb-6 tracking-tight">
                  Linen Management
                </h2>
                <p className="text-base sm:text-lg md:text-xl text-white/70 mb-6 sm:mb-8 leading-relaxed">
                  Professional linen supply and maintenance services that ensure
                  your business always has fresh, high-quality linens.
                </p>
              </div>

              <div className="bg-white/5 backdrop-blur-xl rounded-2xl sm:rounded-3xl p-6 sm:p-8 border border-white/10">
                <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 sm:mb-6">
                  What's Included:
                </h3>
                <ul className="space-y-3 sm:space-y-4">
                  <li className="flex items-start gap-3 text-white/80">
                    <span className="material-icons text-emerald-400 mt-1">
                      check_circle
                    </span>
                    <div>
                      <strong className="block text-white">
                        Daily Collection & Delivery
                      </strong>
                      <span className="text-sm text-white/60">
                        Scheduled pickups and drop-offs at your convenience
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-white/80">
                    <span className="material-icons text-emerald-400 mt-1">
                      check_circle
                    </span>
                    <div>
                      <strong className="block text-white">
                        Quality Inspection
                      </strong>
                      <span className="text-sm text-white/60">
                        Thorough checks to maintain standards
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-white/80">
                    <span className="material-icons text-emerald-400 mt-1">
                      check_circle
                    </span>
                    <div>
                      <strong className="block text-white">
                        Inventory Management
                      </strong>
                      <span className="text-sm text-white/60">
                        Real-time tracking and automated reordering
                      </span>
                    </div>
                  </li>
                  <li className="flex items-start gap-3 text-white/80">
                    <span className="material-icons text-emerald-400 mt-1">
                      check_circle
                    </span>
                    <div>
                      <strong className="block text-white">
                        Professional Laundering
                      </strong>
                      <span className="text-sm text-white/60">
                        State-of-the-art cleaning processes
                      </span>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
      </Parallax>

      {/* Uniform Solutions Section */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-white dark:bg-black overflow-hidden">
        <div
          className="absolute inset-0 opacity-5 dark:opacity-10"
          style={{
            backgroundImage:
              'url("data:image/svg+xml,%3Csvg width="60" height="60" viewBox="0 0 60 60" xmlns="http://www.w3.org/2000/svg"%3E%3Cg fill="none" fill-rule="evenodd"%3E%3Cg fill="%2364748b" fill-opacity="1"%3E%3Cpath d="M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zM36 0v4h-4v2h4v4h2V2h4V0h-4zM0 34v-4H2v4h4v2H2v4H0v-4H2v-2H0zM0 0v4h2V0h4V2H2v4H0z"/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            transform: `translateY(${(scrollY - 1200) * 0.15}px)`,
          }}
        ></div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid md:grid-cols-2 gap-8 sm:gap-12 md:gap-16 items-center">
            {/* Content */}
            <div
              className="order-2 md:order-1"
              style={{
                transform: !isMobile
                  ? `translateX(${Math.max((scrollY - 1400) * -0.1, -50)}px)`
                  : "none",
                opacity: Math.min((scrollY - 1200) / 300, 1),
              }}
            >
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 rounded-xl sm:rounded-2xl flex items-center justify-center mb-6 sm:mb-8">
                <span className="material-icons text-4xl sm:text-5xl text-emerald-600 dark:text-emerald-500">
                  checkroom
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight">
                Uniform Solutions
              </h2>
              <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-6 sm:mb-8 leading-relaxed">
                Create a lasting impression with custom-designed uniforms that
                reflect your brand identity and ensure staff comfort.
              </p>

              <div className="space-y-4 sm:space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      palette
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Custom Design & Branding
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Tailored designs with your logo and brand colors
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      texture
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Premium Fabrics
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Durable, comfortable materials built to last
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      build
                    </span>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-1">
                      Maintenance Included
                    </h4>
                    <p className="text-slate-600 dark:text-slate-400">
                      Professional cleaning and repairs as needed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Image */}
            <div
              className="order-1 md:order-2"
              style={{
                transform: !isMobile
                  ? `translateX(${Math.min((scrollY - 1400) * 0.1, 50)}px)`
                  : "none",
                opacity: Math.min((scrollY - 1200) / 300, 1),
              }}
            >
              <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square">
                <Image
                  alt="Custom uniforms"
                  className="object-cover"
                  src="https://images.unsplash.com/photo-1556742111-a301076d9d18?w=800"
                  fill
                  unoptimized
                />
                <div className="absolute bottom-6 left-6 right-6 bg-white/95 dark:bg-black/95 backdrop-blur-xl rounded-2xl p-4 border border-slate-200/50 dark:border-slate-800/50">
                  <div className="flex items-center gap-3">
                    <span className="material-icons text-emerald-600 text-2xl">
                      checkroom
                    </span>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400 uppercase font-semibold">
                        Professional
                      </p>
                      <p className="font-semibold text-sm">
                        Custom Designed Uniforms
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bedding & Towels Section */}
      <Parallax
        blur={{ min: -20, max: 20 }}
        bgImage="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=1920"
        bgImageAlt="Luxury bedding"
        strength={isMobile ? 200 : 500}
      >
        <section className="relative min-h-screen flex items-center justify-center py-16 sm:py-24 md:py-32">
          <div className="absolute inset-0 bg-black/70 dark:bg-black/80"></div>

          <div
            className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center"
            style={{
              opacity: Math.min((scrollY - 2000) / 300, 1),
            }}
          >
            <div
              className="inline-flex items-center justify-center w-16 h-16 sm:w-20 sm:h-20 mb-6 sm:mb-8 rounded-xl sm:rounded-2xl bg-emerald-500/10 backdrop-blur-sm border border-emerald-500/20"
              style={{
                transform: !isMobile
                  ? `translateY(${(scrollY - 2200) * -0.1}px)`
                  : "none",
              }}
            >
              <span className="material-icons text-4xl sm:text-5xl text-emerald-400">
                bedroom_parent
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-6 sm:mb-8 tracking-tight">
              Bedding & Towels
            </h2>
            <p className="text-lg sm:text-xl md:text-2xl text-white/70 max-w-3xl mx-auto mb-12 sm:mb-16">
              Elevate guest experience with luxurious bedding and towels
            </p>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mt-12 sm:mt-16">
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10">
                <span className="material-icons text-4xl text-emerald-400 mb-4">
                  spa
                </span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Egyptian Cotton
                </h3>
                <p className="text-white/70">
                  Premium long-staple cotton for unmatched softness and
                  durability
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10">
                <span className="material-icons text-4xl text-emerald-400 mb-4">
                  star
                </span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Thread Count Options
                </h3>
                <p className="text-white/70">
                  From 300 to 1000 thread count to match your standards
                </p>
              </div>
              <div className="bg-white/5 backdrop-blur-xl rounded-3xl p-6 sm:p-8 border border-white/10">
                <span className="material-icons text-4xl text-emerald-400 mb-4">
                  autorenew
                </span>
                <h3 className="text-2xl font-bold text-white mb-4">
                  Replacement Program
                </h3>
                <p className="text-white/70">
                  Automatic replacement of worn items to maintain quality
                </p>
              </div>
            </div>
          </div>
        </section>
      </Parallax>

      {/* Textile Consulting Section */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-white to-slate-50 dark:from-black dark:to-slate-900">
        <div
          className="max-w-6xl mx-auto px-4 sm:px-6 text-center"
          style={{
            opacity: Math.min((scrollY - 2600) / 300, 1),
          }}
        >
          <div className="w-16 h-16 sm:w-20 sm:h-20 bg-emerald-500/10 rounded-xl sm:rounded-2xl flex items-center justify-center mx-auto mb-6 sm:mb-8">
            <span className="material-icons text-4xl sm:text-5xl text-emerald-600 dark:text-emerald-500">
              inventory_2
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight">
            Textile Consulting
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 max-w-3xl mx-auto mb-8 sm:mb-12">
            Expert guidance to optimize your textile operations and reduce costs
          </p>

          <div className="grid sm:grid-cols-2 gap-6 sm:gap-8 max-w-4xl mx-auto mt-12 sm:mt-16">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg text-left">
              <span className="material-icons text-3xl text-emerald-600 mb-4">
                assessment
              </span>
              <h3 className="text-2xl font-bold mb-3">Cost Optimization</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Analyze your textile spend and identify savings opportunities
                without compromising quality.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg text-left">
              <span className="material-icons text-3xl text-emerald-600 mb-4">
                eco
              </span>
              <h3 className="text-2xl font-bold mb-3">Sustainability Audit</h3>
              <p className="text-slate-600 dark:text-slate-400">
                Evaluate your environmental impact and implement eco-friendly
                practices.
              </p>
            </div>
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 sm:p-8 shadow-lg text-left md:col-span-2">
              <span className="material-icons text-3xl text-emerald-600 mb-4">
                lightbulb
              </span>
              <h3 className="text-2xl font-bold mb-3">
                Industry Best Practices
              </h3>
              <p className="text-slate-600 dark:text-slate-400">
                Leverage our expertise to implement proven strategies from
                leading hotels and restaurants.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-black">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 tracking-tight">
            Ready to Elevate
            <br />
            <span className="bg-gradient-to-r from-emerald-600 to-cyan-500 bg-clip-text text-transparent">
              Your Textile Standards?
            </span>
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-slate-600 dark:text-slate-400 mb-8 sm:mb-12 max-w-2xl mx-auto">
            Let's discuss how our services can benefit your business
          </p>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
            <button className="w-full sm:w-auto bg-emerald-600 text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-semibold hover:bg-emerald-700 transition-all duration-300 text-base sm:text-lg shadow-xl hover:shadow-2xl transform hover:scale-105">
              Request Quote
            </button>
            <button className="w-full sm:w-auto bg-transparent border-2 border-slate-900 dark:border-white text-slate-900 dark:text-white px-8 sm:px-10 py-4 sm:py-5 rounded-full font-semibold hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-black transition-all duration-300 text-base sm:text-lg">
              Schedule Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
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
                    href="/vision-mission"
                  >
                    Vision & Mission
                  </Link>
                </li>
                <li>
                  <Link
                    className="hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors"
                    href="/services"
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
