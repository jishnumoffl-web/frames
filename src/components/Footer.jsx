"use client";

import React from "react";
import { Instagram, Phone, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="w-full bg-[#f5f5f5] text-white border-t border-cyan-400/10">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12">
        {/* Top Row */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Logo */}
          <img
            src="/images/logo.webp"
            alt="Core Frames"
            className="h-18 w-auto"
          />

          {/* Links */}
          <div className="flex gap-6 text-sm text-gray-800">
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

          {/* Social */}
          <div className="flex gap-4 text-gray-800">
            <a href="#" className="hover:text-cyan-400 transition">
              <Instagram size={18} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <Phone size={18} />
            </a>
            <a href="#" className="hover:text-cyan-400 transition">
              <Mail size={18} />
            </a>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-8 text-center text-xs text-gray-500">
          © {new Date().getFullYear()} Core Frames. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
