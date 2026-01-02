"use client";

export default function VideoHero() {
  return (
    <div className="relative w-full h-screen overflow-hidden bg-black">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute top-0 left-0 w-full h-full object-cover z-0"
      >
        <source src="/videos/gvideo.mp4" type="video/mp4" />
      </video>

      {/* Content Overlay */}
      <div className="relative w-full h-full bg-black/40 flex flex-col items-center justify-center z-10">
        <div className="text-center text-white px-4 sm:px-8">
          <h1 className="text-5xl sm:text-6xl md:text-7xl font-bold mb-6 animate-fade-in">
            Welcome to Gande Tex
          </h1>
          <p className="text-xl sm:text-2xl md:text-3xl font-light mb-8 animate-fade-in">
            Transforming textile management since 2021 through quality,
            sustainability, and partnership
          </p>
          <button className="bg-white text-slate-900 px-8 py-3 rounded-lg font-semibold hover:bg-opacity-90 transition-all duration-300 animate-fade-in">
            Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
