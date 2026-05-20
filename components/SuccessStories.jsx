"use client";
import { useState } from "react";

const toppers = [
  {
    name: "Rohan Kulkarni",
    marathi: "रोहन कुलकर्णी",
    exam: "JEE Advanced 2024",
    rank: "AIR 247",
    college: "IIT Bombay – Computer Science",
    course: "JEE 2-Year Batch",
    year: "2024",
    quote:
      "Vidyapeeth's faculty and structured approach changed everything for me. The daily doubt sessions and mock tests prepared me for every situation in the exam. I owe my IIT dream to this institute.",
    initial: "RK",
    gradient: "from-blue-500 to-blue-700",
    stars: 5,
  },
  {
    name: "Priya Deshmukh",
    marathi: "प्रिया देशमुख",
    exam: "NEET UG 2024",
    rank: "720 / 720",
    college: "AIIMS Nagpur – MBBS",
    course: "NEET 2-Year Batch",
    year: "2024",
    quote:
      "Perfect score in NEET seemed impossible, but Dr. Priya ma'am and the biology teaching method at Vidyapeeth made it real. The NCERT-focused approach and constant revision cycles were the key.",
    initial: "PD",
    gradient: "from-green-500 to-emerald-600",
    stars: 5,
  },
  {
    name: "Amit Patil",
    marathi: "अमित पाटील",
    exam: "MHT-CET 2024",
    rank: "99.8 Percentile",
    college: "COEP Pune – Mechanical Engg.",
    course: "MHT-CET Course",
    year: "2024",
    quote:
      "Latur mein itna acha coaching milna difficult tha. Vidyapeeth ne sab change kar diya. Sir log bahut dedicated hain aur personally help karte hain. State rank aana mere liye sapna tha.",
    initial: "AP",
    gradient: "from-orange-400 to-orange-600",
    stars: 5,
  },
  {
    name: "Sneha Jadhav",
    marathi: "स्नेहा जाधव",
    exam: "JEE Mains 2024",
    rank: "AIR 1,840",
    college: "NIT Nagpur – Electronics",
    course: "JEE 2-Year Batch",
    year: "2024",
    quote:
      "Being from a small town, I was intimidated by JEE. But Vidyapeeth's environment — the study rooms, library, and incredibly supportive faculty — made it feel achievable. NIT was always the goal!",
    initial: "SJ",
    gradient: "from-purple-500 to-purple-700",
    stars: 5,
  },
  {
    name: "Aakash Munde",
    marathi: "आकाश मुंडे",
    exam: "NEET UG 2023",
    rank: "AIR 5,432",
    college: "GMC Latur – MBBS",
    course: "NEET Dropper Batch",
    year: "2023",
    quote:
      "After failing in my first NEET attempt, I joined the dropper batch. The counselling sessions with Dr. Kavita ma'am were life-changing. Second attempt and I got into GMC Latur — a dream!",
    initial: "AM",
    gradient: "from-red-400 to-rose-600",
    stars: 5,
  },
  {
    name: "Pooja Shinde",
    marathi: "पूजा शिंदे",
    exam: "MHT-CET 2023",
    rank: "98.5 Percentile",
    college: "Walchand College – Civil",
    course: "MHT-CET Crash Course",
    year: "2023",
    quote:
      "Even the crash course at Vidyapeeth is excellent. In just 4 months, they covered everything systematically. The Marathi medium support helped me enormously. Very grateful!",
    initial: "PS",
    gradient: "from-teal-400 to-teal-600",
    stars: 5,
  },
];

const stats = [
  { label: "IIT Selections (5 Years)", value: "1,200+", icon: "🏛️" },
  { label: "NEET Qualifiers (5 Years)", value: "3,500+", icon: "🩺" },
  { label: "State Ranks in MHT-CET", value: "48", icon: "🏆" },
  { label: "Students in Top 100 AIR", value: "23", icon: "⭐" },
];

