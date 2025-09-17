import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, Database, Brain, Smartphone, Cloud, Shield, Zap } from "lucide-react";

const TechnicalApproach = () => {
  const architectureSteps = [
    {
      icon: Database,
      title: "Data Collection & Processing",
      description: "Real-time disaster data aggregation from multiple sources including weather APIs, seismic sensors, and emergency services.",
      technologies: ["Python", "Apache Kafka", "MongoDB", "REST APIs"],
      color: "text-primary"
    },
    {
      icon: Brain,
      title: "AI Model Development",
      description: "Machine learning models for risk assessment, personalized learning paths, and emergency response optimization.",
      technologies: ["TensorFlow", "PyTorch", "NLP", "Computer Vision"],
      color: "text-secondary"
    },
    {
      icon: Smartphone,
      title: "Mobile Application",
      description: "Cross-platform mobile app with offline capabilities, push notifications, and location-based services.",
      technologies: ["React Native", "Firebase", "GPS", "PWA"],
      color: "text-accent"
    },
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Scalable cloud deployment with high availability, load balancing, and automatic scaling capabilities.",
      technologies: ["AWS", "Docker", "Kubernetes", "CDN"],
      color: "text-primary"
    },
    {
      icon: Shield,
      title: "Security & Compliance",
      description: "End-to-end encryption, data privacy compliance, and secure authentication systems for educational institutions.",
      technologies: ["OAuth", "SSL/TLS", "GDPR", "Encryption"],
      color: "text-secondary"
    },
    {
      icon: Zap,
      title: "Real-time Analytics",
      description: "Live monitoring dashboard for administrators with predictive analytics and performance metrics.",
      technologies: ["React", "WebSockets", "D3.js", "Grafana"],
      color: "text-accent"
    }
  ];

  return (
    <section id="technology" className="py-20 px-4 bg-muted/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Technical Architecture
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            A comprehensive system architecture designed for scalability, reliability, and real-time performance 
            in critical disaster scenarios.
          </p>
        </div>

        {/* Architecture Flow */}
        <div className="relative mb-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {architectureSteps.map((step, index) => (
              <div key={index} className="relative">
                <Card className="p-8 glass-card border-white/20 hover:scale-105 transition-all duration-300 h-full group">
                  <div className={`flex items-center justify-center w-16 h-16 rounded-2xl mb-6 mx-auto bg-gradient-to-br from-primary/20 to-secondary/20 group-hover:scale-110 transition-transform duration-300`}>
                    <step.icon className={`h-8 w-8 ${step.color}`} />
                  </div>
                  
                  <h3 className="text-xl font-bold text-primary mb-4 text-center">{step.title}</h3>
                  <p className="text-muted-foreground mb-6 text-center leading-relaxed">{step.description}</p>
                  
                  <div className="space-y-2">
                    <h4 className="text-sm font-semibold text-secondary mb-3">Technologies:</h4>
                    <div className="flex flex-wrap gap-2">
                      {step.technologies.map((tech, i) => (
                        <span 
                          key={i}
                          className="px-3 py-1 text-xs bg-primary/10 text-primary rounded-full border border-primary/20"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </Card>
                
                {/* Arrow connector for larger screens */}
                {index < architectureSteps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                    <ArrowRight className="h-8 w-8 text-primary/40" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* System Flow Diagram */}
        <div className="glass-card p-12 rounded-3xl mb-12">
          <h3 className="text-3xl font-bold text-primary mb-8 text-center">System Data Flow</h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
                <Database className="h-10 w-10 text-white" />
              </div>
              <p className="text-sm font-semibold text-primary">Data Sources</p>
            </div>
            <ArrowRight className="h-8 w-8 text-primary mx-auto hidden md:block" />
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-alert rounded-full flex items-center justify-center mx-auto mb-4">
                <Brain className="h-10 w-10 text-white" />
              </div>
              <p className="text-sm font-semibold text-primary">AI Processing</p>
            </div>
            <ArrowRight className="h-8 w-8 text-primary mx-auto hidden md:block" />
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-aqua rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="h-10 w-10 text-white" />
              </div>
              <p className="text-sm font-semibold text-primary">User Interface</p>
            </div>
          </div>
        </div>

        {/* Implementation Timeline */}
        <div className="text-center">
          <h3 className="text-3xl font-bold text-primary mb-8">Implementation Phases</h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { phase: "Phase 1", title: "Core AI Development", duration: "3 months" },
              { phase: "Phase 2", title: "Mobile App Development", duration: "2 months" },
              { phase: "Phase 3", title: "Pilot Testing", duration: "2 months" },
              { phase: "Phase 4", title: "Scale & Deploy", duration: "1 month" }
            ].map((phase, index) => (
              <Card 
                key={index}
                className="p-6 glass-card border-white/20 text-center hover:scale-105 transition-all duration-300"
              >
                <div className="text-2xl font-bold text-secondary mb-2">{phase.phase}</div>
                <h4 className="font-semibold text-primary mb-2">{phase.title}</h4>
                <p className="text-sm text-muted-foreground">{phase.duration}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechnicalApproach;