"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function FeaturesPage() {
  const features = [
    {
      title: "Google Ads optimization",
      description:
        "Track and improve Google Ads performance with clear insights and automation.",
      icon: "google.png",
    },
    {
      title: "Meta Ads management",
      description:
        "Manage Facebook and Instagram ads without switching tools.",
      icon: "meta.png",
    },
    {
      title: "AI-powered insights",
      description:
        "Get recommendations powered by modern AI tools to improve results.",
      icon: "chat.png",
    },
    {
      title: "LinkedIn campaign visibility",
      description:
        "Monitor and optimize LinkedIn ads from the same workspace.",
      icon: "linkedin.png",
    },
  ];

  return (
    <>
      <Header />

      <main className="bg-[#FAFAFA] min-h-screen py-24">
        <div className="max-w-6xl mx-auto px-6">

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-4xl font-semibold text-gray-900"
          >
            Features
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
            className="mt-4 text-gray-700 max-w-2xl"
          >
            Ryze brings all your advertising workflows into one calm,
            focused interface.
          </motion.p>

          <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="bg-white rounded-2xl p-8 shadow-sm"
              >
                <Image
                  src={`/images/${feature.icon}`}
                  alt=""
                  width={40}
                  height={40}
                  className="mb-4"
                />

                <h3 className="text-xl font-semibold text-gray-900">
                  {feature.title}
                </h3>

                <p className="mt-3 text-gray-700">
                  {feature.description}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </main>

      <Footer />
    </>
  );
}
