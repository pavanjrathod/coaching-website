"use client";
import { useEffect, useRef } from "react";

export default function Hero() {
  const heroRef = useRef(null);

  useEffect(() => {
    const items = heroRef.current?.querySelectorAll(".hero-reveal");
    items?.forEach((el, i) => {
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 100 + i * 150);
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen bg-[#0D1B2A] overflow-hidden flex items-center"
    >
      {/* Background geometric pattern */}
      <div className="absolute inset-0 opacity-[0.04]">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M 80 0 L 0 0 0 80" fill="none" stroke="#F5A623" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Gradient orbs */}
      <div className="absolute top-20 right-10 w-96 h-96 bg-[#F5A623]/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-[#F5A623]/5 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 pt-28 pb-16 w-full grid md:grid-cols-2 gap-12 items-center">
        {/* Left content */}
        <div>
          {/* Badge */}
          <div
            className="hero-reveal inline-flex items-center gap-2 bg-[#F5A623]/15 border border-[#F5A623]/30 rounded-full px-4 py-1.5 mb-6"
            style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.6s ease" }}
          >
            <span className="w-2 h-2 bg-[#F5A623] rounded-full pulse-dot" />
            <span className="text-[#F5A623] text-sm font-medium">Latur's #1 Ranked Coaching Institute</span>
          </div>

          {/* Headline */}
          <h1
            className="hero-reveal text-5xl md:text-6xl font-bold text-white leading-tight mb-6"
            style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.6s ease", fontFamily: "'Playfair Display', serif" }}
          >
            Shape Your
            <span className="block text-[#F5A623]">Future,</span>
            <span className="block">Today.</span>
          </h1>

          <p
            className="hero-reveal text-white/65 text-lg leading-relaxed mb-8 max-w-lg"
            style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.6s ease" }}
          >
            Expert coaching for JEE, NEET, MHT-CET & 11th–12th Science. Join thousands of students from Latur, Osmanabad & Nanded who achieved their dreams with Vidyapeeth Academy.
          </p>

          {/* CTA Buttons */}
          <div
            className="hero-reveal flex flex-wrap gap-4 mb-10"
            style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.6s ease" }}
          >
            <a
              href="#enquiry"
              className="bg-[#F5A623] text-[#0D1B2A] px-7 py-3.5 rounded-xl font-bold text-base hover:bg-amber-400 transition-all hover:shadow-xl hover:shadow-amber-500/30 hover:-translate-y-1 inline-flex items-center gap-2"
            >
              Enroll Now – Free Demo Class
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
            <a
              href="#courses"
              className="border border-white/25 text-white/80 hover:text-white hover:border-white/50 px-7 py-3.5 rounded-xl font-semibold text-base transition-all hover:-translate-y-1 inline-flex items-center gap-2"
            >
              View Courses
            </a>
          </div>

          {/* Social proof */}
          <div
            className="hero-reveal flex items-center gap-6"
            style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.6s ease" }}
          >
            {/* Avatar stack */}
            <div className="flex -space-x-3">
              {["🎓", "📚", "🏆", "⭐"].map((emoji, i) => (
                <div
                  key={i}
                  className="w-9 h-9 rounded-full bg-gradient-to-br from-navy-700 to-navy-900 border-2 border-[#0D1B2A] flex items-center justify-center text-sm"
                >
                  {emoji}
                </div>
              ))}
            </div>
            <div>
              <div className="text-white font-semibold text-sm">8,500+ Students Enrolled</div>
              <div className="text-white/50 text-xs">Across 3 batches this year</div>
            </div>
          </div>
        </div>

        {/* Right — Floating Card Panel */}
        <div
          className="hero-reveal relative"
          style={{ opacity: 0, transform: "translateY(30px)", transition: "all 0.6s ease" }}
        >
          {/* Main result card */}
          <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 relative z-10">
            <div className="text-white/40 text-xs uppercase tracking-widest mb-4 font-medium">2024 Results Snapshot</div>
            
            <div className="space-y-4">
              {[
                { exam: "JEE Advanced", rank: "AIR 247", student: "Rohan Kulkarni", color: "from-blue-400 to-blue-600" },
                { exam: "NEET UG", rank: "720 / 720", student: "Priya Deshmukh", color: "from-green-400 to-emerald-600" },
                { exam: "MHT-CET", rank: "99.8 Percentile", student: "Amit Patil", color: "from-[#F5A623] to-orange-500" },
                { exam: "JEE Mains", rank: "AIR 1,840", student: "Sneha Jadhav", color: "from-purple-400 to-purple-600" },
              ].map((result, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between bg-white/5 rounded-xl p-4 hover:bg-white/10 transition-colors group"
                >
                  <div className="flex items-center gap-3">
                    <div className={`w-2 h-8 rounded-full bg-gradient-to-b ${result.color}`} />
                    <div>
                      <div className="text-white font-semibold text-sm">{result.exam}</div>
                      <div className="text-white/40 text-xs">{result.student}</div>
                    </div>
                  </div>
                  <div className={`text-sm font-bold bg-gradient-to-r ${result.color} bg-clip-text text-transparent`}>
                    {result.rank}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between">
              <span className="text-white/50 text-xs">View All 2024 Results</span>
              <a href="#results" className="text-[#F5A623] text-xs font-semibold hover:underline flex items-center gap-1">
                See More →
              </a>
            </div>
          </div>

          {/* Floating badge */}
          <div className="absolute -top-5 -right-4 bg-[#F5A623] rounded-2xl px-4 py-3 shadow-xl shadow-amber-500/30 z-20">
            <div className="text-[#0D1B2A] font-bold text-xl leading-none">98%</div>
            <div className="text-[#0D1B2A]/70 text-xs font-medium">Selection Rate</div>
          </div>

          {/* Floating badge 2 */}
          <div className="absolute -bottom-5 -left-4 bg-[#0D1B2A] border border-white/15 rounded-2xl px-4 py-3 shadow-xl z-20">
            <div className="text-white font-bold text-xl leading-none">15+</div>
            <div className="text-white/50 text-xs font-medium">Years of Excellence</div>
          </div>
        </div>
      </div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0,40 C240,80 480,0 720,40 C960,80 1200,0 1440,40 L1440,80 L0,80 Z"
            fill="#FDF8F0"
          />
        </svg>
      </div>
    </section>
  );
}
