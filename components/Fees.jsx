"use client";
import { useState } from "react";

const feeStructure = [
  {
    course: "JEE Main & Advanced",
    duration: "2 Years",
    annual: "₹72,000",
    monthly: "₹6,500",
    emi: "₹3,250 / month",
    includes: [
      "All study materials included",
      "Online test series (2 years)",
      "Doubt clearing sessions",
      "Parent–teacher meetings",
      "Performance reports",
    ],
    popular: true,
    tag: "Best Value",
    color: "from-blue-500 to-blue-700",
  },
  {
    course: "NEET UG",
    duration: "2 Years",
    annual: "₹68,000",
    monthly: "₹6,000",
    emi: "₹3,000 / month",
    includes: [
      "Biology, Physics & Chemistry",
      "NCERT-based notes",
      "OMR practice sheets",
      "Mock test series",
      "Weekly progress reports",
    ],
    popular: false,
    tag: "Medical",
    color: "from-green-500 to-emerald-700",
  },
  {
    course: "MHT-CET",
    duration: "1 Year",
    annual: "₹38,000",
    monthly: "₹3,500",
    emi: "₹1,900 / month",
    includes: [
      "State syllabus materials",
      "Previous year papers",
      "Marathi medium support",
      "Mock tests & analysis",
      "Chapter-wise tests",
    ],
    popular: false,
    tag: "State Exam",
    color: "from-orange-400 to-orange-600",
  },
  {
    course: "Foundation (8–10th)",
    duration: "1 Year",
    annual: "₹28,000",
    monthly: "₹2,500",
    emi: "₹1,400 / month",
    includes: [
      "Science & Mathematics",
      "Olympiad preparation",
      "NTSE coaching",
      "Study material kit",
      "Half-yearly tests",
    ],
    popular: false,
    tag: "School",
    color: "from-purple-500 to-purple-700",
  },
  {
    course: "Dropper Batch",
    duration: "1 Year",
    annual: "₹55,000",
    monthly: "₹5,000",
    emi: "₹2,600 / month",
    includes: [
      "Personalised study plan",
      "Psychological counselling",
      "25+ full-length mocks",
      "Weak area focus",
      "Stress management",
    ],
    popular: false,
    tag: "Repeaters",
    color: "from-red-500 to-rose-700",
  },
  {
    course: "11th & 12th HSC",
    duration: "1 Year",
    annual: "₹32,000",
    monthly: "₹3,000",
    emi: "₹1,600 / month",
    includes: [
      "All PCM/B subjects",
      "Board pattern practice",
      "Practical guidance",
      "Answer writing workshops",
      "Model papers",
    ],
    popular: false,
    tag: "Board Exam",
    color: "from-teal-500 to-teal-700",
  },
];

const scholarships = [
  { name: "Meritorious Student Scholarship", benefit: "Up to 50% fee waiver", criteria: "Students scoring 90%+ in previous exam" },
  { name: "EBC / SC / ST Scholarship", benefit: "Up to 70% waiver", criteria: "Based on income certificate & category" },
  { name: "Sibling Concession", benefit: "15% off for 2nd sibling", criteria: "For families with 2+ siblings enrolled" },
  { name: "Early Bird Offer", benefit: "₹5,000 discount", criteria: "Enrol before 31st March each year" },
];

export default function Fees() {
  const [view, setView] = useState("annual");

  return (
    <section id="fees" className="py-24 bg-[#FDF8F0] diagonal-stripe">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#F5A623] font-semibold text-sm">Transparent Pricing</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Fee Structure
          </h2>
          <p className="text-charcoal/60 max-w-xl mx-auto text-lg">
            No hidden charges. EMI options available. Scholarships for deserving students.
          </p>

          {/* Toggle */}
          <div className="inline-flex items-center bg-white border border-gray-200 rounded-full p-1 mt-6 shadow-sm">
            <button
              onClick={() => setView("annual")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                view === "annual" ? "bg-[#0D1B2A] text-white shadow-md" : "text-gray-500"
              }`}
            >
              Annual Fee
            </button>
            <button
              onClick={() => setView("emi")}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                view === "emi" ? "bg-[#0D1B2A] text-white shadow-md" : "text-gray-500"
              }`}
            >
              Easy EMI
            </button>
          </div>
        </div>

        {/* Fee Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {feeStructure.map((f, i) => (
            <div
              key={i}
              className={`relative bg-white rounded-2xl overflow-hidden shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                f.popular ? "ring-2 ring-[#F5A623] shadow-lg shadow-amber-200/50" : "border border-gray-100"
              }`}
            >
              {f.popular && (
                <div className="absolute top-4 right-4 bg-[#F5A623] text-[#0D1B2A] text-xs font-bold px-3 py-1 rounded-full">
                  ★ {f.tag}
                </div>
              )}

              {/* Colored top bar */}
              <div className={`h-1.5 bg-gradient-to-r ${f.color}`} />

              <div className="p-6">
                <div className="mb-4">
                  {!f.popular && (
                    <span className="inline-block text-xs font-bold text-gray-400 bg-gray-100 px-2.5 py-1 rounded-full mb-2">
                      {f.tag}
                    </span>
                  )}
                  <h3 className="text-[#0D1B2A] font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {f.course}
                  </h3>
                  <p className="text-charcoal/50 text-sm">{f.duration} course</p>
                </div>

                {/* Price display */}
                <div className="mb-5">
                  {view === "annual" ? (
                    <div>
                      <div
                        className={`text-4xl font-bold bg-gradient-to-r ${f.color} bg-clip-text text-transparent`}
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {f.annual}
                      </div>
                      <div className="text-charcoal/50 text-sm">total for {f.duration}</div>
                    </div>
                  ) : (
                    <div>
                      <div
                        className={`text-3xl font-bold bg-gradient-to-r ${f.color} bg-clip-text text-transparent`}
                        style={{ fontFamily: "'Playfair Display', serif" }}
                      >
                        {f.emi}
                      </div>
                      <div className="text-charcoal/50 text-sm">Zero-cost EMI available</div>
                    </div>
                  )}
                </div>

                {/* Includes */}
                <ul className="space-y-2 mb-6">
                  {f.includes.map((item, j) => (
                    <li key={j} className="flex items-start gap-2 text-sm text-charcoal/70">
                      <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href="#enquiry"
                  className={`w-full block text-center py-3 rounded-xl text-sm font-bold transition-all bg-gradient-to-r ${f.color} text-white hover:opacity-90 hover:shadow-lg`}
                >
                  Enquire & Enroll
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Scholarship Section */}
        <div className="bg-[#0D1B2A] rounded-3xl p-8 md:p-10">
          <div className="flex items-start gap-4 mb-8">
            <div className="text-4xl">🎖️</div>
            <div>
              <h3
                className="text-white text-2xl font-bold mb-1"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Scholarship & Concession Programs
              </h3>
              <p className="text-white/50">Because every deserving student should get the education they deserve.</p>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-4">
            {scholarships.map((s, i) => (
              <div key={i} className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/8 transition-colors">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-white font-semibold text-sm">{s.name}</h4>
                  <span className="bg-[#F5A623] text-[#0D1B2A] text-xs font-bold px-2.5 py-1 rounded-full whitespace-nowrap">
                    {s.benefit}
                  </span>
                </div>
                <p className="text-white/45 text-xs">{s.criteria}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/50 text-sm">
              📞 Call <strong className="text-white">+91 94222 XXXXX</strong> to check eligibility
            </p>
            <a
              href="#enquiry"
              className="bg-[#F5A623] text-[#0D1B2A] px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-amber-400 transition-all"
            >
              Apply for Scholarship →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
