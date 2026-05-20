"use client";
import { useState } from "react";

const courses = [
  {
    id: "jee",
    icon: "⚙️",
    tag: "Most Popular",
    tagColor: "bg-blue-100 text-blue-700",
    title: "JEE Main & Advanced",
    subtitle: "Engineering Entrance",
    description:
      "Comprehensive preparation for IIT JEE. Covers Physics, Chemistry & Mathematics with concept-building, problem-solving, and regular mock tests designed by IITians.",
    duration: "2 Years (11th + 12th)",
    batchSize: "Max 40 students",
    schedule: "Mon–Sat, 7 AM – 1 PM",
    highlights: [
      "IIT/NIT-qualified faculty",
      "Daily doubt clearing sessions",
      "10,000+ practice problems",
      "Online test series included",
      "Parent–teacher meets monthly",
    ],
    color: "from-blue-500 to-blue-700",
    border: "border-blue-200",
    bg: "bg-blue-50",
  },
  {
    id: "neet",
    icon: "🩺",
    tag: "High Demand",
    tagColor: "bg-green-100 text-green-700",
    title: "NEET UG Preparation",
    subtitle: "Medical Entrance",
    description:
      "In-depth Biology, Physics & Chemistry for NEET UG. NCERT-focused with advanced problem sets, chapter-wise tests, and full-length mocks based on NMC pattern.",
    duration: "2 Years (11th + 12th)",
    batchSize: "Max 40 students",
    schedule: "Mon–Sat, 8 AM – 2 PM",
    highlights: [
      "Ex-AIIMS faculty mentors",
      "NCERT line-by-line coverage",
      "1000+ biology flashcards",
      "Weekly OMR practice tests",
      "Personalised performance reports",
    ],
    color: "from-green-500 to-emerald-700",
    border: "border-green-200",
    bg: "bg-green-50",
  },
  {
    id: "mhtcet",
    icon: "📐",
    tag: "Maharashtra Focused",
    tagColor: "bg-orange-100 text-orange-700",
    title: "MHT-CET",
    subtitle: "State Engineering & Pharmacy",
    description:
      "Targeted coaching for Maharashtra's MHT-CET covering Physics, Chemistry, Maths & Biology. State syllabus expertise with Marathi medium support available.",
    duration: "1 Year / Crash Course",
    batchSize: "Max 50 students",
    schedule: "Mon–Sat, 2 PM – 6 PM",
    highlights: [
      "MHT-CET pattern specialists",
      "Marathi medium support",
      "Chapter-wise weightage analysis",
      "Previous 10 yr papers covered",
      "State rank strategies",
    ],
    color: "from-orange-400 to-orange-600",
    border: "border-orange-200",
    bg: "bg-orange-50",
  },
  {
    id: "foundation",
    icon: "🏗️",
    tag: "Early Start",
    tagColor: "bg-purple-100 text-purple-700",
    title: "Foundation Course",
    subtitle: "Class 8th, 9th & 10th",
    description:
      "Build a rock-solid foundation early. Covers Science, Mathematics, and Mental Aptitude for students in 8th–10th standard preparing for competitive exams ahead.",
    duration: "1 Year (per class)",
    batchSize: "Max 35 students",
    schedule: "Mon–Sat, 4 PM – 7 PM",
    highlights: [
      "Concept clarity approach",
      "Competitive aptitude training",
      "NTSE / Olympiad preparation",
      "Board exam focus included",
      "Activity-based learning",
    ],
    color: "from-purple-500 to-purple-700",
    border: "border-purple-200",
    bg: "bg-purple-50",
  },
  {
    id: "repeater",
    icon: "🔁",
    tag: "Second Chance",
    tagColor: "bg-red-100 text-red-700",
    title: "Dropper / Repeater Batch",
    subtitle: "JEE & NEET Repeaters",
    description:
      "Intensive one-year program for JEE/NEET droppers. Focused on weak areas, speed improvement, and psychological preparation. 94% of our droppers qualify.",
    duration: "1 Year Intensive",
    batchSize: "Max 30 students",
    schedule: "Mon–Sat, 6 AM – 12 PM",
    highlights: [
      "Personalised study plan",
      "Psychologist counselling",
      "Weak area identification",
      "25+ full-length mocks",
      "Stress management sessions",
    ],
    color: "from-red-500 to-rose-700",
    border: "border-red-200",
    bg: "bg-red-50",
  },
  {
    id: "boards",
    icon: "📘",
    tag: "HSC Focus",
    tagColor: "bg-teal-100 text-teal-700",
    title: "11th & 12th Science",
    subtitle: "Maharashtra HSC Board",
    description:
      "Complete board exam coaching for HSC Science stream. Physics, Chemistry, Mathematics & Biology with detailed notes, practicals guidance, and answer writing practice.",
    duration: "1 Year (per class)",
    batchSize: "Max 45 students",
    schedule: "Mon–Sat, 3 PM – 7 PM",
    highlights: [
      "Board + competitive dual prep",
      "Detailed handwritten notes",
      "Lab practical guidance",
      "Answer writing workshops",
      "HSC model paper practice",
    ],
    color: "from-teal-500 to-teal-700",
    border: "border-teal-200",
    bg: "bg-teal-50",
  },
];

