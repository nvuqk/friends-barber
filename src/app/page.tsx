import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Services from "@/components/sections/Services";
import Gallery from "@/components/sections/Gallery";
import Hours from "@/components/sections/Hours";
import Contact from "@/components/sections/Contact";
import Marquee from "@/components/ui/Marquee";
import { MARQUEE_ITEMS } from "@/lib/constants";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Marquee
          items={MARQUEE_ITEMS}
          className="bg-laiton-500 text-charbon-900 py-3"
        />
        <About />
        <Services />
        <Gallery />
        <Hours />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
