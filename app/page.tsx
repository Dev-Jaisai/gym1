import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import HeroSlider from "@/components/HeroSlider";
import AboutSection from "@/components/AboutSection";
import TrainingTools from "@/components/TrainingTools";
import ProgramGrid from "@/components/ProgramGrid";
import ScrollMarquee from "@/components/ScrollMarquee";
import ContactSection from "@/components/ContactSection";

export default function Home() {
  return (
    <SmoothScroll>
      <main className="relative min-h-screen bg-gymBlack text-white overflow-hidden selection:bg-red-600 selection:text-white">
        <Navbar />
        <div id="home">
          <HeroSlider />
        </div>
        <div id="about">
          <AboutSection />
        </div>
        <div id="gallery">
          <TrainingTools />
          <ProgramGrid />
        </div>
        {/* Marquee works well as a separator */}
        <ScrollMarquee />
        <div id="contact">
          <ContactSection />
        </div>
      </main>
    </SmoothScroll>
  );
}
