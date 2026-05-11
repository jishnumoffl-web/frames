"use client";

import React, { useState } from "react";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
  });

  const handleSubmit = () => {
    const whatsappNumber = "919895018734"; // 🔥 your number (no +)

    const text = `
Hello Core Frames 👋

Name: ${formData.name}
Phone: ${formData.phone}

Message:
${formData.message}
    `;

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      text,
    )}`;

    window.open(url, "_blank");
  };

  return (
    <section className="w-full bg-white py-20 px-6 md:px-12">
      <div className="max-w-2xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-black">
          Contact & Order
        </h2>
        <p className="text-gray-500 mt-2 text-sm">
          Place your order directly through WhatsApp
        </p>

        {/* Form */}
        <div className="mt-10 space-y-6">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition text-black placeholder-gray-400"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          />

          <input
            type="tel"
            placeholder="Phone Number"
            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition text-black placeholder-gray-400"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />

          <textarea
            rows="4"
            placeholder="Your Message / Product Name"
            className="w-full border-b border-gray-300 py-3 focus:outline-none focus:border-black transition text-black placeholder-gray-400 resize-none"
            value={formData.message}
            onChange={(e) =>
              setFormData({ ...formData, message: e.target.value })
            }
          />

          <button
            onClick={handleSubmit}
            className="w-full bg-black text-white py-3 rounded-full hover:opacity-90 transition font-semibold"
          >
            Send via WhatsApp
          </button>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
