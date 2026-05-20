const quickLinks = [
  { label: "JEE Coaching", href: "#courses" },
  { label: "NEET Coaching", href: "#courses" },
  { label: "MHT-CET", href: "#courses" },
  { label: "Foundation Batch", href: "#courses" },
  { label: "Dropper Batch", href: "#courses" },
  { label: "Fee Structure", href: "#fees" },
];

const resources = [
  { label: "Free Study Material", href: "#" },
  { label: "Previous Year Papers", href: "#" },
  { label: "Online Test Series", href: "#" },
  { label: "Scholarship Info", href: "#fees" },
  { label: "Results & Toppers", href: "#results" },
  { label: "Faculty Profiles", href: "#faculty" },
];

export default function Footer() {
  return (
    <footer className="bg-[#080f18] text-white">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 py-14 grid md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Brand */}
        <div className="lg:col-span-1">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-10 h-10 bg-[#F5A623] rounded-lg flex items-center justify-center">
              <span className="text-[#0D1B2A] font-bold text-xl" style={{ fontFamily: "'Playfair Display', serif" }}>
                V
              </span>
            </div>
            <div>
              <div className="font-bold text-lg" style={{ fontFamily: "'Playfair Display', serif" }}>
                Vidyapeeth
              </div>
              <div className="text-[#F5A623] text-xs tracking-widest">ACADEMY</div>
            </div>
          </div>
          <p className="text-white/45 text-sm leading-relaxed mb-5">
            Latur's most trusted coaching institute for JEE, NEET & MHT-CET. Shaping Maharashtra's future engineers and doctors since 2009.
          </p>
          <div className="flex gap-3">
            {[
              { label: "FB", href: "#" },
              { label: "YT", href: "#" },
              { label: "IG", href: "#" },
              { label: "WA", href: "#" },
            ].map((s) => (
              <a
                key={s.label}
                href={s.href}
                className="w-9 h-9 bg-white/8 hover:bg-[#F5A623] hover:text-[#0D1B2A] rounded-lg flex items-center justify-center text-xs font-bold text-white/60 transition-all"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Our Courses</h4>
          <ul className="space-y-2.5">
            {quickLinks.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-white/45 text-sm hover:text-[#F5A623] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F5A623]/50">→</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Resources</h4>
          <ul className="space-y-2.5">
            {resources.map((l) => (
              <li key={l.label}>
                <a
                  href={l.href}
                  className="text-white/45 text-sm hover:text-[#F5A623] transition-colors flex items-center gap-2"
                >
                  <span className="text-[#F5A623]/50">→</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-white font-bold mb-5 text-sm uppercase tracking-widest">Contact Us</h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-sm text-white/45">
              <span className="text-[#F5A623] text-base mt-0.5">📍</span>
              <span>Station Road, Near Civil Hospital,<br/>Latur – 413 512, Maharashtra</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/45">
              <span className="text-[#F5A623] text-base">📞</span>
              <a href="tel:+9194222XXXXX" className="hover:text-white transition-colors">+91 94222 XXXXX</a>
            </li>
            <li className="flex items-center gap-3 text-sm text-white/45">
              <span className="text-[#F5A623] text-base">✉️</span>
              <a href="mailto:info@vidyapeethacademy.com" className="hover:text-white transition-colors">
                info@vidyapeethacademy.com
              </a>
            </li>
            <li className="flex items-start gap-3 text-sm text-white/45">
              <span className="text-[#F5A623] text-base">🕐</span>
              <span>Mon–Sat: 8 AM – 8 PM<br/>Sun: 10 AM – 2 PM (Enquiry only)</span>
            </li>
          </ul>

          <div className="mt-6 bg-[#F5A623]/10 border border-[#F5A623]/20 rounded-xl p-4">
            <p className="text-[#F5A623] text-xs font-semibold mb-1">WhatsApp Helpline</p>
            <a
              href="https://wa.me/9194222XXXXX"
              className="text-white text-sm font-bold hover:text-[#F5A623] transition-colors"
            >
              💬 Message us on WhatsApp →
            </a>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/8 py-5 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-white/30 text-xs">
          <span>© {new Date().getFullYear()} Vidyapeeth Academy, Latur. All rights reserved.</span>
          <div className="flex items-center gap-1">
            <span>विद्या हे परमं धन — Knowledge is the Greatest Wealth</span>
          </div>
          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
