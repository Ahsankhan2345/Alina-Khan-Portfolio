import Hero from "../components/Hero";
import About from "../components/About";
import Services from "../components/Services";
import Testimonials from "../components/Testimonials";
import Pricing from "../components/Pricing";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <div className="relative z-10 w-full overflow-x-hidden bg-white">
      <Hero />
      <About />
      <Services />
      <Testimonials />
      <Pricing />
      <Contact />
    </div>
  );
}
