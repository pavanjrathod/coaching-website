"use client";
import { useState } from "react";

const courses = [
  "JEE Main & Advanced (2-Year)",
  "NEET UG (2-Year)",
  "MHT-CET",
  "Foundation (8th–10th)",
  "Dropper / Repeater Batch",
  "11th & 12th Science (HSC)",
];

const classes = ["8th", "9th", "10th", "11th", "12th", "Dropper/Repeater"];

export default function EnquiryForm() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: "",
    studentClass: "",
    city: "",
    medium: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1500));
    setLoading(false);
    setSubmitted(true);
  };

  return (
    <section id="enquiry" className="py-24 bg-[#0D1B2A] relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 opacity-[0.025]">
        <svg width="100%" height="100%">
          <defs>
            <pattern id="hex" width="56" height="100" patternUnits="userSpaceOnUse">
              <polygon points="28,0 56,14 56,86 28,100 0,86 0,14" fill="none" stroke="#F5A623" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#hex)"/>
        </svg>
      </div>
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#F5A623]/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-blue-500/8 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left info column */}
          <div>
            <div className="inline-flex items-center gap-2 bg-[#F5A623]/15 border border-[#F5A623]/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-[#F5A623] font-semibold text-sm">Get in Touch</span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-bold text-white mb-6"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Start Your Journey to
              <span className="block text-[#F5A623]">Success Today</span>
            </h2>
            <p className="text-white/55 text-lg leading-relaxed mb-8">
              Fill in the form and our counsellor will call you within 24 hours to guide you through the best
              course, batch timings, and scholarship options — completely free.
            </p>

            {/* Contact info */}
            <div className="space-y-4 mb-8">
              {[
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  ),
                  label: "Phone",
                  value: "+91 94222 XXXXX",
                  sub: "Mon–Sat, 8 AM – 8 PM",
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  ),
                  label: "Email",
                  value: "info@vidyapeethacademy.com",
                  sub: "Replies within 4 hours",
                },
                {
                  icon: (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  ),
                  label: "Address",
                  value: "Station Road, Latur – 413 512",
                  sub: "Maharashtra, India",
                },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-4 bg-white/5 border border-white/10 rounded-xl p-4">
                  <div className="w-10 h-10 bg-[#F5A623]/20 rounded-lg flex items-center justify-center text-[#F5A623] flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <div className="text-white/40 text-xs mb-0.5">{item.label}</div>
                    <div className="text-white font-semibold text-sm">{item.value}</div>
                    <div className="text-white/40 text-xs">{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Demo class badge */}
            <div className="bg-[#F5A623]/15 border border-[#F5A623]/30 rounded-2xl p-5">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-2xl">🎁</span>
                <h4 className="text-[#F5A623] font-bold text-base">Free Demo Class Offer</h4>
              </div>
              <p className="text-white/60 text-sm">
                All new enquiries get a <strong className="text-white">FREE demo class</strong> with our senior faculty before enrollment. No obligations whatsoever.
              </p>
            </div>
          </div>

          {/* Right — Form */}
          <div>
            {submitted ? (
              <div className="bg-white/5 border border-[#F5A623]/30 rounded-3xl p-10 text-center">
                <div className="text-6xl mb-4">🎉</div>
                <h3 className="text-white text-2xl font-bold mb-3" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Enquiry Received!
                </h3>
                <p className="text-white/60 mb-6">
                  Our counsellor will call you within <strong className="text-[#F5A623]">24 hours</strong> to guide you on courses and scholarship options.
                </p>
                <div className="bg-[#F5A623]/10 border border-[#F5A623]/20 rounded-xl p-4 mb-6">
                  <p className="text-[#F5A623] text-sm font-semibold">
                    📞 Can't wait? Call us directly: +91 94222 XXXXX
                  </p>
                </div>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name:"",phone:"",email:"",course:"",studentClass:"",city:"",medium:"",message:"" }); }}
                  className="text-white/50 text-sm hover:text-white transition-colors"
                >
                  Submit another enquiry
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 space-y-5"
              >
                <h3 className="text-white text-xl font-bold mb-1" style={{ fontFamily: "'Playfair Display', serif" }}>
                  Free Counselling Enquiry
                </h3>
                <p className="text-white/40 text-sm mb-5">All fields marked * are required</p>

                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-white/60 text-xs mb-1.5">Student's Full Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Rahul Sharma"
                      className="form-input w-full bg-white/8 border border-white/15 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm transition-all"
                    />
                  </div>
                  <div className="col-span-2 md:col-span-1">
                    <label className="block text-white/60 text-xs mb-1.5">Phone Number *</label>
                    <input
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      required
                      type="tel"
                      placeholder="+91 98XXXXXXXX"
                      className="form-input w-full bg-white/8 border border-white/15 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm transition-all"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-1.5">Email Address</label>
                  <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    type="email"
                    placeholder="student@email.com"
                    className="form-input w-full bg-white/8 border border-white/15 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5">Course Interested In *</label>
                    <select
                      name="course"
                      value={form.course}
                      onChange={handleChange}
                      required
                      className="form-input w-full bg-[#0D1B2A] border border-white/15 text-white rounded-xl px-4 py-3 text-sm transition-all appearance-none"
                    >
                      <option value="">Select course...</option>
                      {courses.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5">Current Class *</label>
                    <select
                      name="studentClass"
                      value={form.studentClass}
                      onChange={handleChange}
                      required
                      className="form-input w-full bg-[#0D1B2A] border border-white/15 text-white rounded-xl px-4 py-3 text-sm transition-all appearance-none"
                    >
                      <option value="">Select class...</option>
                      {classes.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5">City / Town</label>
                    <input
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Latur"
                      className="form-input w-full bg-white/8 border border-white/15 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-white/60 text-xs mb-1.5">Preferred Medium</label>
                    <select
                      name="medium"
                      value={form.medium}
                      onChange={handleChange}
                      className="form-input w-full bg-[#0D1B2A] border border-white/15 text-white rounded-xl px-4 py-3 text-sm transition-all appearance-none"
                    >
                      <option value="">Select medium...</option>
                      <option value="English">English</option>
                      <option value="Marathi">Marathi</option>
                      <option value="Bilingual">Bilingual</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-white/60 text-xs mb-1.5">Message / Specific Questions</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={3}
                    placeholder="Any specific questions about courses, batch timings, scholarships..."
                    className="form-input w-full bg-white/8 border border-white/15 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#F5A623] text-[#0D1B2A] py-4 rounded-xl font-bold text-base hover:bg-amber-400 transition-all hover:shadow-xl hover:shadow-amber-500/30 disabled:opacity-70 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                      </svg>
                      Sending Enquiry...
                    </>
                  ) : (
                    <>
                      📩 Submit Enquiry – Free Counselling
                    </>
                  )}
                </button>

                <p className="text-white/30 text-xs text-center">
                  🔒 Your details are 100% safe and will never be shared with third parties.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