export default function Courses() {
  const [activeFilter, setActiveFilter] = useState("all");
  const [expanded, setExpanded] = useState(null);

  const filters = [
    { id: "all", label: "All Courses" },
    { id: "engineering", label: "Engineering" },
    { id: "medical", label: "Medical" },
    { id: "school", label: "School" },
  ];

  const filterMap = {
    engineering: ["jee", "mhtcet", "repeater"],
    medical: ["neet", "mhtcet", "repeater"],
    school: ["foundation", "boards"],
  };

  const filtered =
    activeFilter === "all"
      ? courses
      : courses.filter((c) => filterMap[activeFilter]?.includes(c.id));

  return (
    <section id="courses" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#F5A623] font-semibold text-sm">Our Programs</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-[#0D1B2A] mb-4 deco-line deco-line-center pb-3"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Courses We Offer
          </h2>
          <p className="text-charcoal/60 max-w-2xl mx-auto text-lg mt-6">
            Expertly designed programs for every stage of a student's journey — from school foundations to
            top national competitive exams.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setActiveFilter(f.id)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all ${
                activeFilter === f.id
                  ? "bg-[#0D1B2A] text-white shadow-lg"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Course Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course) => (
            <div
              key={course.id}
              className={`course-card bg-white rounded-2xl border ${course.border} overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300`}
            >
              {/* Card Header */}
              <div className={`bg-gradient-to-br ${course.color} p-6 relative overflow-hidden`}>
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -translate-y-8 translate-x-8" />
                <div className="absolute bottom-0 left-0 w-16 h-16 bg-white/5 rounded-full translate-y-6 -translate-x-4" />
                <div className="relative z-10">
                  <span className={`inline-block text-xs font-bold px-3 py-1 rounded-full ${course.tagColor} mb-3`}>
                    {course.tag}
                  </span>
                  <div className="text-4xl mb-2">{course.icon}</div>
                  <h3 className="text-white text-xl font-bold" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {course.title}
                  </h3>
                  <p className="text-white/70 text-sm">{course.subtitle}</p>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6">
                <p className="text-charcoal/65 text-sm leading-relaxed mb-4">{course.description}</p>

                {/* Meta info */}
                <div className={`${course.bg} rounded-xl p-4 mb-4 space-y-2`}>
                  <div className="flex items-center gap-2 text-sm text-charcoal/70">
                    <svg className="w-4 h-4 text-[#F5A623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span><strong>Duration:</strong> {course.duration}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-charcoal/70">
                    <svg className="w-4 h-4 text-[#F5A623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span><strong>Batch:</strong> {course.batchSize}</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-charcoal/70">
                    <svg className="w-4 h-4 text-[#F5A623]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    <span><strong>Schedule:</strong> {course.schedule}</span>
                  </div>
                </div>

                {/* Expandable highlights */}
                <button
                  onClick={() => setExpanded(expanded === course.id ? null : course.id)}
                  className="text-sm font-semibold text-[#0D1B2A] flex items-center gap-1 mb-3 hover:text-[#F5A623] transition-colors"
                >
                  {expanded === course.id ? "Hide" : "Show"} Course Highlights
                  <svg
                    className={`w-4 h-4 transition-transform ${expanded === course.id ? "rotate-180" : ""}`}
                    fill="none" stroke="currentColor" viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {expanded === course.id && (
                  <ul className="space-y-1.5 mb-4">
                    {course.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-charcoal/70">
                        <svg className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                        {h}
                      </li>
                    ))}
                  </ul>
                )}

                <a
                  href="#enquiry"
                  className="w-full block text-center bg-[#0D1B2A] text-white py-2.5 rounded-xl text-sm font-semibold hover:bg-[#1a2f45] transition-colors"
                >
                  Enquire Now →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
