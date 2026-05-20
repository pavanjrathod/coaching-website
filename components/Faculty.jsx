const faculty = [
  {
    name: "Dr. Suresh Kulkarni",
    role: "HOD – Physics & JEE",
    qualification: "PhD Physics, IIT Bombay",
    experience: "18 Years",
    achievements: ["Ex-IIT Bombay professor", "200+ JEE Advanced qualifiers", "Published 12 research papers"],
    subjects: ["Physics", "Mechanics", "Electrostatics"],
    initial: "SK",
    gradient: "from-blue-500 to-blue-700",
    marathi: "सुरेश कुलकर्णी",
  },
  {
    name: "Dr. Priya Desai",
    role: "HOD – Biology & NEET",
    qualification: "MD (AIIMS Delhi)",
    experience: "14 Years",
    achievements: ["AIIMS-trained physician turned educator", "500+ NEET qualifiers guided", "Authored 3 biology textbooks"],
    subjects: ["Botany", "Zoology", "Human Physiology"],
    initial: "PD",
    gradient: "from-green-500 to-emerald-700",
    marathi: "प्रिया देसाई",
  },
  {
    name: "Prof. Ramesh Patil",
    role: "Senior Faculty – Mathematics",
    qualification: "M.Sc Mathematics, Pune University",
    experience: "22 Years",
    achievements: ["State's best mathematics educator award", "Trained 1000+ IIT rankers", "Unique problem-solving methodology"],
    subjects: ["Calculus", "Algebra", "Coordinate Geometry"],
    initial: "RP",
    gradient: "from-purple-500 to-purple-700",
    marathi: "रमेश पाटील",
  },
  {
    name: "Ms. Anita Jadhav",
    role: "Senior Faculty – Chemistry",
    qualification: "M.Sc Chemistry, Aurangabad",
    experience: "11 Years",
    achievements: ["Organic chemistry specialist", "JEE Chemistry topper trainer", "Developed mnemonic learning system"],
    subjects: ["Organic", "Inorganic", "Physical Chemistry"],
    initial: "AJ",
    gradient: "from-orange-400 to-orange-600",
    marathi: "अनिता जाधव",
  },
  {
    name: "Mr. Sanjay Munde",
    role: "Faculty – MHT-CET & 12th",
    qualification: "B.Tech NIT Warangal",
    experience: "9 Years",
    achievements: ["MHT-CET state rank specialist", "Latur topper mentored (2023)", "Maharashtra syllabus expert"],
    subjects: ["PCM", "MHT-CET", "HSC Boards"],
    initial: "SM",
    gradient: "from-teal-500 to-teal-700",
    marathi: "संजय मुंडे",
  },
  {
    name: "Dr. Kavita Shinde",
    role: "Counsellor & Motivational Coach",
    qualification: "PhD Educational Psychology",
    experience: "16 Years",
    achievements: ["Certified Psychologist", "Stress management expert", "Helped 2000+ students perform better"],
    subjects: ["Counselling", "Study Skills", "Motivation"],
    initial: "KS",
    gradient: "from-rose-400 to-pink-600",
    marathi: "कविता शिंदे",
  },
];

export default function Faculty() {
  return (
    <section id="faculty" className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 opacity-[0.03]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="1.5" fill="#F5A623"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)"/>
        </svg>
      </div>
      <div className="absolute top-20 left-10 w-80 h-80 bg-[#F5A623]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-blue-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 bg-[#F5A623]/15 border border-[#F5A623]/20 rounded-full px-4 py-1.5 mb-4">
            <span className="text-[#F5A623] font-semibold text-sm">Meet the Team</span>
          </div>
          <h2
            className="text-4xl md:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Our Expert Faculty
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto text-lg">
            IITians, doctors, and seasoned educators who have dedicated their careers to student success.
            Every teacher at Vidyapeeth is a specialist — not a generalist.
          </p>
        </div>

        {/* Faculty Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {faculty.map((f, i) => (
            <div
              key={i}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:bg-white/8 hover:border-white/20 transition-all duration-300 group hover:-translate-y-1"
            >
              {/* Top strip */}
              <div className={`h-1.5 bg-gradient-to-r ${f.gradient}`} />

              <div className="p-6">
                {/* Avatar + Name */}
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                  >
                    <span className="text-white font-bold text-xl">{f.initial}</span>
                  </div>
                  <div>
                    <h3 className="text-white font-bold text-base">{f.name}</h3>
                    <p className="text-white/40 text-xs">{f.marathi}</p>
                    <span
                      className={`inline-block mt-1 text-xs font-semibold bg-gradient-to-r ${f.gradient} bg-clip-text text-transparent`}
                    >
                      {f.role}
                    </span>
                  </div>
                </div>

                {/* Qualification + Exp */}
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-1 bg-white/5 rounded-lg px-3 py-2">
                    <div className="text-white/40 text-xs mb-0.5">Qualification</div>
                    <div className="text-white text-xs font-medium">{f.qualification}</div>
                  </div>
                  <div className="bg-white/5 rounded-lg px-3 py-2 text-center">
                    <div className="text-white/40 text-xs mb-0.5">Experience</div>
                    <div className="text-[#F5A623] font-bold text-sm">{f.experience}</div>
                  </div>
                </div>

                {/* Subjects */}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {f.subjects.map((s) => (
                    <span
                      key={s}
                      className="text-xs bg-white/8 text-white/70 border border-white/10 px-2.5 py-1 rounded-full"
                    >
                      {s}
                    </span>
                  ))}
                </div>

                {/* Achievements */}
                <ul className="space-y-1.5">
                  {f.achievements.map((a, j) => (
                    <li key={j} className="flex items-start gap-2 text-xs text-white/55">
                      <span className={`w-1.5 h-1.5 rounded-full bg-gradient-to-br ${f.gradient} mt-1.5 flex-shrink-0`} />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-white/40 mb-4">Want to learn from these experts?</p>
          <a
            href="#enquiry"
            className="inline-flex items-center gap-2 bg-[#F5A623] text-[#0D1B2A] px-8 py-3.5 rounded-xl font-bold hover:bg-amber-400 transition-all hover:shadow-xl hover:shadow-amber-500/30"
          >
            Book a Free Demo Class
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}
