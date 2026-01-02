"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Parallax } from "react-parallax";
import Image from "next/image";

export default function Contact() {
  const [darkMode, setDarkMode] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    phone: "",
    service: "",
    message: "",
  });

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

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
              href="/services"
            >
              Services
            </Link>
            <Link
              className="text-emerald-600 dark:text-emerald-500 font-medium"
              href="/contact"
            >
              Contact
            </Link>
          </div>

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
            className="block py-3 hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors text-lg"
            href="/services"
            onClick={() => setMobileMenuOpen(false)}
          >
            Services
          </Link>
          <Link
            className="block py-3 text-emerald-600 dark:text-emerald-500 font-medium transition-colors text-lg"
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
        bgImage="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920"
        bgImageAlt="Contact us"
        strength={isMobile ? 200 : 600}
        bgClassName="opacity-20 dark:opacity-10"
      >
        <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden pt-20 px-4 sm:px-6">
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
              Get In Touch
            </p>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-bold mb-4 sm:mb-6 leading-none tracking-tight">
              Contact{" "}
              <span className="bg-gradient-to-r from-emerald-600 to-cyan-500 bg-clip-text text-transparent">
                Us
              </span>
            </h1>
            <p className="text-base sm:text-xl md:text-2xl lg:text-3xl text-slate-600 dark:text-slate-400 font-light max-w-3xl mx-auto">
              Let's discuss how we can elevate your textile experience
            </p>
          </div>
        </section>
      </Parallax>

      {/* Contact Form & Info Section */}
      <section className="relative py-16 sm:py-24 md:py-32 bg-white dark:bg-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
            {/* Contact Form */}
            <div
              style={{
                transform: !isMobile
                  ? `translateX(${Math.max((scrollY - 200) * -0.1, -30)}px)`
                  : "none",
                opacity: Math.min((scrollY - 100) / 300, 1),
              }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Send us a message
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-6 sm:mb-8">
                Fill out the form below and we'll get back to you within 24
                hours.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-6">
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm sm:text-base"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm sm:text-base"
                      placeholder="john@company.com"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4 sm:gap-6">
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm sm:text-base"
                      placeholder="Company Name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold mb-2">
                      Phone
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm sm:text-base"
                      placeholder="+20 XXX XXX XXXX"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm sm:text-base"
                  >
                    <option value="">Select a service</option>
                    <option value="linen">Linen Management</option>
                    <option value="uniforms">Uniform Solutions</option>
                    <option value="bedding">Bedding & Towels</option>
                    <option value="consulting">Textile Consulting</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">
                    Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all resize-none text-sm sm:text-base"
                    placeholder="Tell us about your project..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full font-semibold hover:bg-emerald-700 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:scale-[1.02] text-sm sm:text-base"
                >
                  Send Message
                </button>
              </form>
            </div>

            {/* Contact Information */}
            <div
              style={{
                transform: !isMobile
                  ? `translateX(${Math.min((scrollY - 200) * 0.1, 30)}px)`
                  : "none",
                opacity: Math.min((scrollY - 100) / 300, 1),
              }}
            >
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4 sm:mb-6">
                Get in touch
              </h2>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-400 mb-8 sm:mb-12">
                We're here to help and answer any questions you might have. We
                look forward to hearing from you.
              </p>

              <div className="space-y-6 sm:space-y-8">
                {/* Office Address */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      location_on
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      Office Address
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      37 Ibrahim Street
                      <br />
                      Heliopolis, Egypt
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      email
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <a
                      href="mailto:info@gandeegy.onmicrosoft.com"
                      className="text-emerald-600 dark:text-emerald-500 hover:underline break-all"
                    >
                      info@gandeegy.onmicrosoft.com
                    </a>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                      We'll respond within 24 hours
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      phone
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      Phone / WhatsApp
                    </h3>
                    <a
                      href="tel:+2010XXXXXXX"
                      className="text-emerald-600 dark:text-emerald-500 hover:underline"
                    >
                      +20 10X XXX XXXX
                    </a>
                    <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
                      Mon-Fri: 9am - 6pm EET
                    </p>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="material-icons text-emerald-600 dark:text-emerald-500">
                      schedule
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-lg mb-1">
                      Business Hours
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Monday - Friday: 9:00 AM - 6:00 PM
                      <br />
                      Saturday: 10:00 AM - 2:00 PM
                      <br />
                      Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media */}
              <div className="mt-8 sm:mt-12 pt-8 sm:pt-12 border-t border-slate-200 dark:border-slate-800">
                <h3 className="font-semibold text-base sm:text-lg mb-4">
                  Follow Us
                </h3>
                <div className="flex gap-3 sm:gap-4">
                  <a
                    href="#"
                    className="w-12 h-12 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-xl flex items-center justify-center transition-all"
                  >
                    <span className="material-icons text-emerald-600">
                      facebook
                    </span>
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-xl flex items-center justify-center transition-all"
                  >
                    <span className="material-icons text-emerald-600">
                      link
                    </span>
                  </a>
                  <a
                    href="#"
                    className="w-12 h-12 bg-emerald-500/10 hover:bg-emerald-500/20 rounded-xl flex items-center justify-center transition-all"
                  >
                    <span className="material-icons text-emerald-600">
                      email
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <Parallax blur={0} strength={isMobile ? 100 : 200}>
        <section className="relative py-16 sm:py-24 md:py-32 bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-black">
          <div
            className="max-w-4xl mx-auto px-4 sm:px-6"
            style={{
              opacity: Math.min((scrollY - 1000) / 300, 1),
            }}
          >
            <div className="text-center mb-12 sm:mb-16">
              <p className="text-xs sm:text-sm font-semibold tracking-wider uppercase text-emerald-600 dark:text-emerald-500 mb-3 sm:mb-4">
                FAQ
              </p>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
                Frequently Asked Questions
              </h2>
            </div>

            <div className="space-y-4 sm:space-y-6">
              <details className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                <summary className="flex justify-between items-center cursor-pointer font-semibold text-lg">
                  What areas do you serve?
                  <span className="material-icons group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                  We primarily serve Cairo and surrounding areas in Egypt, with
                  plans to expand to other major cities soon.
                </p>
              </details>

              <details className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                <summary className="flex justify-between items-center cursor-pointer font-semibold text-lg">
                  What is your minimum order requirement?
                  <span className="material-icons group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                  Minimum order requirements vary by service. Contact us for
                  specific details based on your needs.
                </p>
              </details>

              <details className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                <summary className="flex justify-between items-center cursor-pointer font-semibold text-lg">
                  How quickly can you get started?
                  <span className="material-icons group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                  After initial consultation and contract signing, we can
                  typically begin service within 1-2 weeks.
                </p>
              </details>

              <details className="group bg-white dark:bg-slate-800 rounded-2xl p-6 shadow-sm">
                <summary className="flex justify-between items-center cursor-pointer font-semibold text-lg">
                  Do you offer emergency services?
                  <span className="material-icons group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <p className="mt-4 text-slate-600 dark:text-slate-400">
                  Yes, we offer 24/7 emergency support for our contracted
                  clients to ensure your operations never stop.
                </p>
              </details>
            </div>
          </div>
        </section>
      </Parallax>

      {/* Footer */}
      <footer className="bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-6xl mx-auto px-6">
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
                textiles. Building a smarter, more sustainable future.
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
                    href="/contact"
                  >
                    Contact
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h5 className="font-semibold mb-4 text-sm">Contact</h5>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                37 Ibrahim Street
                <br />
                Heliopolis, Egypt
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
                info@gandeegy.onmicrosoft.com
              </p>
            </div>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-800 pt-8 text-xs text-slate-500 dark:text-slate-600 text-center">
            <p>© 2021-2024 Gande Tex. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
