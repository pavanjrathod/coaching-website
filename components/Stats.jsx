"use client";
import { useEffect, useRef, useState } from "react";

const stats = [
  { value: 8500, suffix: "+", label: "Students Enrolled", icon: "🎓" },
  { value: 98, suffix: "%", label: "Selection Rate", icon: "🏆" },
  { value: 15, suffix: "+", label: "Years of Excellence", icon: "⭐" },
  { value: 42, suffix: "+", label: "Expert Faculty", icon: "👨‍🏫" },
  { value: 1200, suffix: "+", label: "IIT/NIT Selections", icon: "🎯" },
  { value: 3500, suffix: "+", label: "NEET Qualifiers", icon: "🩺" },
];

function useCountUp(target, duration = 2000, shouldStart = false) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!shouldStart) return;
    let startTime = null;
    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, shouldStart]);
  return count;
}

function StatCard({ value, suffix, label, icon, delay }) {
  const [started, setStarted] = useState(false);
  const ref = useRef(null);
  const count = useCountUp(value, 2000, started);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setStarted(true); observer.disconnect(); } },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="text-center group"
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <div
        className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-1"
        style={{ fontFamily: "'Playfair Display', serif" }}
      >
        {count.toLocaleString()}
        <span className="text-[#F5A623]">{suffix}</span>
      </div>
      <div className="text-charcoal/60 text-sm font-medium">{label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section className="bg-[#FDF8F0] py-16 border-b border-navy-100/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-6">
          {stats.map((s, i) => (
            <StatCard key={i} {...s} delay={i * 100} />
          ))}
        </div>
      </div>
    </section>
  );
}
