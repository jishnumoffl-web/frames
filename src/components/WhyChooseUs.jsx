"use client";

import React from "react";
import {
  ShieldCheck,
  Sparkles,
  Truck,
  Gift,
  Image,
  IndianRupee,
} from "lucide-react";

const features = [
  {
    icon: <Sparkles size={28} />,
    title: "Premium Finish",
    desc: "High-quality matte finish with crystal clear print clarity.",
  },
  {
    icon: <ShieldCheck size={28} />,
    title: "Durable Quality",
    desc: "Strong A4 frames built for long-lasting wall display.",
  },
  {
    icon: <Image size={28} />,
    title: "Custom Designs",
    desc: "Cars, Sports, Movies or your own personalized artwork.",
  },
  {
    icon: <IndianRupee size={28} />,
    title: "Affordable Price",
    desc: "Luxury look starting at just ₹199 only.",
  },
  {
    icon: <Truck size={28} />,
    title: "Fast Delivery",
    desc: "Quick dispatch and safe packaging across India.",
  },
  {
    icon: <Gift size={28} />,
    title: "Perfect for Gifting",
    desc: "Ideal for birthdays, car lovers & home décor.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative w-full py-20 bg-gradient-to-br from-[#071c1f] via-[#0b2c30] to-black text-white overflow-hidden">
      {/* Glow Background */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_10%,rgba(0,240,255,0.15),transparent_60%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide">
            <span className="text-cyan-400 drop-shadow-[0_0_12px_rgba(0,240,255,0.7)]">
              WHY CHOOSE
            </span>{" "}
            CORE FRAMES?
          </h2>

          <p className="mt-4 text-gray-400 max-w-2xl mx-auto text-sm md:text-base">
            We combine premium quality, modern design, and affordability —
            crafted specially for passionate collectors.
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item, index) => (
            <div
              key={index}
              className="bg-white/5 backdrop-blur-md border border-cyan-400/20 rounded-2xl p-6 hover:translate-y-[-6px] hover:border-cyan-400 transition duration-300 shadow-lg group"
            >
              <div className="text-cyan-400 mb-4 group-hover:scale-110 transition">
                {item.icon}
              </div>

              <h3 className="text-lg font-semibold mb-2">{item.title}</h3>

              <p className="text-gray-400 text-sm leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
