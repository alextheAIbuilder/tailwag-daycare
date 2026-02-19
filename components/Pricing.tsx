"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const plans = [
  {
    name: "Day Pass",
    icon: "☀️",
    price: { daily: 35, monthly: 299 },
    color: "#BAE6FD",
    features: [
      "Full day play (6AM–6PM)",
      "Group play sessions",
      "Lunch included",
      "Report card",
      "Live webcam access",
    ],
    cta: "Book a Day",
  },
  {
    name: "Weekly Pup",
    icon: "🐾",
    price: { daily: 28, monthly: 199 },
    color: "#dcfce7",
    features: [
      "5 days per week",
      "All Day Pass features",
      "Priority scheduling",
      "10% off grooming",
      "Free nail trim monthly",
    ],
    cta: "Get Weekly",
    popular: true,
  },
  {
    name: "Boarding Night",
    icon: "🌙",
    price: { daily: 65, monthly: 999 },
    color: "#fce7f3",
    features: [
      "Private cozy suite",
      "Dinner + breakfast",
      "Evening walks",
      "Bedtime cuddles",
      "Morning report",
      "Webcam included",
    ],
    cta: "Book Boarding",
  },
  {
    name: "VIP Member",
    icon: "👑",
    price: { daily: 0, monthly: 349 },
    color: "#fef9c3",
    features: [
      "Unlimited daycare days",
      "2 free boarding nights",
      "Monthly grooming included",
      "Priority booking",
      "25% off training",
      "VIP report cards",
      "Emergency boarding",
    ],
    cta: "Go VIP",
  },
];

export default function Pricing() {
  const [billing, setBilling] = useState<"daily" | "monthly">("daily");

  return (
    <section id="pricing" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-sky-100 text-sky-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            💰 Pricing
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Simple, Tail-Wagging{" "}
            <span style={{ color: "#22C55E" }}>Prices</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-xl mx-auto mb-8">
            No hidden fees. No surprises. Just happy dogs and happy wallets.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-full p-1">
            {(["daily", "monthly"] as const).map((b) => (
              <button
                key={b}
                onClick={() => setBilling(b)}
                className={`font-nunito font-700 text-sm rounded-full px-5 py-2 transition-all ${
                  billing === b
                    ? "bg-white shadow-md text-gray-900"
                    : "text-gray-500 hover:text-gray-700"
                }`}
              >
                {b === "daily" ? "Per Day/Night" : "Monthly Plans"}
              </button>
            ))}
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative card-hover rounded-3xl overflow-hidden border-2 ${
                plan.popular ? "border-green-400 shadow-2xl scale-105" : "border-gray-100 shadow-lg"
              } bg-white`}
            >
              {plan.popular && (
                <div className="bg-green-500 text-white text-center py-2 font-fredoka text-lg">
                  ⭐ Most Popular
                </div>
              )}
              <div className="p-6 text-center" style={{ background: plan.color }}>
                <div className="text-5xl mb-2">{plan.icon}</div>
                <h3 className="font-fredoka text-2xl text-gray-900">{plan.name}</h3>
              </div>
              <div className="p-6">
                <div className="text-center mb-6">
                  {billing === "daily" && plan.price.daily > 0 ? (
                    <>
                      <span className="font-fredoka text-5xl" style={{ color: "#22C55E" }}>
                        ${plan.price.daily}
                      </span>
                      <span className="font-nunito text-gray-500 text-sm">
                        {plan.name === "Boarding Night" ? "/night" : "/day"}
                      </span>
                    </>
                  ) : (
                    <>
                      <span className="font-fredoka text-5xl" style={{ color: "#22C55E" }}>
                        ${plan.price.monthly}
                      </span>
                      <span className="font-nunito text-gray-500 text-sm">/month</span>
                    </>
                  )}
                </div>

                <ul className="space-y-2 mb-6">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-nunito text-sm text-gray-600">
                      <span className="text-green-500 font-bold text-base">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>

                <a
                  href="#enroll"
                  className={plan.popular ? "btn-primary w-full text-center block" : "btn-secondary w-full text-center block"}
                >
                  {plan.cta}
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center font-nunito text-gray-500 mt-8"
        >
          🎁 First-time visitors get{" "}
          <strong className="text-green-600">1 free day trial</strong> —
          no commitment needed!
        </motion.p>
      </div>
    </section>
  );
}
