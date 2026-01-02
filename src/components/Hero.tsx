"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function Hero() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black px-4 sm:px-6">
      {/* Animated Background */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/30 rounded-full blur-3xl animate-pulse"></div>
        <div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/30 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1s" }}
        ></div>
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        ></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, rgba(16, 185, 129, 0.15) 1px, transparent 0)",
          backgroundSize: "50px 50px",
        }}
      ></div>

      {/* Content */}
      <div
        className="relative z-10 max-w-7xl mx-auto text-center"
        style={{
          transform: `translateY(${scrollY * 0.3}px)`,
          opacity: Math.max(1 - scrollY / 600, 0),
        }}
      >
        {/* Badge */}
        <div
          className="inline-block mb-6 md:mb-8 animate-fade-in"
          style={{
            animationDelay: "0.2s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <div className="inline-flex items-center gap-2 px-3 md:px-4 py-1.5 md:py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full backdrop-blur-sm mt-7 md:mt-7 lg:mt-12">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="text-emerald-400 text-xs md:text-sm font-semibold">
              Building the Future of Textile Management Since 2021
            </span>
          </div>
        </div>

        {/* Main Headline */}
        <h1
          className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl 2xl:text-9xl font-bold mb-6 md:mb-8 leading-none tracking-tight animate-fade-in px-4"
          style={{
            animationDelay: "0.4s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <span className="block text-white mb-2 md:mb-4">Complete</span>
          <span className="block bg-gradient-to-r from-emerald-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
            Textile Solutions
          </span>
        </h1>

        {/* Subtitle */}
        <p
          className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl text-slate-300 mb-8 md:mb-12 max-w-4xl mx-auto leading-relaxed animate-fade-in px-4"
          style={{
            animationDelay: "0.6s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          From trusted retail brand to comprehensive textile manufacturing and
          management partner — transforming Egypt's hospitality industry with
          quality and sustainability
        </p>

        {/* CTA Buttons */}
        <div
          className="flex flex-col sm:flex-row gap-3 md:gap-4 justify-center items-center animate-fade-in px-4"
          style={{
            animationDelay: "0.8s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          <Link
            href="/contact"
            className="w-full sm:w-auto group px-8 md:px-10 py-4 md:py-5 bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 rounded-full font-semibold text-white text-base md:text-lg transition-all duration-300 shadow-2xl shadow-emerald-500/25 hover:shadow-emerald-500/40 hover:scale-105 flex items-center justify-center gap-2"
          >
            Get Started
            <span className="material-icons group-hover:translate-x-1 transition-transform">
              arrow_forward
            </span>
          </Link>
          <Link
            href="/services"
            className="w-full sm:w-auto px-8 md:px-10 py-4 md:py-5 bg-white/5 hover:bg-white/10 border-2 border-white/20 hover:border-white/40 rounded-full font-semibold text-white text-base md:text-lg transition-all duration-300 backdrop-blur-sm text-center"
          >
            Explore Services
          </Link>
        </div>

        {/* Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mt-12 md:mt-20 animate-fade-in px-4"
          style={{
            animationDelay: "1s",
            opacity: 0,
            animationFillMode: "forwards",
          }}
        >
          {[
            { number: "2021", label: "Established" },
            { number: "B2B", label: "Focus" },
            { number: "2026", label: "Regional Goal" },
            { number: "100%", label: "Quality" },
          ].map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent mb-1 md:mb-2 group-hover:scale-110 transition-transform">
                {stat.number}
              </div>
              <div className="text-slate-400 text-xs sm:text-sm md:text-base">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden sm:flex flex-col items-center gap-2"
        style={{ opacity: Math.max(1 - scrollY / 200, 0) }}
      >
        <span className="text-slate-400 text-xs md:text-sm">
          Scroll to explore
        </span>
        <span className="material-icons text-emerald-400 text-2xl md:text-3xl">
          keyboard_arrow_down
        </span>
      </div>
    </section>
  );
}
