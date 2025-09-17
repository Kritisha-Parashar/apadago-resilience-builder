import { Button } from "@/components/ui/button";
import { ArrowRight, Shield, BookOpen, Users } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-image.jpg";

const FloatingParticles = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary/30 rounded-full animate-particles"
          style={{
            left: `${20 + i * 15}%`,
            animationDelay: `${i * 0.5}s`,
            animationDuration: `${3 + i * 0.5}s`,
          }}
        />
      ))}
    </div>
  );
};

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Disaster preparedness education"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 gradient-hero opacity-80" />
      </div>

      {/* Floating particles animation */}
      <FloatingParticles />

      {/* Content */}
      <div className="relative z-10 text-center text-white px-4 max-w-6xl mx-auto">
        <div className="animate-slide-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            <span className="block">ApadaGO</span>
            <span className="block text-3xl md:text-4xl text-aqua-light font-medium mt-2">
              Smart Disaster Preparedness for Schools & Colleges
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl mb-8 max-w-4xl mx-auto text-white/90 leading-relaxed">
            An AI-powered education and response system to build resilience and save lives through 
            interactive learning and real-time guidance.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Link to="/dashboard">
              <Button variant="hero" size="lg" className="text-lg px-8 py-4">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/ai-safety">
              <Button variant="glass" size="lg" className="text-lg px-8 py-4">
                Learn More
              </Button>
            </Link>
          </div>

          {/* Feature highlights */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <Link to="/ai-safety" className="glass-card p-6 rounded-2xl animate-float hover:scale-105 transition-all duration-300" style={{ animationDelay: '0s' }}>
              <Shield className="h-8 w-8 text-aqua-light mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">AI-Powered Safety</h3>
              <p className="text-white/80">Real-time guidance for emergency situations</p>
            </Link>
            <Link to="/interactive-learning" className="glass-card p-6 rounded-2xl animate-float hover:scale-105 transition-all duration-300" style={{ animationDelay: '0.2s' }}>
              <BookOpen className="h-8 w-8 text-aqua-light mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Interactive Learning</h3>
              <p className="text-white/80">Gamified modules for better engagement</p>
            </Link>
            <Link to="/multi-language" className="glass-card p-6 rounded-2xl animate-float hover:scale-105 transition-all duration-300" style={{ animationDelay: '0.4s' }}>
              <Users className="h-8 w-8 text-aqua-light mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">Multi-Language</h3>
              <p className="text-white/80">Accessible education for all students</p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;