export default function SuccessStories() {
  const [active, setActive] = useState(0);

  return (
    <section id="results" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#F5A623] font-semibold text-sm">Proven Results</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Success Stories
          </h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg">
            Behind every rank is a student who dared to dream — and a faculty that refused to let them stop.
          </p>
        </div>

        {/* Result Stats Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {stats.map((s, i) => (
            <div
              key={i}
              className="bg-[#0D1B2A] rounded-2xl p-5 text-center hover:-translate-y-1 transition-transform"
            >
              <div className="text-3xl mb-2">{s.icon}</div>
              <div className="text-[#F5A623] text-2xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                {s.value}
              </div>
              <div className="text-white/50 text-xs">{s.label}</div>
            </div>
          ))}
        </div>

        {/* Featured Testimonial */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {/* Sidebar list */}
          <div className="space-y-2">
            {toppers.map((t, i) => (
              <button
                key={i}
                onClick={() => setActive(i)}
                className={`w-full text-left flex items-center gap-3 p-3 rounded-xl transition-all ${
                  active === i
                    ? "bg-[#0D1B2A] shadow-lg"
                    : "bg-gray-50 hover:bg-gray-100"
                }`}
              >
                <div
                  className={`w-9 h-9 rounded-lg bg-gradient-to-br ${t.gradient} flex items-center justify-center flex-shrink-0`}
                >
                  <span className="text-white font-bold text-xs">{t.initial}</span>
                </div>
                <div className="min-w-0">
                  <div className={`font-semibold text-sm truncate ${active === i ? "text-white" : "text-[#0D1B2A]"}`}>
                    {t.name}
                  </div>
                  <div className={`text-xs truncate ${active === i ? "text-[#F5A623]" : "text-charcoal/50"}`}>
                    {t.exam} · {t.rank}
                  </div>
                </div>
              </button>
            ))}
          </div>

          {/* Main testimonial */}
          <div className="md:col-span-2">
            {(() => {
              const t = toppers[active];
              return (
                <div className="bg-[#FDF8F0] border border-gray-100 rounded-2xl p-8 h-full flex flex-col">
                  {/* Stars */}
                  <div className="flex gap-1 mb-5">
                    {[...Array(t.stars)].map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-[#F5A623]" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  {/* Quote */}
                  <blockquote className="text-charcoal/80 text-base leading-relaxed flex-1 mb-6 relative">
                    <span className="text-[#F5A623] text-5xl font-serif absolute -top-3 -left-2 leading-none opacity-30">"</span>
                    <p className="pl-4">{t.quote}</p>
                  </blockquote>

                  {/* Student info */}
                  <div className="flex items-center gap-4 pt-5 border-t border-gray-200">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${t.gradient} flex items-center justify-center shadow-md`}
                    >
                      <span className="text-white font-bold">{t.initial}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-bold text-[#0D1B2A]">{t.name}</div>
                      <div className="text-charcoal/50 text-xs">{t.marathi}</div>
                    </div>
                    <div className="text-right">
                      <div
                        className={`text-sm font-bold bg-gradient-to-r ${t.gradient} bg-clip-text text-transparent`}
                      >
                        {t.rank}
                      </div>
                      <div className="text-xs text-charcoal/50">{t.exam}</div>
                    </div>
                  </div>

                  {/* College badge */}
                  <div className="mt-4 bg-[#0D1B2A] rounded-xl px-4 py-3 flex items-center justify-between">
                    <div>
                      <div className="text-white text-xs font-medium">Now Studying At</div>
                      <div className="text-[#F5A623] text-sm font-bold">{t.college}</div>
                    </div>
                    <div className="text-2xl">🎓</div>
                  </div>
                </div>
              );
            })()}
          </div>
        </div>

        {/* Navigation dots */}
        <div className="flex justify-center gap-2">
          {toppers.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`w-2 h-2 rounded-full transition-all ${
                active === i ? "bg-[#F5A623] w-6" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
