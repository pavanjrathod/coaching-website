import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import Courses from "@/components/Courses";
import Faculty from "@/components/Faculty";
import Fees from "@/components/Fees";
import SuccessStories from "@/components/SuccessStories";
import EnquiryForm from "@/components/EnquiryForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Stats />
      <Courses />
      <Faculty />
      <Fees />
      <SuccessStories />
      <EnquiryForm />
      <Footer />
    </main>
  );
}
