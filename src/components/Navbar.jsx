"use client";

import React, { useEffect, useState } from "react";
import { Menu } from "lucide-react";

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-black/40 backdrop-blur-lg border-b border-cyan-400/20 shadow-lg"
          : "bg-transparent "
      }`}
    >
      <div className="max-w-7xl  mx-auto px-6 md:px-12 py-4 flex justify-between items-center text-white">
        {/* Logo */}
        <h1 className="text-xl md:text-2xl font-bold tracking-widest">
          <div>
            <img
              src="/images/logo.webp"
              alt=""
              className="h-12 flex justify-center"
            />
          </div>
        </h1>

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

        {/* Mobile Menu Icon */}
        <div className="md:hidden">
          <Menu size={24} />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
