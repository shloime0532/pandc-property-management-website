import Nav from "./components/Nav";
import Hero from "./components/Hero";
import TrustBar from "./components/TrustBar";
import Services from "./components/Services";
import HowItWorks from "./components/HowItWorks";
import WhyPC from "./components/WhyPC";
import Testimonials from "./components/Testimonials";
import Coverage from "./components/Coverage";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <TrustBar />
      <Services />
      <HowItWorks />
      <WhyPC />
      <Testimonials />
      <Coverage />
      <Contact />
      <Footer />
    </main>
  );
}
