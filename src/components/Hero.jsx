"use client";

import React, { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";

const HeroSection = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const images = [
    "/images/CORE FRAME (5).jpg.webp",
    "/images/CORE FRAME (6).jpg.webp",
    "/images/CORE FRAME (7).jpg.webp",
    "/images/CORE FRAME (9).jpg.webp",
    "/images/CORE FRAME (11).jpg.webp",
    "/images/CORE FRAME (20).jpg.webp",
    "/images/CORE FRAME (18).jpg.webp",
  ];

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled ? "bg-black/40 backdrop-blur-lg shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-2 flex justify-between items-center text-white">
          {/* Logo */}
          <img
            src="/images/logo.webp" // Put logo inside public folder
            alt="Core Frames"
            className="h-12 md:h-10 w-auto"
          />

          {/* Desktop Links */}
          <div className="hidden md:flex gap-8 text-sm font-medium">
            <a href="#" className="hover:text-cyan-400 transition">
              Home
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Collections
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Shop
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              Contact
            </a>
          </div>

          {/* CTA */}
          <button className="hidden md:block bg-cyan-500 hover:bg-cyan-400 text-black px-5 py-2 rounded-full font-semibold transition">
            Order Now
          </button>
        </div>
      </nav>

      {/* ================= HERO ================= */}
      <section className="relative w-full  lg:min-h-[85vh] overflow-hidden bg-gradient-to-br from-[#071c1f] via-[#0b2c30] to-black text-white flex items-center">
        {/* Glow background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(0,255,255,0.15),transparent_60%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 grid md:grid-cols-2 items-center gap-12 pt-18 pb-16">
          {/* LEFT CONTENT */}
          <div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight tracking-wide">
              <span className="text-transparent stroke-text">
                PREMIUM PHOTO
              </span>
            </h1>

            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-extrabold mt-3">
              FRAMES & WALL POSTERS
            </h2>

            <div className="inline-block mt-5 bg-cyan-500 text-black px-6 py-2 rounded-lg font-bold tracking-widest shadow-lg">
              A4 SIZE FRAMES
            </div>

            <div className="mt-5 border border-cyan-400/40 rounded-full px-6 py-2 text-xs sm:text-sm md:text-base text-gray-300 w-fit">
              Cars | Sports Players | Movies | Customized
            </div>

            <p className="mt-5 text-xs sm:text-sm text-gray-400 max-w-lg leading-relaxed">
              Elegant Finish | Durable Quality | Crystal Clear Display |
              Lightweight & Stylish | Perfect for Gifting & Showroom Décor
            </p>

            <button className="mt-6 bg-cyan-500 hover:bg-cyan-400 text-black px-6 py-3 rounded-full flex items-center gap-2 font-semibold transition">
              Shop Now <ArrowRight size={16} />
            </button>
          </div>

          {/* RIGHT MARQUEE */}
          <div className="relative w-full overflow-hidden">
            <div className="flex gap-6 animate-marquee">
              {[...images, ...images].map((src, index) => (
                <img
                  key={index}
                  src={src}
                  alt="Frame"
                  className="h-40 sm:h-48 md:h-56 lg:h-60 rounded-xl shadow-2xl object-cover border border-cyan-400/30 hover:scale-105 transition duration-500"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Animation Styles */}
        <style jsx>{`
          .animate-marquee {
            width: max-content;
            animation: marquee 22s linear infinite;
          }

          @keyframes marquee {
            0% {
              transform: translateX(0%);
            }
            100% {
              transform: translateX(-50%);
            }
          }

          .stroke-text {
            -webkit-text-stroke: 1px rgba(255, 255, 255, 0.4);
          }
        `}</style>
      </section>
    </>
  );
};

export default HeroSection;
