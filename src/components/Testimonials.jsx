import { motion } from "framer-motion";
import Image from "next/image";

export default function Testimonials() {
  const testimonials = [
    {
      quote:
        "Ryze helped our team stay on top of follow-ups without feeling overwhelmed.",
      name: "Ananya Sharma",
      role: "Sales Lead, B2B SaaS",
    },
    {
      quote:
        "It’s the first ads tool that feels calm instead of chaotic.",
      name: "Rohit Mehta",
      role: "Founder, Growth Studio",
    },
    {
      quote:
        "We replaced multiple dashboards with Ryze in less than a week.",
      name: "Priya Nair",
      role: "Performance Marketer",
    },
  ];

  return (
    <section className="bg-white py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-semibold text-gray-900 mb-14"
        >
          Trusted by growing teams
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100"
            >
              <Image
                src={`/images/user${i + 1}.jpg`}
                alt={t.name}
                width={40}
                height={40}
                className="rounded-full mb-4"
              />

              <p className="text-gray-700 leading-relaxed">
                “{t.quote}”
              </p>

              <div className="mt-6">
                <p className="font-medium text-gray-900">
                  {t.name}
                </p>
                <p className="text-sm text-gray-600">
                  {t.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
