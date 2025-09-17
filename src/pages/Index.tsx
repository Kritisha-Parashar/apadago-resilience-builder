import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Features from "@/components/Features";
import TechnicalApproach from "@/components/TechnicalApproach";
import Impact from "@/components/Impact";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Features />
        <TechnicalApproach />
        <Impact />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
