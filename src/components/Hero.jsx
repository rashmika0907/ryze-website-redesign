import { motion } from "framer-motion";

export default function Hero({ onBookDemo }) {
  return (
    <section className="bg-[#FAFAFA] py-28">
      <div className="max-w-6xl mx-auto px-6 max-w-3xl">

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-5xl font-semibold text-gray-900 leading-tight"
        >
          A simple way for sales teams to manage leads and follow-ups
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1, duration: 0.6 }}
          className="mt-6 text-lg text-gray-700"
        >
          Ryze helps B2B sales teams track leads, organize conversations,
          and follow up consistently without complex CRMs or cluttered tools.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="mt-10 flex gap-6 items-center"
        >
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.98 }}
            onClick={onBookDemo}
            className="px-6 py-3 rounded-xl bg-[#F5E9A6] text-gray-900 font-medium hover:bg-[#EEDC82] transition"
          >
            Book a demo
          </motion.button>

          <span className="text-sm text-gray-600">
            Built for small and growing sales teams
          </span>
        </motion.div>

      </div>
    </section>
  );
}
