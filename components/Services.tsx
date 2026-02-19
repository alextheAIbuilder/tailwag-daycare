"use client";
import { motion } from "framer-motion";

const services = [
  {
    icon: "🐾",
    title: "Doggy Daycare",
    tagline: "Fun from sunrise to sunset",
    color: "#BAE6FD",
    features: ["Supervised group play", "Indoor & outdoor areas", "Nap time included", "Treats & hydration"],
    price: "From $35/day",
  },
  {
    icon: "🌙",
    title: "Overnight Boarding",
    tagline: "Cozy sleepovers done right",
    color: "#dcfce7",
    features: ["Private suites", "Bedtime cuddles", "Evening walk included", "Morning report card"],
    price: "From $65/night",
    popular: true,
  },
  {
    icon: "✂️",
    title: "Grooming Spa",
    tagline: "Pamper your pup royally",
    color: "#fef9c3",
    features: ["Bath & blow dry", "Haircut & styling", "Nail trim & filing", "Ear cleaning & spritz"],
    price: "From $45/session",
  },
  {
    icon: "🎓",
    title: "Training Classes",
    tagline: "Good dogs start here",
    color: "#fce7f3",
    features: ["Puppy basics", "Obedience training", "Trick classes", "1-on-1 sessions available"],
    price: "From $25/class",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block bg-sky-100 text-sky-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            🐶 Our Services
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Everything Your Pup{" "}
            <span style={{ color: "#22C55E" }}>Loves</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-2xl mx-auto">
            From morning play dates to overnight stays — we cover every wag, woof, and wiggle.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, i) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.12 }}
              className="relative card-hover rounded-3xl overflow-hidden border-2 border-gray-100 bg-white shadow-lg"
            >
              {service.popular && (
                <div className="absolute top-4 right-4 bg-green-500 text-white text-xs font-nunito font-700 rounded-full px-3 py-1">
                  ⭐ Most Popular
                </div>
              )}
              <div
                className="p-6 text-center"
                style={{ background: service.color }}
              >
                <motion.div
                  className="text-6xl mb-2"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 2.5 + i * 0.3, repeat: Infinity }}
                >
                  {service.icon}
                </motion.div>
                <h3 className="font-fredoka text-2xl text-gray-900">{service.title}</h3>
                <p className="font-nunito text-sm text-gray-600 mt-1">{service.tagline}</p>
              </div>
              <div className="p-6">
                <ul className="space-y-2 mb-6">
                  {service.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 font-nunito text-sm text-gray-600">
                      <span className="text-green-500 font-bold">✓</span>
                      {f}
                    </li>
                  ))}
                </ul>
                <div className="border-t border-gray-100 pt-4 flex items-center justify-between">
                  <span className="font-fredoka text-lg" style={{ color: "#22C55E" }}>
                    {service.price}
                  </span>
                  <a
                    href="#enroll"
                    className="bg-sky-100 text-sky-700 font-nunito font-700 text-sm rounded-full px-3 py-1.5 hover:bg-sky-200 transition-colors"
                  >
                    Book →
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
