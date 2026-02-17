"use client";

import React, { useState } from "react";

const products = [
  {
    name: "Porsche 911 | 3 Piece Set",
    image: "/images/CORE FRAME (5).jpg.webp",
    price: "349",
    oldPrice: "399",
    sale: true,
  },
  {
    name: "Land Rover Defender | Car Set",
    image: "/images/CORE FRAME (6).jpg.webp",
    price: "199",
    oldPrice: "399",
    sale: true,
  },
  {
    name: "Discipline #01 | Motivation",
    image: "/images/CORE FRAME (7).jpg.webp",
    price: "199",
  },
  {
    name: "Wolf of Wall Street",
    image: "/images/CORE FRAME (10).jpg.webp",
    price: "199",
  },
  {
    name: "Custom Upload Frame",
    image: "/images/CORE FRAME (9).jpg.webp",
    price: "199",
  },
];

const TrendingSection = () => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    quantity: 1,
  });

  const handleOrder = () => {
    const message = `
Hello Core Frames 👋

I want to order:

Product: ${selectedProduct.name}
Price: Rs. ${selectedProduct.price}
Quantity: ${formData.quantity}

Customer Details:
Name: ${formData.name}
Phone: ${formData.phone}
    `;

    const whatsappNumber = "919744428734"; // 🔥 your number without +
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <>
      <section className="w-full bg-[#f4f4f4] py-16">
        {/* Heading */}
        <div className="text-center mb-10 px-4">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-wide">
            <span className="text-[#0E3A3F]">#TRENDING</span>
            <span className="text-gray-400">NOW!</span>
          </h2>

          <p className="text-gray-500 text-sm mt-2 tracking-widest">
            NEW ARRIVALS
          </p>
        </div>

        {/* Product Scroll */}
        <div className="overflow-x-auto scrollbar-hide">
          <div className="flex gap-6 px-6 md:px-12 snap-x snap-mandatory">
            {products.map((item, index) => (
              <div
                key={index}
                onClick={() => setSelectedProduct(item)}
                className="min-w-[260px] md:min-w-[320px] bg-white rounded-xl shadow-md snap-start group cursor-pointer transition"
              >
                <div className="relative overflow-hidden rounded-t-xl">
                  {item.sale && (
                    <span className="absolute top-3 left-3 bg-black text-white text-xs px-3 py-1 rounded-full z-10">
                      Sale
                    </span>
                  )}

                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-64 object-contain group-hover:scale-105 transition duration-500"
                  />
                </div>

                <div className="p-4">
                  <h3 className="text-sm font-medium text-gray-800 line-clamp-2">
                    {item.name}
                  </h3>

                  <div className="mt-2 flex items-center gap-2">
                    {item.oldPrice && (
                      <span className="text-gray-400 line-through text-sm">
                        Rs. {item.oldPrice}
                      </span>
                    )}
                    <span className="text-black font-semibold">
                      From Rs. {item.price}.00
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom View All */}
        <div className="text-center mt-12">
          {/* <button className="bg-[#0E3A3F] text-white px-8 py-3 rounded-full hover:opacity-90 transition">
            View All
          </button> */}
        </div>
      </section>

      {/* ================= MODAL ================= */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white text-black rounded-xl p-6 w-full max-w-md relative animate-fadeIn">
            {/* Close Button */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h3 className="text-lg font-bold mb-4 text-[#0E3A3F]">
              Order: {selectedProduct.name}
            </h3>

            <div className="space-y-4">
              <input
                type="text"
                placeholder="Your Name"
                className="w-full border rounded-lg px-4 py-2 placeholder:text-black focus:outline-none focus:ring-2 focus:ring-[#0E3A3F]"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
              />

              <input
                type="tel"
                placeholder="Phone Number"
                className="w-full border rounded-lg placeholder:text-black px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0E3A3F]"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
              />

              <input
                type="number"
                min="1"
                placeholder="Quantity"
                className="w-full border rounded-lg placeholder:text-black px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0E3A3F]"
                value={formData.quantity}
                onChange={(e) =>
                  setFormData({ ...formData, quantity: e.target.value })
                }
              />

              <button
                onClick={handleOrder}
                className="w-full bg-[#0E3A3F] text-white py-3 rounded-lg font-semibold hover:opacity-90 transition"
              >
                Send Order to WhatsApp
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default TrendingSection;
