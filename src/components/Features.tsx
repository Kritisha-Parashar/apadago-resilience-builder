import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Brain, Smartphone, GamepadIcon, Globe, Zap, Shield, Users, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";

const Features = () => {
  const mainFeatures = [
    {
      icon: Brain,
      title: "AI-Powered Education Modules",
      description: "Intelligent learning systems that adapt to student pace and provide personalized disaster preparedness training.",
      gradient: "gradient-primary",
      benefits: ["Adaptive Learning", "Progress Tracking", "Intelligent Assessment"],
      link: "/ai-safety"
    },
    {
      icon: Smartphone,
      title: "Real-time Response Guidance",
      description: "Instant AI assistance during emergencies with location-aware guidance and step-by-step instructions.",
      gradient: "gradient-alert",
      benefits: ["Emergency Alerts", "GPS Integration", "Voice Commands"],
      link: "/emergency-response"
    },
    {
      icon: GamepadIcon,
      title: "Interactive Simulations",
      description: "Gamified learning experiences with VR/AR integration for immersive disaster response training.",
      gradient: "gradient-aqua",
      benefits: ["3D Simulations", "Gamification", "Scenario Testing"],
      link: "/interactive-learning"
    },
    {
      icon: Globe,
      title: "Multi-Language Support",
      description: "Accessible education in multiple regional languages to ensure inclusive disaster preparedness.",
      gradient: "gradient-primary",
      benefits: ["Regional Languages", "Cultural Sensitivity", "Universal Access"],
      link: "/multi-language"
    }
  ];

  const additionalFeatures = [
    { icon: Zap, title: "Quick Response System", description: "Instant emergency protocols" },
    { icon: Shield, title: "Safety Assessment", description: "Risk evaluation tools" },
    { icon: Users, title: "Community Integration", description: "School-wide coordination" },
    { icon: BookOpen, title: "Curriculum Integration", description: "Seamless educational flow" }
  ];

  return (
    <section id="features" className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Innovative Features
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Cutting-edge technology meets educational excellence in our comprehensive disaster preparedness platform.
          </p>
        </div>

        {/* Main Features */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
          {mainFeatures.map((feature, index) => (
            <Card 
              key={index}
              className="relative overflow-hidden group cursor-pointer transition-all duration-500 hover:scale-105"
            >
              <div className={`absolute inset-0 ${feature.gradient} opacity-5 group-hover:opacity-10 transition-opacity`} />
              <div className="relative p-8">
                <feature.icon className="h-16 w-16 text-primary mb-6 group-hover:scale-110 transition-transform duration-300" />
                <h3 className="text-2xl font-bold text-primary mb-4">{feature.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
                
                <div className="space-y-2 mb-6">
                  {feature.benefits.map((benefit, i) => (
                    <div key={i} className="flex items-center text-sm text-accent">
                      <div className="w-2 h-2 bg-accent rounded-full mr-3" />
                      {benefit}
                    </div>
                  ))}
                </div>
                
                <Link to={feature.link}>
                  <Button variant="outline" className="group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    Learn More
                  </Button>
                </Link>
              </div>
            </Card>
          ))}
        </div>

        {/* Additional Features Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {additionalFeatures.map((feature, index) => (
            <Card 
              key={index}
              className="p-6 text-center glass-card border-white/20 hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <feature.icon className="h-10 w-10 text-secondary mx-auto mb-4" />
              <h4 className="font-semibold text-primary mb-2">{feature.title}</h4>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </Card>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="glass-card p-12 rounded-3xl">
            <h3 className="text-3xl font-bold text-primary mb-4">Ready to Transform Disaster Education?</h3>
            <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join the revolution in disaster preparedness education and help create safer learning environments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/dashboard">
                <Button variant="hero" size="lg">Request Demo</Button>
              </Link>
              <Link to="/interactive-learning">
                <Button variant="aqua" size="lg">Download Brochure</Button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;