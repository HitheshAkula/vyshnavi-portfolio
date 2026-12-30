import { Preloader } from "@/components/Preloader";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Identities } from "@/components/Identities";
import { About } from "@/components/About";
import { Education } from "@/components/Education";
import { Technology } from "@/components/Technology";
import { KuchipudiExperience } from "@/components/KuchipudiExperience";
import { ArtPortfolio } from "@/components/ArtPortfolio";
import { Achievements } from "@/components/Achievements";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Navbar />
      <main id="main-content">
        <Hero />
        <Identities />
        <About />
        <Education />
        <Technology />
        <KuchipudiExperience />
        <ArtPortfolio />
        <Achievements />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
