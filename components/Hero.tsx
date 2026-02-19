"use client";
import { motion } from "framer-motion";

const floatingDogs = ["🐶", "🦴", "🐾", "🎾", "🌟", "🐕", "❤️", "🏠"];

export default function Hero() {
  return (
    <section className="relative min-h-screen gradient-hero paw-bg flex items-center overflow-hidden">
      {/* Floating emoji decorations */}
      {floatingDogs.map((emoji, i) => (
        <motion.div
          key={i}
          className="absolute text-3xl pointer-events-none select-none opacity-60"
          style={{
            left: `${(i * 13 + 5) % 95}%`,
            top: `${(i * 17 + 10) % 80}%`,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [-5, 5, -5],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 4 + i * 0.5,
            repeat: Infinity,
            delay: i * 0.4,
          }}
        >
          {emoji}
        </motion.div>
      ))}

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 grid lg:grid-cols-2 gap-16 items-center">
        {/* Text content */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 mb-6 shadow-sm"
          >
            <span>🐾</span>
            <span className="font-nunito text-sm font-700 text-green-600">
              Trusted by 500+ Happy Families
            </span>
          </motion.div>

          <h1 className="font-fredoka text-6xl lg:text-7xl xl:text-8xl leading-tight mb-6" style={{ color: "#1c1917" }}>
            Where Every{" "}
            <span style={{ color: "#22C55E" }} className="relative">
              Tail
              <motion.span
                className="absolute -right-8 top-0 text-4xl"
                animate={{ rotate: [-15, 15, -15] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                🐾
              </motion.span>
            </span>
            <br />
            <span style={{ color: "#0ea5e9" }}>Wags!</span>
          </h1>

          <p className="font-nunito text-xl text-gray-600 mb-8 max-w-lg leading-relaxed">
            Premium dog daycare, overnight boarding, grooming & training in a safe,
            loving environment. Your pup deserves the very best — every single day.
          </p>

          <div className="flex flex-wrap gap-4">
            <motion.a
              href="#enroll"
              className="btn-primary text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Book a Visit 🐶
            </motion.a>
            <motion.a
              href="#services"
              className="btn-secondary text-lg"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
            >
              Explore Services
            </motion.a>
          </div>

          {/* Trust badges */}
          <div className="mt-10 flex flex-wrap gap-6">
            {[
              { icon: "⭐", label: "4.9/5 Rating" },
              { icon: "🏆", label: "Best in City 2024" },
              { icon: "🛡️", label: "Fully Insured" },
              { icon: "📸", label: "Live Webcam" },
            ].map((badge) => (
              <div key={badge.label} className="flex items-center gap-2 bg-white/70 backdrop-blur-sm rounded-xl px-3 py-2 shadow-sm">
                <span className="text-xl">{badge.icon}</span>
                <span className="font-nunito font-700 text-sm text-gray-700">{badge.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Hero illustration — dogs card */}
        <motion.div
          initial={{ opacity: 0, x: 60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative"
        >
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="relative"
          >
            {/* Big emoji dog playground visual */}
            <div
              className="rounded-3xl p-10 text-center shadow-2xl border-4 border-white/80 backdrop-blur-sm"
              style={{ background: "linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)" }}
            >
              <div className="grid grid-cols-3 gap-6 mb-6">
                {[
                  { emoji: "🐕", name: "Buddy", breed: "Golden Retriever" },
                  { emoji: "🐩", name: "Bella", breed: "Poodle" },
                  { emoji: "🦮", name: "Max", breed: "Labrador" },
                  { emoji: "🐶", name: "Luna", breed: "Beagle" },
                  { emoji: "🐕‍🦺", name: "Charlie", breed: "Husky" },
                  { emoji: "🦴", name: "Playtime!", breed: "All day fun" },
                ].map((dog, i) => (
                  <motion.div
                    key={i}
                    className="bg-sky-50 rounded-2xl p-3 text-center"
                    whileHover={{ scale: 1.1, rotate: 3 }}
                    animate={{ y: [0, -5, 0] }}
                    transition={{ duration: 2 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
                  >
                    <div className="text-4xl mb-1">{dog.emoji}</div>
                    <div className="font-fredoka text-sm" style={{ color: "#22C55E" }}>{dog.name}</div>
                    <div className="font-nunito text-xs text-gray-500">{dog.breed}</div>
                  </motion.div>
                ))}
              </div>

              <div className="bg-green-50 rounded-2xl p-4 border-2 border-green-200">
                <p className="font-fredoka text-lg" style={{ color: "#22C55E" }}>
                  🎾 Play Time in Progress!
                </p>
                <p className="font-nunito text-sm text-gray-500 mt-1">
                  12 happy dogs currently playing
                </p>
                <div className="flex justify-center gap-1 mt-2">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">⭐</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              className="absolute -top-6 -right-6 bg-green-500 text-white rounded-2xl px-4 py-2 shadow-lg"
              animate={{ rotate: [-3, 3, -3] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <p className="font-fredoka text-lg">Open 7 Days!</p>
              <p className="font-nunito text-xs">6AM – 8PM</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>

      {/* Wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z" fill="white" />
        </svg>
      </div>
    </section>
  );
}
