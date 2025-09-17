import { Card } from "@/components/ui/card";
import { AlertTriangle, BookOpen, Users, Zap } from "lucide-react";

const About = () => {
  const problemPoints = [
    {
      icon: AlertTriangle,
      title: "Emergency Preparedness Gap",
      description: "Educational institutions lack comprehensive disaster preparedness training systems."
    },
    {
      icon: BookOpen,
      title: "Static Learning Methods",
      description: "Traditional safety education fails to engage students with outdated, non-interactive content."
    },
    {
      icon: Users,
      title: "Limited Response Training",
      description: "Students and staff need real-time guidance and simulation-based emergency response training."
    },
    {
      icon: Zap,
      title: "Technology Integration",
      description: "Modern AI and digital tools are underutilized in disaster preparedness education."
    }
  ];

  return (
    <section id="about" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Addressing the Challenge
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Part of the Smart India Hackathon initiative to revolutionize disaster preparedness 
            education in academic institutions across India.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {problemPoints.map((point, index) => (
            <Card 
              key={index} 
              className="p-8 glass-card border-white/20 hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <point.icon className="h-12 w-12 text-secondary mb-4" />
              <h3 className="text-xl font-semibold text-primary mb-3">{point.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{point.description}</p>
            </Card>
          ))}
        </div>

        <div className="glass-card p-12 rounded-3xl text-center">
          <h3 className="text-3xl font-bold text-primary mb-6">Why Disaster Preparedness Matters</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-secondary mb-2">85%</div>
              <p className="text-muted-foreground">of schools lack proper emergency training</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-accent mb-2">60%</div>
              <p className="text-muted-foreground">faster response with proper education</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">100+</div>
              <p className="text-muted-foreground">lives can be saved per incident</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;