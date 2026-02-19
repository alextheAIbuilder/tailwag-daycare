"use client";
import { motion } from "framer-motion";

const staff = [
  {
    name: "Sarah Mitchell",
    role: "Head Dog Trainer",
    emoji: "👩‍🦱",
    exp: "12 years experience",
    cert: "CPDT-KA Certified",
    desc: "Specializes in positive reinforcement. Sarah's gentle approach has transformed hundreds of pups.",
    fav: "Golden Retrievers",
    color: "#BAE6FD",
  },
  {
    name: "Jake Thompson",
    role: "Lead Groomer",
    emoji: "👨‍🦲",
    exp: "8 years experience",
    cert: "Certified Master Groomer",
    desc: "Award-winning groomer known for his creative styles and calming presence with nervous dogs.",
    fav: "Poodles & Doodles",
    color: "#dcfce7",
  },
  {
    name: "Maria Garcia",
    role: "Daycare Supervisor",
    emoji: "👩",
    exp: "10 years experience",
    cert: "Pet First Aid Certified",
    desc: "Maria's energy is infectious! She ensures every dog gets individual attention and love.",
    fav: "Border Collies",
    color: "#fce7f3",
  },
  {
    name: "Dr. Lisa Park",
    role: "Veterinary Advisor",
    emoji: "👩‍⚕️",
    exp: "15 years experience",
    cert: "DVM — Cornell University",
    desc: "On-call veterinary advisor ensuring all health protocols are met and pets stay safe.",
    fav: "All breeds equally!",
    color: "#fef9c3",
  },
  {
    name: "Tom Baker",
    role: "Overnight Care Lead",
    emoji: "👨",
    exp: "7 years experience",
    cert: "Animal Behavior Specialist",
    desc: "Tom ensures boarding pets sleep comfortably and feel at home away from home.",
    fav: "Great Danes",
    color: "#e0e7ff",
  },
  {
    name: "Amy Chen",
    role: "Puppy Specialist",
    emoji: "👩‍🦰",
    exp: "5 years experience",
    cert: "AKC Canine Good Citizen Evaluator",
    desc: "Amy's puppy socialization classes set the foundation for happy, well-adjusted adult dogs.",
    fav: "Labradoodles",
    color: "#cffafe",
  },
];

export default function Staff() {
  return (
    <section id="staff" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block bg-sky-100 text-sky-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            👥 Our Team
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Meet the{" "}
            <span style={{ color: "#22C55E" }}>Dog Lovers</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500 max-w-xl mx-auto">
            Passionate professionals who treat every dog like their own.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {staff.map((member, i) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="card-hover rounded-3xl overflow-hidden border border-gray-100 shadow-lg bg-white"
            >
              <div
                className="p-8 text-center"
                style={{ background: member.color }}
              >
                <motion.div
                  className="text-7xl mb-3"
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, delay: i * 0.2 }}
                >
                  {member.emoji}
                </motion.div>
                <h3 className="font-fredoka text-2xl text-gray-900">{member.name}</h3>
                <p className="font-nunito font-700 text-sm mt-1" style={{ color: "#22C55E" }}>
                  {member.role}
                </p>
              </div>
              <div className="p-6">
                <p className="font-nunito text-sm text-gray-600 mb-4 leading-relaxed">{member.desc}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-base">⏰</span>
                    <span className="font-nunito text-gray-600">{member.exp}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-base">🏆</span>
                    <span className="font-nunito text-gray-600">{member.cert}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <span className="text-base">❤️</span>
                    <span className="font-nunito text-gray-600">Fav breed: {member.fav}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
