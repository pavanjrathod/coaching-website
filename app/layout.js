import "./globals.css";

export const metadata = {
  title: "Vidyapeeth Academy | Premier Coaching Institute in Latur",
  description:
    "Latur's most trusted coaching institute for JEE, NEET, MHT-CET, 11th & 12th Science. Expert faculty, proven results, and personalised guidance for every student.",
  keywords: "coaching latur, JEE coaching latur, NEET coaching latur, MHT-CET coaching maharashtra, tuition centre latur",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,600;0,700;0,900;1,400;1,700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600;9..40,700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
