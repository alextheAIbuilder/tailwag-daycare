"use client";
import { motion } from "framer-motion";
import { useState } from "react";

const reviews = [
  {
    name: "Jessica & Bruno",
    emoji: "👩‍🦱",
    dog: "🐕 Bruno (3yr Golden)",
    rating: 5,
    text: "TailWag has completely transformed Bruno's social life! He used to be shy, but after a month of daycare he's the most confident dog at the park. The staff know him by name and truly love him.",
    platform: "Google",
    date: "2 weeks ago",
  },
  {
    name: "Mike T.",
    emoji: "👨‍🦱",
    dog: "🐩 Coco (2yr Poodle)",
    rating: 5,
    text: "The webcam feature is a game changer. I check in during meetings and watching Coco play brings me so much joy. Professional, caring team. Worth every penny!",
    platform: "Yelp",
    date: "1 month ago",
  },
  {
    name: "Sarah & David",
    emoji: "👩",
    dog: "🦮 Rex (5yr Lab)",
    rating: 5,
    text: "Rex has severe separation anxiety and we were so nervous about boarding. Dr. Park and the team created a special care plan just for him. He came home relaxed and happy. Truly amazing!",
    platform: "Facebook",
    date: "3 weeks ago",
  },
  {
    name: "Priya K.",
    emoji: "👩‍🦰",
    dog: "🐶 Milo (1yr Dachshund)",
    rating: 5,
    text: "Amy's puppy socialization class was the best investment we ever made for Milo. He went from a timid puppy to a social butterfly! We also love the daily report cards.",
    platform: "Google",
    date: "1 week ago",
  },
  {
    name: "Robert Chen",
    emoji: "👨",
    dog: "🐕‍🦺 Luna (4yr Husky)",
    rating: 5,
    text: "Jake is an absolute wizard groomer. Luna looks like she belongs in a dog show every time she comes home! And the facility smells amazing — truly spotless.",
    platform: "Yelp",
    date: "2 months ago",
  },
  {
    name: "Emily Watson",
    emoji: "👩‍🦲",
    dog: "🐾 Biscuit (2yr Corgi)",
    rating: 5,
    text: "After our first free trial day, we immediately signed up for the monthly plan. Biscuit literally runs to the door when I pull up to TailWag. That says everything!",
    platform: "Google",
    date: "3 days ago",
  },
];

export default function Reviews() {
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section id="reviews" className="py-24" style={{ background: "linear-gradient(135deg, #f0f9ff, #f0fdf4)" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-sky-100 text-sky-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            ⭐ Reviews
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Happy Dogs,{" "}
            <span style={{ color: "#22C55E" }}>Happier Parents</span>
          </h2>

          {/* Overall rating */}
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-6 py-3 shadow-md mb-6">
            <div className="flex gap-1">
              {[...Array(5)].map((_, i) => (
                <span key={i} className="text-2xl text-yellow-400">⭐</span>
              ))}
            </div>
            <div>
              <p className="font-fredoka text-3xl text-gray-900">4.9/5</p>
              <p className="font-nunito text-sm text-gray-500">Based on 847 reviews</p>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <motion.div
              key={review.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`bg-white rounded-3xl p-6 shadow-md transition-all duration-300 border border-gray-100 ${
                hovered === i ? "shadow-2xl -translate-y-2" : ""
              }`}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="text-4xl">{review.emoji}</div>
                <div>
                  <p className="font-fredoka text-lg text-gray-900">{review.name}</p>
                  <p className="font-nunito text-sm text-gray-500">{review.dog}</p>
                </div>
              </div>

              <div className="flex gap-0.5 mb-3">
                {[...Array(review.rating)].map((_, j) => (
                  <span key={j} className="text-yellow-400 text-lg">⭐</span>
                ))}
              </div>

              <p className="font-nunito text-sm text-gray-600 leading-relaxed mb-4">
                &ldquo;{review.text}&rdquo;
              </p>

              <div className="flex items-center justify-between text-xs font-nunito text-gray-400">
                <span className="bg-gray-100 rounded-full px-2 py-1">{review.platform}</span>
                <span>{review.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
