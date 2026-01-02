"use client";

import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { Parallax } from "react-parallax";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check if mobile on mount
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
    <div
      className="relative bg-black overflow-x-hidden"
      suppressHydrationWarning
    >
      {/* Global Animated Background - Fixed with Multiple Layers */}
      <div className="fixed inset-0 z-0" suppressHydrationWarning>
        {/* Primary gradient blobs */}
        <div className="absolute top-1/4 left-1/4 w-64 md:w-96 h-64 md:h-96 bg-emerald-500/40 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-64 md:w-96 h-64 md:h-96 bg-cyan-500/40 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 md:w-[600px] h-80 md:h-[600px] bg-purple-500/30 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>

        {/* Secondary flowing blobs */}
        <div
          className="absolute top-0 right-1/3 w-60 md:w-80 h-60 md:h-80 bg-emerald-400/30 rounded-full blur-3xl transition-all duration-1000"
          style={{
            transform: `translateY(${scrollY * 0.4}px) translateX(${
              Math.sin(scrollY * 0.01) * 50
            }px)`,
          }}
        ></div>
        <div
          className="absolute bottom-0 left-1/3 w-60 md:w-80 h-60 md:h-80 bg-cyan-400/30 rounded-full blur-3xl transition-all duration-1000"
          style={{
            transform: `translateY(${-scrollY * 0.3}px) translateX(${
              Math.cos(scrollY * 0.01) * 50
            }px)`,
          }}
        ></div>

        {/* Tertiary ambient blobs */}
        <div
          className="absolute top-1/3 right-1/4 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"
          style={{
            transform: `translateY(${scrollY * 0.25}px) scale(${
              1 + Math.sin(scrollY * 0.005) * 0.2
            })`,
          }}
        ></div>
        <div
          className="absolute bottom-1/3 left-1/4 w-72 h-72 bg-teal-500/20 rounded-full blur-3xl"
          style={{
            transform: `translateY(${-scrollY * 0.2}px) scale(${
              1 + Math.cos(scrollY * 0.005) * 0.2
            })`,
          }}
        ></div>

        {/* Gradient overlays that change with scroll */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-cyan-900/20 transition-opacity duration-1000"
          style={{ opacity: Math.min(scrollY / 1000, 0.5) }}
        ></div>
        <div
          className="absolute inset-0 bg-gradient-to-tl from-purple-900/20 via-transparent to-blue-900/20 transition-opacity duration-1000"
          style={{ opacity: Math.min((scrollY - 500) / 1000, 0.5) }}
        ></div>
      </div>

      {/* Animated Grid Pattern Overlay - Fixed */}
      <div
        className="fixed inset-0 opacity-10 md:opacity-20 z-0 transition-opacity duration-500"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.15) 1px, transparent 0)",
          backgroundSize: "40px 40px",
          opacity: 0.15 + Math.sin(scrollY * 0.01) * 0.05,
        }}
      ></div>

      {/* Flowing color waves */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute w-full h-32 bg-gradient-to-r from-transparent via-emerald-500/10 to-transparent blur-2xl"
          style={{
            top: `${20 + Math.sin(scrollY * 0.003) * 10}%`,
            transform: `translateX(${Math.sin(scrollY * 0.002) * 100}px)`,
            transition: "all 0.5s ease-out",
          }}
        ></div>
        <div
          className="absolute w-full h-32 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent blur-2xl"
          style={{
            top: `${60 + Math.cos(scrollY * 0.004) * 10}%`,
            transform: `translateX(${Math.cos(scrollY * 0.003) * -100}px)`,
            transition: "all 0.5s ease-out",
          }}
        ></div>
      </div>

      <div className="relative z-10" suppressHydrationWarning>
        <Header />
        <Hero />

        {/* Modern About Section */}
        <section className="relative min-h-screen flex items-center py-16 md:py-32">
          {/* Multi-layer gradient overlay with melting effect */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black/80 transition-all duration-1000"
            style={{
              opacity: Math.min((scrollY - 400) / 400, 0.9),
              transform: `translateY(${(scrollY - 600) * 0.05}px)`,
            }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-tr from-emerald-900/30 via-transparent to-cyan-900/30 transition-all duration-1000"
            style={{
              opacity: Math.min((scrollY - 500) / 400, 0.6),
              transform: `scale(${1 + (scrollY - 600) * 0.0001})`,
            }}
          ></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
            <div className="grid lg:grid-cols-2 gap-8 md:gap-16 items-center">
              {/* Left Content */}
              <div
                style={{
                  transform: !isMobile
                    ? `translateX(${Math.max((scrollY - 400) * -0.1, -30)}px)`
                    : "none",
                  opacity: Math.min((scrollY - 200) / 300, 1),
                }}
              >
                <div className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-4 md:mb-6 backdrop-blur-sm">
                  <span className="text-emerald-400 text-xs md:text-sm font-semibold">
                    WHO WE ARE
                  </span>
                </div>
                <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 md:mb-8 leading-tight">
                  From Retail to
                  <br />
                  <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                    B2B Excellence
                  </span>
                </h2>
                <p className="text-base md:text-lg lg:text-xl text-slate-300 leading-relaxed mb-6 md:mb-8">
                  Gande Tex began as a trusted retail brand in home linens and
                  evolved into a textile manufacturing and management company
                  built on quality, sustainability, and partnership. We oversee
                  the full textile process — from supply to care — ensuring
                  consistency and efficiency for our clients across Egypt's
                  hospitality industry.
                </p>
                <div className="flex flex-col sm:flex-row flex-wrap gap-3 md:gap-4">
                  <Link
                    href="/vision-mission"
                    className="group px-6 md:px-8 py-3 md:py-4 bg-emerald-600 hover:bg-emerald-500 rounded-full font-semibold text-white transition-all duration-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 text-sm md:text-base"
                  >
                    Our Story
                    <span className="material-icons group-hover:translate-x-1 transition-transform text-lg md:text-xl">
                      arrow_forward
                    </span>
                  </Link>
                  <Link
                    href="/contact"
                    className="px-6 md:px-8 py-3 md:py-4 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full font-semibold text-white transition-all duration-300 backdrop-blur-sm text-center text-sm md:text-base"
                  >
                    Get in Touch
                  </Link>
                </div>
              </div>

              {/* Right Image Grid */}
              <div
                className="relative mt-8 lg:mt-0"
                style={{
                  transform: !isMobile
                    ? `translateX(${Math.min((scrollY - 400) * 0.1, 30)}px)`
                    : "none",
                  opacity: Math.min((scrollY - 200) / 300, 1),
                }}
              >
                <div className="grid grid-cols-2 gap-3 md:gap-4">
                  <div className="space-y-3 md:space-y-4">
                    <div className="relative h-40 sm:h-48 md:h-64 rounded-xl md:rounded-2xl overflow-hidden group bg-slate-800/50 backdrop-blur-sm border border-white/10">
                      <Image
                        src="https://images.unsplash.com/photo-1582735689369-4fe89db7114c?w=600&q=80"
                        alt="Luxury linens"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    <div className="relative h-32 sm:h-40 md:h-48 rounded-xl md:rounded-2xl overflow-hidden group bg-slate-800/50 backdrop-blur-sm border border-white/10">
                      <Image
                        src="https://images.unsplash.com/photo-1616047006789-b7af5afb8c20?w=600&q=80"
                        alt="Premium textiles"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                  </div>
                  <div className="space-y-3 md:space-y-4 pt-6 md:pt-8">
                    <div className="relative h-32 sm:h-40 md:h-48 rounded-xl md:rounded-2xl overflow-hidden group bg-slate-800/50 backdrop-blur-sm border border-white/10">
                      <Image
                        src="https://images.unsplash.com/photo-1556742111-a301076d9d18?w=600&q=80"
                        alt="Custom uniforms"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                    <div className="relative h-40 sm:h-48 md:h-64 rounded-xl md:rounded-2xl overflow-hidden group bg-slate-800/50 backdrop-blur-sm border border-white/10">
                      <Image
                        src="https://images.unsplash.com/photo-1445991842772-097fea258e7b?w=600&q=80"
                        alt="Textile management"
                        fill
                        className="object-cover group-hover:scale-110 transition-transform duration-700"
                        unoptimized
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Services Showcase */}
        <section className="relative py-16 md:py-32 overflow-hidden">
          {/* Melting gradient overlay with wave effect */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/30 to-black/60 transition-all duration-1000"
            style={{
              opacity: Math.min((scrollY - 1000) / 400, 0.8),
              transform: `translateY(${(scrollY - 1200) * 0.08}px)`,
            }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-bl from-cyan-900/20 via-transparent to-purple-900/20 transition-all duration-1000"
            style={{
              opacity: Math.min((scrollY - 1200) / 400, 0.5),
              transform: `rotate(${(scrollY - 1200) * 0.01}deg)`,
            }}
          ></div>

          {/* Flowing color strips */}
          <div
            className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-emerald-400/50 to-transparent"
            style={{
              transform: `scaleX(${Math.min((scrollY - 1200) / 400, 1)})`,
            }}
          ></div>

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center mb-12 md:mb-20">
              <div className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-4 md:mb-6 backdrop-blur-sm">
                <span className="text-emerald-400 text-xs md:text-sm font-semibold">
                  OUR SERVICES
                </span>
              </div>
              <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 md:mb-6 px-4">
                Complete{" "}
                <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
                  Textile Management
                </span>
              </h2>
              <p className="text-base md:text-lg lg:text-xl text-slate-300 max-w-2xl mx-auto px-4">
                Tailored solutions combining product supply, lifecycle
                management, and sustainability
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 md:gap-6">
              {[
                {
                  icon: "local_laundry_service",
                  title: "Textile Supply & Care",
                  description:
                    "High-quality textile products with professional laundry care and maintenance services",
                  features: [
                    "Premium Materials",
                    "Professional Cleaning",
                    "Quality Control",
                  ],
                  gradient: "from-emerald-500/20 to-cyan-500/20",
                },
                {
                  icon: "checkroom",
                  title: "Custom Solutions",
                  description:
                    "Tailored textile products from uniforms to linens and home wear for every business need",
                  features: [
                    "Custom Design",
                    "Diverse Materials",
                    "Industry Standards",
                  ],
                  gradient: "from-cyan-500/20 to-blue-500/20",
                },
                {
                  icon: "autorenew",
                  title: "Lifecycle Management",
                  description:
                    "Complete oversight from sourcing and cleaning to replacement and renewal",
                  features: [
                    "End-to-End Service",
                    "Efficiency Tracking",
                    "Timely Replacement",
                  ],
                  gradient: "from-blue-500/20 to-purple-500/20",
                },
                {
                  icon: "eco",
                  title: "Sustainability Program",
                  description:
                    "Upcycling and recycling initiatives that transform used textiles into new products",
                  features: [
                    "Waste Reduction",
                    "Eco-Conscious",
                    "Circular Economy",
                  ],
                  gradient: "from-purple-500/20 to-pink-500/20",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="group relative"
                  style={{
                    transform: !isMobile
                      ? `translateY(${Math.max(
                          30 - (scrollY - 1400 - index * 100) * 0.1,
                          0
                        )}px)`
                      : "none",
                    opacity: Math.min((scrollY - 1200 - index * 100) / 200, 1),
                  }}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.gradient} rounded-2xl md:rounded-3xl blur-xl group-hover:blur-2xl transition-all duration-500 opacity-0 group-hover:opacity-100`}
                  ></div>

                  <div className="relative bg-black/40 backdrop-blur-xl rounded-2xl md:rounded-3xl p-6 md:p-8 border border-white/10 group-hover:border-emerald-500/50 transition-all duration-500">
                    <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 rounded-xl md:rounded-2xl flex items-center justify-center mb-4 md:mb-6 group-hover:scale-110 transition-transform duration-300 backdrop-blur-sm border border-white/10">
                      <span className="material-icons text-3xl md:text-4xl text-emerald-400">
                        {service.icon}
                      </span>
                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 md:mb-3">
                      {service.title}
                    </h3>
                    <p className="text-sm md:text-base text-slate-300 mb-4 md:mb-6 leading-relaxed">
                      {service.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-4 md:mb-6">
                      {service.features.map((feature, idx) => (
                        <span
                          key={idx}
                          className="px-2 md:px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-slate-300 backdrop-blur-sm"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>

                    <Link
                      href="/services"
                      className="inline-flex items-center gap-2 text-emerald-400 font-semibold group-hover:gap-3 transition-all text-sm md:text-base"
                    >
                      Learn More
                      <span className="material-icons text-lg md:text-xl">
                        arrow_forward
                      </span>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Parallax Section */}
        <section className="relative py-16 md:py-32">
          {/* Pulsating gradient overlays */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/70 transition-all duration-1000"
            style={{
              opacity: Math.min((scrollY - 2200) / 400, 0.7),
              transform: `translateY(${(scrollY - 2400) * -0.05}px)`,
            }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 via-transparent to-blue-900/20 transition-all duration-1000"
            style={{
              opacity: 0.3 + Math.sin((scrollY - 2400) * 0.005) * 0.2,
            }}
          ></div>

          <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
            <div className="inline-block px-3 md:px-4 py-1.5 md:py-2 bg-emerald-500/10 rounded-full border border-emerald-500/20 mb-4 md:mb-6 backdrop-blur-sm">
              <span className="text-emerald-400 text-xs md:text-sm font-semibold">
                TESTIMONIALS
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-8 md:mb-16">
              Trusted by Leading Hotels
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {[1, 2, 3].map((_, index) => (
                <div
                  key={index}
                  className="bg-black/30 backdrop-blur-xl rounded-xl md:rounded-2xl p-6 md:p-8 border border-white/10"
                  style={{
                    transform: !isMobile
                      ? `translateY(${
                          (scrollY - 2600) * (0.05 + index * 0.02)
                        }px)`
                      : "none",
                    opacity: Math.min((scrollY - 2400) / 300, 1),
                  }}
                >
                  <div className="flex gap-1 mb-3 md:mb-4 justify-center sm:justify-start">
                    {[...Array(5)].map((_, i) => (
                      <span
                        key={i}
                        className="material-icons text-yellow-400 text-lg md:text-xl"
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <p className="text-sm md:text-base text-white/90 italic mb-4 md:mb-6 leading-relaxed">
                    "Exceptional service and quality. Gantex has transformed our
                    linen management completely."
                  </p>
                  <div className="flex items-center gap-3 justify-center sm:justify-start">
                    <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full"></div>
                    <div className="text-left">
                      <div className="font-semibold text-white text-sm md:text-base">
                        Hotel Manager
                      </div>
                      <div className="text-xs md:text-sm text-slate-400">
                        5-Star Resort
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section with Modern Design */}
        <section className="relative py-16 md:py-32 overflow-hidden">
          {/* Final melting gradients */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50 transition-all duration-1000"
            style={{ opacity: Math.min((scrollY - 3000) / 400, 0.8) }}
          ></div>
          <div
            className="absolute inset-0 bg-gradient-to-r from-emerald-900/30 via-cyan-900/30 to-purple-900/30 transition-all duration-1000"
            style={{
              opacity: Math.min((scrollY - 3200) / 400, 0.6),
              transform: `translateX(${
                Math.sin((scrollY - 3000) * 0.002) * 50
              }px)`,
            }}
          ></div>

          <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white mb-4 md:mb-6 leading-tight">
              Ready to Partner
              <br />
              <span className="bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent">
                with Gande Tex?
              </span>
            </h2>
            <p className="text-base md:text-lg lg:text-xl text-slate-300 mb-8 md:mb-12 max-w-2xl mx-auto">
              Join leading hotels, restaurants, and hospitality businesses who
              trust Gande Tex for complete textile solutions
            </p>

            <div className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center">
              <Link
                href="/contact"
                className="group px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 rounded-full font-semibold text-white text-base md:text-lg transition-all duration-300 shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 flex items-center justify-center gap-2"
              >
                Get Started Today
                <span className="material-icons group-hover:translate-x-1 transition-transform">
                  arrow_forward
                </span>
              </Link>
              <Link
                href="/services"
                className="px-8 md:px-10 py-4 md:py-5 bg-white/5 hover:bg-white/10 border-2 border-white/20 hover:border-white/40 rounded-full font-semibold text-white text-base md:text-lg transition-all duration-300 backdrop-blur-sm"
              >
                Explore Services
              </Link>
            </div>
          </div>
        </section>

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
                  Transforming textile management since 2021 through quality,
                  sustainability, and partnership. Building a smarter, more
                  sustainable future for businesses across Egypt.
                </p>
              </div>
              <div>
                <h5 className="font-semibold mb-4 text-sm text-white">
                  Quick Links
                </h5>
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
                      className="hover:text-emerald-600 dark:hover:text-emerald-500 transition-colors "
                      href="/contact"
                    >
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
              <div>
                <h5 className="font-semibold mb-4 text-sm text-white">
                  Contact
                </h5>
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
    </div>
  );
}
