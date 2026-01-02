"use client";

import { useEffect, useRef } from "react";

interface ParallaxSectionProps {
  children: React.ReactNode;
  speed?: number;
  className?: string;
}

export default function ParallaxSection({
  children,
  speed = 0.5,
  className = "",
}: ParallaxSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const scrolled = window.pageYOffset;
      const yPos = scrolled * speed;
      sectionRef.current.style.transform = `translateY(${yPos}px)`;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed]);

  return (
    <div
      ref={sectionRef}
      className={`relative z-20 will-change-transform ${className}`}
    >
      {children}

      {/* Test Content Sections */}
      <section className="min-h-screen bg-gradient-to-b from-blue-500 to-purple-600 flex items-center justify-center">
        <div className="text-center text-white px-8">
          <h2 className="text-5xl font-bold mb-4">Section 1</h2>
          <p className="text-xl">Scroll down to see more content</p>
        </div>
      </section>

      <section className="min-h-screen bg-gradient-to-b from-purple-600 to-pink-500 flex items-center justify-center">
        <div className="text-center text-white px-8">
          <h2 className="text-5xl font-bold mb-4">Section 2</h2>
          <p className="text-xl">Content moves up when you scroll down</p>
        </div>
      </section>

      <section className="min-h-screen bg-gradient-to-b from-pink-500 to-orange-500 flex items-center justify-center">
        <div className="text-center text-white px-8">
          <h2 className="text-5xl font-bold mb-4">Section 3</h2>
          <p className="text-xl">This is normal scroll behavior</p>
        </div>
      </section>
    </div>
  );
}
