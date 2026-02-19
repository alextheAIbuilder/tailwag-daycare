"use client";
import { motion } from "framer-motion";

const protocols = [
  {
    icon: "💉",
    title: "Vaccination Requirements",
    desc: "All dogs must be up to date on Rabies, DHPP, Bordetella and Canine Influenza vaccines. Records verified before first visit.",
  },
  {
    icon: "🏥",
    title: "On-Site First Aid",
    desc: "Fully stocked first aid stations throughout the facility. All staff are Pet First Aid & CPR certified.",
  },
  {
    icon: "🔒",
    title: "Secure Double-Gate Entry",
    desc: "Airlock-style entry and exit prevents escapes. All outdoor areas are 8-foot double-fenced.",
  },
  {
    icon: "👀",
    title: "1:6 Staff Ratio",
    desc: "Maximum 6 dogs per staff member at all times. We never compromise on supervision.",
  },
  {
    icon: "🧼",
    title: "Hospital-Grade Sanitation",
    desc: "Deep cleaning twice daily with pet-safe disinfectants. Individual feeding bowls sterilized after each use.",
  },
  {
    icon: "📋",
    title: "Health Screening",
    desc: "Daily wellness check for every dog at check-in. Any signs of illness are immediately isolated and owners notified.",
  },
  {
    icon: "🔥",
    title: "Emergency Protocols",
    desc: "Full evacuation and emergency plans in place. Staff conduct monthly drills and vet is on speed dial 24/7.",
  },
  {
    icon: "🤝",
    title: "Temperament Testing",
    desc: "Every new dog completes a Meet & Greet temperament assessment before joining group play.",
  },
];

export default function Safety() {
  return (
    <section id="safety" className="py-24" style={{ background: "linear-gradient(180deg, #f0fdf4, #f0f9ff)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-green-100 text-green-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            🛡️ Health & Safety
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Your Dog&apos;s Safety is Our{" "}
            <span style={{ color: "#22C55E" }}>#1 Priority</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-2xl mx-auto">
            Rigorous protocols, certified staff, and state-of-the-art facilities
            mean you can relax while your pup plays.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {protocols.map((protocol, i) => (
            <motion.div
              key={protocol.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="bg-white rounded-3xl p-6 shadow-md hover:shadow-xl transition-shadow border border-gray-50"
            >
              <motion.div
                className="text-4xl mb-4"
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 2.5 + i * 0.2, repeat: Infinity }}
              >
                {protocol.icon}
              </motion.div>
              <h3 className="font-fredoka text-xl text-gray-900 mb-2">{protocol.title}</h3>
              <p className="font-nunito text-sm text-gray-600 leading-relaxed">{protocol.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Certification banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-12 bg-white rounded-3xl p-8 shadow-xl border border-green-100 flex flex-wrap items-center justify-around gap-6"
        >
          {[
            { icon: "🏆", text: "IBPSA Certified Facility" },
            { icon: "⭐", text: "5-Star Safety Rating" },
            { icon: "🛡️", text: "Fully Insured & Bonded" },
            { icon: "🏥", text: "Vet Partnership Program" },
            { icon: "🌿", text: "Eco-Friendly Cleaning" },
          ].map((cert) => (
            <div key={cert.text} className="flex items-center gap-3">
              <span className="text-3xl">{cert.icon}</span>
              <span className="font-fredoka text-lg text-gray-700">{cert.text}</span>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
