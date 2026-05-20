# 🎓 Vidyapeeth Academy – Coaching Institute Website

A professional, full-featured coaching institute website built with **Next.js 14**, **Tailwind CSS**, and modern UI design principles — tailored for the Latur, Maharashtra coaching market.

---

## ✨ Features

- **Hero Section** — Bold full-screen hero with animated result cards & social proof
- **Stats Counter** — Animated counters for students enrolled, selection rate, years of experience
- **Courses Section** — 6 course cards (JEE, NEET, MHT-CET, Foundation, Dropper, HSC) with filters, expandable highlights
- **Faculty Section** — 6 faculty profiles with qualifications, experience, subjects, achievements
- **Fee Structure** — Pricing cards with annual/EMI toggle + Scholarship programs section
- **Success Stories** — Interactive testimonials with toppers' ranks, colleges, quotes
- **Enquiry Form** — Full form with validation, loading state, and success confirmation
- **Footer** — Complete footer with links, contact info, WhatsApp CTA

---

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
npm start
```

---

## 📁 Project Structure

```
coaching-website/
├── app/
│   ├── globals.css        # Global styles, custom animations
│   ├── layout.js          # Root layout with metadata & fonts
│   └── page.js            # Main page (assembles all sections)
├── components/
│   ├── Navbar.jsx         # Sticky navbar with mobile menu
│   ├── Hero.jsx           # Full-screen hero section
│   ├── Stats.jsx          # Animated stats counter
│   ├── Courses.jsx        # Course cards with filters
│   ├── Faculty.jsx        # Faculty profiles grid
│   ├── Fees.jsx           # Fee structure with EMI toggle
│   ├── SuccessStories.jsx # Interactive testimonials
│   ├── EnquiryForm.jsx    # Contact/enquiry form
│   └── Footer.jsx         # Site footer
├── package.json
├── tailwind.config.js
├── next.config.js
└── postcss.config.js
```

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary (Navy) | `#0D1B2A` |
| Accent (Saffron) | `#F5A623` |
| Background | `#FDF8F0` (cream) |
| Text | `#2C2C2C` |
| Display Font | Playfair Display (serif) |
| Body Font | DM Sans |

---

## 🔧 Customisation Guide

### 1. Institute Name & Branding
Search and replace `Vidyapeeth Academy` with your institute's name across all components.

### 2. Contact Details
Update phone, email, and address in:
- `components/EnquiryForm.jsx` (contact info section)
- `components/Footer.jsx`

### 3. Course Details & Fees
Edit the `feeStructure` and `courses` arrays in:
- `components/Courses.jsx`
- `components/Fees.jsx`

### 4. Faculty Profiles
Update the `faculty` array in `components/Faculty.jsx` with real faculty data.

### 5. Success Stories
Update the `toppers` array in `components/SuccessStories.jsx` with real results.

### 6. Form Backend
The enquiry form in `components/EnquiryForm.jsx` has a simulated submit. Connect it to:
- **Formspree** (easy) — `https://formspree.io`
- **EmailJS** — for email notifications
- **Your own API** — replace the `setTimeout` in `handleSubmit`

### 7. WhatsApp Integration
Replace `9194222XXXXX` with your WhatsApp Business number throughout.

---

## 📱 Responsive Design

Fully responsive across:
- Mobile (320px+)
- Tablet (768px+)
- Desktop (1280px+)

---

## 🌐 Deployment

### Vercel (Recommended — Free)
```bash
npm install -g vercel
vercel
```

### Netlify
Build command: `npm run build`
Publish directory: `.next`

---

## 📞 Target Market Context

This website is designed for **Latur, Osmanabad, Nanded & Marathwada region** — one of Maharashtra's most competitive coaching markets, driven by:
- High demand for JEE/NEET preparation
- Large student base from semi-urban & rural areas
- Strong competitive culture, especially post-2013 earthquake recovery
- Growing aspirations for engineering & medical seats

Key differentiators baked into the design:
- Marathi language support indicators
- Local exam focus (MHT-CET)
- Scholarship emphasis (EBC/SC/ST/OBC-friendly)
- WhatsApp-first communication

---

*Built with ❤️ for Maharashtra's brightest future engineers and doctors.*
