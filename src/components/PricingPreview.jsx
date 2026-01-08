import { motion } from "framer-motion";

export default function PricingPreview() {
  const plans = [
    { name: "Starter", price: "$29", highlight: false },
    { name: "Pro", price: "$79", highlight: true },
    { name: "Enterprise", price: "Custom", highlight: false },
  ];

  return (
    <section className="bg-[#FAFAFA] py-24">
      <div className="max-w-6xl mx-auto px-6">

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl font-semibold text-gray-900 mb-14"
        >
          Pricing
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white rounded-2xl p-8 shadow-sm transition"
            >
              <h3 className="text-lg font-semibold text-gray-900">
                {plan.name}
              </h3>

              <p className="mt-4 text-3xl font-semibold text-gray-900">
                {plan.price}
              </p>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => (window.location.href = "/pricing")}
                className={`mt-6 w-full py-3 rounded-xl font-medium text-gray-900 ${
                  plan.highlight
                    ? "bg-[#F5E9A6] hover:bg-[#EEDC82]"
                    : "bg-gray-100 hover:bg-gray-200"
                } transition`}
              >
                View details
              </motion.button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
