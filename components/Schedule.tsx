"use client";
import { motion } from "framer-motion";

const schedule = [
  { time: "6:00 AM", activity: "Early drop-off & morning greetings", icon: "☀️", color: "#fef9c3" },
  { time: "7:00 AM", activity: "Morning potty walk & stretches", icon: "🦮", color: "#dcfce7" },
  { time: "8:00 AM", activity: "Breakfast time (for daycare packages)", icon: "🍖", color: "#fce7f3" },
  { time: "9:00 AM", activity: "Supervised group play — high energy!", icon: "🎾", color: "#BAE6FD" },
  { time: "11:00 AM", activity: "Grooming appointments", icon: "✂️", color: "#fef9c3" },
  { time: "12:00 PM", activity: "Lunch & rest period", icon: "😴", color: "#dcfce7" },
  { time: "2:00 PM", activity: "Training sessions & activities", icon: "🎓", color: "#fce7f3" },
  { time: "3:30 PM", activity: "Afternoon play & socialization", icon: "🐾", color: "#BAE6FD" },
  { time: "5:00 PM", activity: "Wind-down walks & cuddles", icon: "🌅", color: "#fef9c3" },
  { time: "6:00 PM", activity: "Pick-up time & report cards!", icon: "📋", color: "#dcfce7" },
  { time: "7:00 PM", activity: "Boarding dinner & evening routine", icon: "🌙", color: "#fce7f3" },
  { time: "8:00 PM", activity: "Lights out — sweet dreams!", icon: "⭐", color: "#e0e7ff" },
];

export default function Schedule() {
  return (
    <section id="schedule" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-sky-100 text-sky-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            🕐 Daily Routine
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            A Day in the Life at{" "}
            <span style={{ color: "#22C55E" }}>TailWag</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-xl mx-auto">
            Every day is a perfectly balanced adventure — play, rest, learn, and love.
          </p>
        </motion.div>

        <div className="relative max-w-3xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-sky-200 via-green-200 to-sky-200 hidden md:block" />

          {schedule.map((item, i) => (
            <motion.div
              key={item.time}
              initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex items-start gap-6 mb-6 group"
            >
              {/* Time bubble */}
              <div className="hidden md:flex flex-col items-center flex-shrink-0">
                <motion.div
                  className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shadow-md relative z-10 border-2 border-white"
                  style={{ background: item.color }}
                  whileHover={{ scale: 1.15, rotate: 5 }}
                >
                  {item.icon}
                </motion.div>
              </div>

              <div
                className="flex-1 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow border border-gray-100 bg-white group-hover:border-green-200"
              >
                <div className="flex items-center gap-3 flex-wrap">
                  <span className="md:hidden text-xl">{item.icon}</span>
                  <span
                    className="font-fredoka text-lg"
                    style={{ color: "#22C55E" }}
                  >
                    {item.time}
                  </span>
                  <span className="font-nunito text-base text-gray-700">
                    {item.activity}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
