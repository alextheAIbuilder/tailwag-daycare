"use client";
import { motion } from "framer-motion";
import { useState } from "react";

export default function EnrollForm() {
  const [step, setStep] = useState(1);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    // Owner
    ownerName: "",
    email: "",
    phone: "",
    address: "",
    // Pet
    petName: "",
    breed: "",
    age: "",
    weight: "",
    sex: "",
    spayed: "",
    // Service
    service: "",
    startDate: "",
    notes: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const inputClass = "w-full font-nunito text-sm bg-white border-2 border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:border-green-400 transition-colors";
  const labelClass = "block font-nunito font-700 text-sm text-gray-700 mb-1.5";

  if (submitted) {
    return (
      <section id="enroll" className="py-24 bg-white">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, type: "spring" }}
          >
            <div className="text-9xl mb-6">🎉</div>
            <h2 className="font-fredoka text-5xl text-gray-900 mb-4">
              Welcome to the{" "}
              <span style={{ color: "#22C55E" }}>TailWag Family!</span>
            </h2>
            <p className="font-nunito text-xl text-gray-600 mb-8">
              We&apos;ve received your enrollment for <strong>{form.petName || "your pup"}</strong>!
              Our team will call you within 24 hours to schedule a free Meet & Greet.
            </p>
            <div className="bg-sky-50 rounded-3xl p-6 mb-8">
              <p className="font-fredoka text-2xl text-sky-700 mb-2">🎁 Free Trial Day!</p>
              <p className="font-nunito text-gray-600">
                Your first day is on us. No commitment, just fun!
              </p>
            </div>
            <button onClick={() => { setSubmitted(false); setStep(1); }} className="btn-secondary">
              Submit Another Pet
            </button>
          </motion.div>
        </div>
      </section>
    );
  }

  return (
    <section id="enroll" className="py-24" style={{ background: "linear-gradient(180deg, #f0fdf4, #e0f2fe)" }}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <span className="inline-block bg-green-100 text-green-700 font-nunito font-700 text-sm rounded-full px-4 py-1.5 mb-4">
            📋 Enrollment
          </span>
          <h2 className="font-fredoka text-5xl lg:text-6xl text-gray-900 mb-4">
            Enroll Your{" "}
            <span style={{ color: "#22C55E" }}>Best Friend</span>
          </h2>
          <p className="font-nunito text-xl text-gray-500">
            Takes 2 minutes. First trial day is FREE!
          </p>
        </motion.div>

        {/* Step progress */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {[
            { n: 1, label: "Owner Info" },
            { n: 2, label: "Pet Details" },
            { n: 3, label: "Service" },
          ].map(({ n, label }) => (
            <div key={n} className="flex items-center gap-2">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-fredoka text-lg transition-all ${
                  step >= n
                    ? "bg-green-500 text-white shadow-lg"
                    : "bg-gray-200 text-gray-500"
                }`}
              >
                {step > n ? "✓" : n}
              </div>
              <span className={`font-nunito text-sm hidden sm:block ${step >= n ? "text-gray-700 font-700" : "text-gray-400"}`}>
                {label}
              </span>
              {n < 3 && <div className={`w-8 h-0.5 ${step > n ? "bg-green-400" : "bg-gray-200"}`} />}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100"
          >
            {step === 1 && (
              <>
                <h3 className="font-fredoka text-2xl text-gray-900 mb-6">👤 Owner Information</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Full Name *</label>
                    <input name="ownerName" value={form.ownerName} onChange={handleChange} required placeholder="Jane Smith" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Email *</label>
                    <input name="email" type="email" value={form.email} onChange={handleChange} required placeholder="jane@email.com" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Phone *</label>
                    <input name="phone" type="tel" value={form.phone} onChange={handleChange} required placeholder="(555) 123-4567" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Address</label>
                    <input name="address" value={form.address} onChange={handleChange} placeholder="123 Main St, City" className={inputClass} />
                  </div>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="font-fredoka text-2xl text-gray-900 mb-6">🐶 Pet Details</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className={labelClass}>Pet Name *</label>
                    <input name="petName" value={form.petName} onChange={handleChange} required placeholder="Buddy" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Breed *</label>
                    <input name="breed" value={form.breed} onChange={handleChange} required placeholder="Golden Retriever" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Age *</label>
                    <input name="age" value={form.age} onChange={handleChange} required placeholder="2 years" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Weight (lbs)</label>
                    <input name="weight" value={form.weight} onChange={handleChange} placeholder="45 lbs" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Sex</label>
                    <select name="sex" value={form.sex} onChange={handleChange} className={inputClass}>
                      <option value="">Select...</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Spayed/Neutered?</label>
                    <select name="spayed" value={form.spayed} onChange={handleChange} className={inputClass}>
                      <option value="">Select...</option>
                      <option value="yes">Yes</option>
                      <option value="no">No</option>
                    </select>
                  </div>
                </div>
              </>
            )}

            {step === 3 && (
              <>
                <h3 className="font-fredoka text-2xl text-gray-900 mb-6">🎾 Choose Service</h3>
                <div className="grid gap-4">
                  {[
                    { value: "daycare", label: "🐾 Doggy Daycare", desc: "From $35/day" },
                    { value: "boarding", label: "🌙 Overnight Boarding", desc: "From $65/night" },
                    { value: "grooming", label: "✂️ Grooming Spa", desc: "From $45" },
                    { value: "training", label: "🎓 Training Class", desc: "From $25" },
                  ].map((s) => (
                    <label
                      key={s.value}
                      className={`flex items-center gap-4 p-4 rounded-2xl border-2 cursor-pointer transition-all ${
                        form.service === s.value ? "border-green-400 bg-green-50" : "border-gray-200 hover:border-green-200"
                      }`}
                    >
                      <input
                        type="radio"
                        name="service"
                        value={s.value}
                        checked={form.service === s.value}
                        onChange={handleChange}
                        className="accent-green-500"
                      />
                      <div>
                        <p className="font-fredoka text-lg text-gray-900">{s.label}</p>
                        <p className="font-nunito text-sm text-gray-500">{s.desc}</p>
                      </div>
                    </label>
                  ))}

                  <div className="mt-2">
                    <label className={labelClass}>Preferred Start Date</label>
                    <input name="startDate" type="date" value={form.startDate} onChange={handleChange} className={inputClass} />
                  </div>

                  <div>
                    <label className={labelClass}>Special notes or requirements</label>
                    <textarea
                      name="notes"
                      value={form.notes}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Allergies, medications, behavioral notes..."
                      className={inputClass}
                    />
                  </div>
                </div>
              </>
            )}

            <div className="flex items-center justify-between mt-8">
              {step > 1 ? (
                <button type="button" onClick={() => setStep(step - 1)} className="btn-secondary">
                  ← Back
                </button>
              ) : (
                <div />
              )}
              {step < 3 ? (
                <button type="button" onClick={() => setStep(step + 1)} className="btn-primary">
                  Next Step →
                </button>
              ) : (
                <button type="submit" className="btn-primary">
                  🎉 Submit Enrollment!
                </button>
              )}
            </div>
          </motion.div>
        </form>
      </div>
    </section>
  );
}
