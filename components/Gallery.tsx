"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const photos = [
  { emoji: "🏠", label: "Main Play Hall", desc: "5,000 sq ft of pure fun!", color: "#BAE6FD" },
  { emoji: "🌳", label: "Outdoor Yard", desc: "Fenced & safe, agility course", color: "#dcfce7" },
  { emoji: "🛁", label: "Grooming Studio", desc: "Professional spa equipment", color: "#fce7f3" },
  { emoji: "🛏️", label: "Boarding Suites", desc: "Cozy private rooms", color: "#fef9c3" },
  { emoji: "🎾", label: "Agility Course", desc: "Tunnels, jumps & weave poles", color: "#e0e7ff" },
  { emoji: "🍽️", label: "Dining Area", desc: "Separate feeding stations", color: "#fef3c7" },
  { emoji: "🏊", label: "Splash Zone", desc: "Summer water play area", color: "#cffafe" },
  { emoji: "📚", label: "Training Room", desc: "Quiet learning environment", color: "#dcfce7" },
  { emoji: "🏥", label: "Health Station", desc: "First aid & vet check area", color: "#ffe4e6" },
];

export default function Gallery() {
  const [selected, setSelected] = useState<number | null>(null);

  return (
    <section id="gallery" className="py-24" style={{ background: "#fafafa" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-green-100 text-green-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            🏠 Facility Tour
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Tour Our{" "}
            <span style={{ color: "#0ea5e9" }}>Amazing</span> Facility
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-xl mx-auto">
            Purpose-built for pups — every inch designed with safety and joy in mind.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {photos.map((photo, i) => (
            <motion.div
              key={photo.label}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className={`relative rounded-3xl overflow-hidden cursor-pointer card-hover ${
                i === 0 ? "md:col-span-2 md:row-span-2" : ""
              }`}
              style={{ background: photo.color, minHeight: i === 0 ? "280px" : "180px" }}
              onClick={() => setSelected(i)}
            >
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6">
                <motion.div
                  className="text-7xl mb-3"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3 + i * 0.3, repeat: Infinity }}
                >
                  {photo.emoji}
                </motion.div>
                <h3 className="font-fredoka text-xl text-gray-900 text-center">{photo.label}</h3>
                <p className="font-nunito text-sm text-gray-600 text-center mt-1">{photo.desc}</p>
              </div>
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-green-600/0 hover:bg-green-600/10 transition-colors flex items-center justify-center opacity-0 hover:opacity-100">
                <span className="font-fredoka text-white text-xl bg-green-600/80 rounded-full px-4 py-2">
                  View →
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        {selected !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full text-center shadow-2xl"
              onClick={(e) => e.stopPropagation()}
              style={{ background: photos[selected].color }}
            >
              <div className="text-9xl mb-4">{photos[selected].emoji}</div>
              <h3 className="font-fredoka text-3xl text-gray-900">{photos[selected].label}</h3>
              <p className="font-nunito text-gray-600 mt-2">{photos[selected].desc}</p>
              <button
                onClick={() => setSelected(null)}
                className="mt-6 btn-primary"
              >
                Close
              </button>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
