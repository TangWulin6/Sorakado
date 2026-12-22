import { About } from "@/components/About";
import { BackToTop } from "@/components/BackToTop";
import { Character } from "@/components/Character";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { Friends } from "@/components/Friends";
import { Gallery } from "@/components/Gallery";
import { Hero } from "@/components/Hero";
import { Moments } from "@/components/Moments";
import { Navbar } from "@/components/Navbar";
import { Projects } from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Character />
        <Gallery />
        <Moments />
        <Projects />
        <Friends />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
