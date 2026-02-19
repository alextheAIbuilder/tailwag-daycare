import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Webcam from "@/components/Webcam";
import Schedule from "@/components/Schedule";
import Gallery from "@/components/Gallery";
import Staff from "@/components/Staff";
import Safety from "@/components/Safety";
import Pricing from "@/components/Pricing";
import Reviews from "@/components/Reviews";
import EnrollForm from "@/components/EnrollForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Webcam />
      <Schedule />
      <Gallery />
      <Staff />
      <Safety />
      <Pricing />
      <Reviews />
      <EnrollForm />
      <Footer />
    </main>
  );
}
