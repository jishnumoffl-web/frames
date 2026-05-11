"use client";

import React, { useState } from "react";

const allProducts = [
  {
    id: 1,
    name: "Porsche 911 Poster",
    image: "/images/new/ranger over (1).webp",
    price: "199",
    oldPrice: "249",
    sale: true,
  },
  {
    id: 2,
    name: "Lamborghini Aventador",
    image: "/images/new/ranger over (2).webp",
    price: "199",
  },
  {
    id: 3,
    name: "Ferrari SF90",
    image: "/images/new/ranger over (3).webp",
    price: "199",
    oldPrice: "249",
    sale: true,
  },
  {
    id: 4,
    name: "BMW M4 Competition",
    image: "/images/new/ranger over (4).webp",
    price: "199",
  },
  {
    id: 5,
    name: "Nissan GTR",
    image: "/images/new/ranger over (9).webp",
    price: "199",
  },
  {
    id: 7,
    name: "F1 Red Bull",
    image: "/images/new/ranger over (11).webp",
    price: "199",
  },
  {
    id: 8,
    name: "Defender 130",
    image: "/images/new/ranger over (12).webp",
    price: "199",
  },
  {
    id: 9,
    name: "Motivation Wall Art",
    image: "/images/new/ranger over (13).webp",
    price: "199",
  },

  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (15).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (19).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (20).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (21).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (22).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (23).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (24).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (25).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (26).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (27).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (28).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (29).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (30).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (31).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (32).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (33).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (34).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (35).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (36).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (37).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (38).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (39).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (40).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (41).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (45).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (45).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (50).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (51).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (52).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (53).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (54).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (55).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (56).webp",
    price: "199",
  },
  {
    id: 10,
    name: "Custom Upload Frame",
    image: "/images/new/ranger over (58).webp",
    price: "199",
  },
];

const ProductShowcase = () => {
  const [visibleCount, setVisibleCount] = useState(100);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    quantity: 1,
  });

  const showMore = () => {
    setVisibleCount((prev) => prev + 10);
  };

  const handleOrder = () => {
    const message = `
Hello Core Frames 👋

I want to order:

Product: ${selectedProduct.name}
Price: ₹${selectedProduct.price}
Quantity: ${formData.quantity}

Customer Details:
Name: ${formData.name}
Phone: ${formData.phone}
`;

    const whatsappNumber = "919895018734"; // change if needed
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      message,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <>
      <section className="w-full bg-[#f5f5f5] py-16 px-4 md:px-10">
        {/* Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl text-[#0E3A3F] font-extrabold tracking-wide">
            FEATURED PRODUCTS
          </h2>
          <p className="text-gray-500 mt-2 text-sm">
            Premium A4 Frames Collection
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
          {allProducts.slice(0, visibleCount).map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedProduct(item)}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition group cursor-pointer relative"
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-xl">
                {item.sale && (
                  <span className="absolute top-2 left-2 bg-black text-white text-xs px-2 py-1 rounded-full z-10">
                    Sale
                  </span>
                )}

                {/* Desktop Hover Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center z-20">
                  <span className="text-white text-sm font-semibold tracking-wide">
                    Click to Order
                  </span>
                </div>

                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-52 object-contain group-hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="p-3">
                {/* <h3 className="text-xs md:text-sm font-medium text-gray-800 line-clamp-2">
                  {item.name}
                </h3> */}

                <div className="mt-1 flex items-center gap-2">
                  {item.oldPrice && (
                    <span className="text-gray-400 line-through text-xs">
                      ₹{item.oldPrice}
                    </span>
                  )}
                  <span className="text-black font-semibold text-sm">
                    ₹{item.price}
                  </span>
                </div>

                {/* Mobile Indicator */}
                <p className="text-[11px] text-[#0E3A3F] font-semibold mt-2 md:hidden">
                  Tap to Order
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {visibleCount < allProducts.length && (
          <div className="text-center mt-12">
            <button
              onClick={showMore}
              className="bg-[#0E3A3F] text-white px-8 py-3 rounded-full hover:opacity-90 transition"
            >
              View More
            </button>
          </div>
        )}
      </section>

      {/* ================= ORDER MODAL ================= */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 px-4">
          <div className="bg-white text-black rounded-xl p-6 w-full max-w-md relative">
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
                className="w-full border placeholder:text-black text-black rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0E3A3F]"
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
                className="w-full border rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#0E3A3F]"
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

export default ProductShowcase;
