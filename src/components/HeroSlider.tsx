"use client";

import { useState, useEffect } from "react";

const slides = [
  {
    id: 1,
    title: "Modern Design",
    description: "Create stunning web experiences with cutting-edge design",
    image: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
  },
  {
    id: 2,
    title: "Responsive Layout",
    description: "Perfect on every device, from mobile to desktop",
    image: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
  },
  {
    id: 3,
    title: "Fast Performance",
    description: "Lightning-fast loading and smooth interactions",
    image: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
  },
];

export default function HeroSlider() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoplay, setIsAutoplay] = useState(true);

  useEffect(() => {
    if (!isAutoplay) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoplay]);

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
    setIsAutoplay(false);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
    setIsAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
    setIsAutoplay(false);
  };

  return (
    <div className="relative w-full bg-white  h-screen overflow-hidden">
      {/* Slides */}
      {slides.map((slide, index) => (
        <div
          key={slide.id}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === currentSlide ? "opacity-100" : "opacity-0"
          }`}
          style={{ background: slide.image }}
        >
          {/* Content overlay */}
          <div className="absolute inset-0 bg-white  bg-opacity-30 flex flex-col items-center justify-center">
            <div className="text-center text-white px-4 sm:px-8">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
                {slide.title}
              </h1>
              <p className="text-xl sm:text-2xl md:text-3xl font-light mb-8 animate-fade-in">
                {slide.description}
              </p>
              <button className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 animate-fade-in">
                Get Started
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-8 top-1/2 -translate-y-1/2 z-40 bg-white bg-opacity-20 hover:bg-opacity-40 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Previous slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      <button
        onClick={nextSlide}
        className="absolute right-8 top-1/2 -translate-y-1/2 z-40 bg-white bg-opacity-20 hover:bg-opacity-40 text-white p-3 rounded-full transition-all duration-300"
        aria-label="Next slide"
      >
        <svg
          className="w-6 h-6"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M9 5l7 7-7 7"
          />
        </svg>
      </button>

      {/* Dot Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-40 flex gap-3">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`transition-all duration-300 rounded-full ${
              index === currentSlide
                ? "bg-white w-8 h-3"
                : "bg-white bg-opacity-50 w-3 h-3 hover:bg-opacity-75"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Autoplay indicator */}
      <div className="absolute top-8 right-8 z-40">
        <button
          onClick={() => setIsAutoplay(!isAutoplay)}
          className="text-white text-sm bg-white bg-opacity-20 hover:bg-opacity-40 px-4 py-2 rounded-full transition-all duration-300"
        >
          {isAutoplay ? "⏸ Pause" : "▶ Play"}
        </button>
      </div>
    </div>
  );
}
