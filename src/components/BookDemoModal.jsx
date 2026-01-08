"use client";

import { useState } from "react";
import { motion } from "framer-motion";

export default function BookDemoModal({ onClose }) {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30">
      <motion.div
        initial={{ opacity: 0, scale: 0.96, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="bg-white rounded-2xl w-full max-w-md p-8 shadow-xl text-gray-900"
      >

        {/* SUCCESS STATE */}
        {submitted ? (
          <div className="text-center">
            <h3 className="text-2xl font-semibold text-gray-900">
              Demo booked 🎉
            </h3>

            <p className="mt-4 text-gray-800">
              Thanks for your interest. Our team will reach out shortly.
            </p>

            <button
              onClick={onClose}
              className="mt-8 px-6 py-3 rounded-xl bg-[#F5E9A6] text-gray-900 font-medium hover:bg-[#EEDC82] transition"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            {/* TITLE */}
            <h3 className="text-2xl font-semibold text-gray-900">
              Book a demo
            </h3>

            {/* FORM */}
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">

              <input
                type="text"
                placeholder="Full name"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#F5E9A6]"
              />

              <input
                type="email"
                placeholder="Work email"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#F5E9A6]"
              />

              <input
                type="text"
                placeholder="Company name"
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3 text-gray-900 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-[#F5E9A6]"
              />

              <button
                type="submit"
                className="w-full mt-4 px-4 py-3 rounded-xl bg-[#F5E9A6] text-gray-900 font-medium hover:bg-[#EEDC82] transition"
              >
                Request demo
              </button>
            </form>

            {/* CANCEL */}
            <button
              onClick={onClose}
              className="mt-6 text-sm text-gray-800 hover:text-gray-900 transition"
            >
              Cancel
            </button>
          </>
        )}

      </motion.div>
    </div>
  );
}
