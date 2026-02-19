"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const rooms = [
  { id: "play", label: "🎾 Play Zone", active: 12, cam: "Camera A" },
  { id: "nap", label: "😴 Nap Room", active: 5, cam: "Camera B" },
  { id: "outdoor", label: "🌳 Outdoor Yard", active: 8, cam: "Camera C" },
  { id: "spa", label: "✂️ Grooming Spa", active: 2, cam: "Camera D" },
];

export default function Webcam() {
  const [activeRoom, setActiveRoom] = useState("play");
  const room = rooms.find((r) => r.id === activeRoom)!;

  return (
    <section id="webcam" className="py-24" style={{ background: "linear-gradient(135deg, #f0fdf4, #e0f2fe)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-green-100 text-green-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            📸 Live Webcam
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Watch Your Dog{" "}
            <span style={{ color: "#22C55E" }}>Anytime</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-xl mx-auto">
            Check in on your furry family member throughout the day — live, 24/7.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Camera feed mockup */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-gray-900 aspect-video relative">
              {/* Simulated camera feed */}
              <div
                className="absolute inset-0 flex flex-col items-center justify-center"
                style={{
                  background:
                    "linear-gradient(135deg, #1a2a1a 0%, #0a1a0a 100%)",
                }}
              >
                <motion.div
                  className="text-8xl mb-4"
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  🐕
                </motion.div>
                <div className="flex gap-4 mb-4">
                  {["🐶", "🐩", "🦮"].map((d, i) => (
                    <motion.span
                      key={i}
                      className="text-4xl"
                      animate={{ y: [0, -8, 0], x: [0, i % 2 === 0 ? 5 : -5, 0] }}
                      transition={{ duration: 1.5 + i * 0.3, repeat: Infinity, delay: i * 0.2 }}
                    >
                      {d}
                    </motion.span>
                  ))}
                </div>
                <p className="font-nunito text-green-400 text-lg font-700">
                  {room.label} — {room.active} dogs playing!
                </p>
              </div>

              {/* Overlay UI */}
              <div className="absolute top-4 left-4 flex items-center gap-2">
                <motion.div
                  className="w-3 h-3 rounded-full bg-red-500"
                  animate={{ opacity: [1, 0.3, 1] }}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <span className="font-nunito text-white text-sm font-700 bg-black/40 rounded-full px-3 py-0.5">
                  LIVE
                </span>
              </div>
              <div className="absolute top-4 right-4 bg-black/40 text-white font-nunito text-sm rounded-xl px-3 py-1">
                {room.cam} • HD
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                <div className="bg-black/40 text-white font-nunito text-sm rounded-xl px-3 py-1">
                  🕐 {new Date().toLocaleTimeString()}
                </div>
                <div className="bg-green-600/80 text-white font-nunito text-sm rounded-xl px-3 py-1">
                  {room.active} dogs active
                </div>
              </div>
            </div>

            {/* Room tabs */}
            <div className="flex flex-wrap gap-2 mt-4">
              {rooms.map((r) => (
                <button
                  key={r.id}
                  onClick={() => setActiveRoom(r.id)}
                  className={`font-nunito font-700 text-sm rounded-full px-4 py-2 transition-all ${
                    activeRoom === r.id
                      ? "bg-green-500 text-white shadow-lg scale-105"
                      : "bg-white text-gray-600 hover:bg-green-50 border border-gray-200"
                  }`}
                >
                  {r.label}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Side info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <div className="bg-white rounded-3xl p-6 shadow-lg">
              <h3 className="font-fredoka text-2xl text-gray-900 mb-4">
                📱 Watch on Any Device
              </h3>
              <ul className="space-y-3">
                {[
                  { icon: "📱", text: "Mobile app (iOS & Android)" },
                  { icon: "💻", text: "Web browser access" },
                  { icon: "🔔", text: "Activity notifications" },
                  { icon: "📹", text: "Full HD quality" },
                  { icon: "🔒", text: "Secure, private access" },
                ].map((item) => (
                  <li key={item.text} className="flex items-center gap-3 font-nunito text-sm text-gray-600">
                    <span className="text-xl">{item.icon}</span>
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            {rooms.map((r) => (
              <div
                key={r.id}
                className="bg-white rounded-2xl p-4 shadow-md flex items-center justify-between cursor-pointer hover:shadow-lg transition-shadow"
                onClick={() => setActiveRoom(r.id)}
              >
                <div>
                  <p className="font-fredoka text-lg text-gray-900">{r.label}</p>
                  <p className="font-nunito text-sm text-gray-500">{r.cam}</p>
                </div>
                <div className="text-right">
                  <p className="font-fredoka text-xl" style={{ color: "#22C55E" }}>
                    {r.active}
                  </p>
                  <p className="font-nunito text-xs text-gray-500">dogs</p>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
