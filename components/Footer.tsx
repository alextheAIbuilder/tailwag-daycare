"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-3xl">🐾</span>
              <span className="font-fredoka text-2xl" style={{ color: "#22C55E" }}>TailWag</span>
              <span className="font-fredoka text-2xl text-sky-400">Daycare</span>
            </div>
            <p className="font-nunito text-sm text-gray-400 mb-4 leading-relaxed">
              Where every tail wags! Premium dog care services in a safe,
              loving, and fun environment since 2015.
            </p>
            <div className="flex gap-3">
              {["📘", "📷", "🐦", "▶️"].map((icon, i) => (
                <motion.a
                  key={i}
                  href="#"
                  className="w-10 h-10 bg-gray-800 hover:bg-green-600 rounded-xl flex items-center justify-center text-lg transition-colors"
                  whileHover={{ scale: 1.1 }}
                >
                  {icon}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-fredoka text-xl mb-4 text-white">Services</h4>
            <ul className="space-y-2">
              {["Doggy Daycare", "Overnight Boarding", "Grooming Spa", "Training Classes", "VIP Membership", "Puppy Socialization"].map((s) => (
                <li key={s}>
                  <a href="#services" className="font-nunito text-sm text-gray-400 hover:text-green-400 transition-colors">
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-fredoka text-xl mb-4 text-white">Quick Links</h4>
            <ul className="space-y-2">
              {[
                { label: "About Us", href: "#" },
                { label: "Webcam Access", href: "#webcam" },
                { label: "Daily Schedule", href: "#schedule" },
                { label: "Facility Tour", href: "#gallery" },
                { label: "Pricing", href: "#pricing" },
                { label: "Enroll Now", href: "#enroll" },
              ].map((l) => (
                <li key={l.label}>
                  <a href={l.href} className="font-nunito text-sm text-gray-400 hover:text-green-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-fredoka text-xl mb-4 text-white">Contact Us</h4>
            <ul className="space-y-3">
              {[
                { icon: "📍", text: "123 Pawprint Lane\nHappy Valley, CA 90210" },
                { icon: "📞", text: "(555) TAIL-WAG\n(555) 824-5924" },
                { icon: "📧", text: "hello@tailwagdaycare.com" },
                { icon: "🕐", text: "Mon–Fri: 6AM–8PM\nSat–Sun: 7AM–7PM" },
              ].map((c, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-lg mt-0.5">{c.icon}</span>
                  <span className="font-nunito text-sm text-gray-400 whitespace-pre-line">{c.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-nunito text-sm text-gray-500">
            © 2024 TailWag Daycare. All rights reserved. Made with ❤️ for dogs.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Sitemap"].map((l) => (
              <a key={l} href="#" className="font-nunito text-sm text-gray-500 hover:text-gray-300 transition-colors">
                {l}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
