"use client";

import React from "react";

const collections = [
  {
    name: "Supercars",
    image: "/images/CORE FRAME (7).jpg.webp",
  },
  {
    name: "Cricket Stars",
    image: "/images/CORE FRAME (14).jpg.webp",
  },
  {
    name: "Football Stars",
    image: "/images/CORE FRAME (10).jpg.webp",
  },
  {
    name: "WWE Stars",
    image: "/images/CORE FRAME (19).jpg.webp",
  },
  {
    name: "Boxing Stars",
    image: "/images/CORE FRAME (20).jpg.webp",
  },
  {
    name: "Movie Posters",
    image: "/images/CORE FRAME (22).jpg.webp",
  },
  { name: "Custom Designs", image: "/images/CORE FRAME (5).jpg.webp" },
  { name: "Custom Designs", image: "/images/CORE FRAME (13).jpg.webp" },
  { name: "Custom Designs", image: "/images/CORE FRAME (23).jpg.webp" },
];

const CollectionsSection = () => {
  return (
    <section className="w-full bg-[#f5f5f5] py-16 text-white">
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-5xl text-[#0E3A3F] font-extrabold tracking-wide">
          OUR COLLECTIONS
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          Premium A4 Frames Collection
        </p>
      </div>

      {/* Horizontal Scroll */}
      <div className="overflow-x-auto scrollbar-hide">
        <div className="grid grid-cols-3 lg:grid-cols-4 gap-8 px-6 md:px-12 ">
          {collections.map((item, index) => (
            <div
              key={index}
              className="flex flex-col items-center min-w-[120px] md:min-w-[160px] snap-center cursor-pointer group"
            >
              {/* Circular Image */}
              <div className="w-24 h-24 md:w-36 md:h-36  overflow-hidden border-2 border-[#ffffff] group-hover:border-cyan-400 transition duration-300 shadow-lg">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-contain group-hover:scale-110 transition duration-500"
                />
              </div>

              {/* Label */}
              <p className="mt-3 text-sm md:text-base text-[black] group-hover:text-cyan-400 transition">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CollectionsSection;
