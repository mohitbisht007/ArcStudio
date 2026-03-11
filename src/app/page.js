import Image from "next/image";
import Navbar from "./components/NavBar";
import Hero from "./components/Hero";
import LandingPage from "./components/LandingPage";
import { Services } from "./components/Services";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { VisualizationHighlight } from "./components/VisualizationHighlights";
import { Process } from "./components/Process";
import { WhyChooseUs } from "./components/WhyChooseUs";
import { CitiesServed } from "./components/CitiesServed";
import { Testimonials } from "./components/Testimonials";
import { FinalCTA } from "./components/FinalCTA";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div className="">
      <main className="">
        <LandingPage />
        <Services />
        <FeaturedProjects />
        <VisualizationHighlight />
        <Process />
        <WhyChooseUs />
        <CitiesServed />
        <Testimonials />
        <FinalCTA />
        <Footer />
      </main>
    </div>
  );
}
