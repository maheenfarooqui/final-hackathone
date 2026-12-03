import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import Hero from "./Hero";
import Features from "./Features";
import Steps from "./Steps";
import ContactSection from "./ContactSection";

export default function LandingPage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Steps />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
