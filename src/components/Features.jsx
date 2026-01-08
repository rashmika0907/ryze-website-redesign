import { motion } from "framer-motion";

export default function Features() {
  const features = [
    ["Clear lead tracking", "Always know who you contacted and what happened next."],
    ["Thoughtful follow-ups", "Automated reminders that still feel personal."],
    ["Shared visibility", "Your whole team sees the same pipeline."]
  ];

  return (
    <section id="features" className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-gray-900 mb-14"
        >
          Built for real sales teams
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {features.map(([title, desc], i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="p-6 rounded-2xl bg-white shadow-sm transition"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {title}
              </h3>
              <p className="mt-3 text-sm text-gray-700">
                {desc}
              </p>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
