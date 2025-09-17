import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, MapPin, Github, Linkedin, Users } from "lucide-react";

const Contact = () => {
  const teamMembers = [
    {
      name: "Team Lead",
      role: "AI & System Architecture",
      avatar: "👨‍💻",
      description: "Specializing in AI-powered educational systems"
    },
    {
      name: "Frontend Developer",
      role: "UI/UX & Interactive Design",
      avatar: "👩‍🎨",
      description: "Creating intuitive disaster preparedness interfaces"
    },
    {
      name: "Backend Developer",
      role: "System Integration & APIs",
      avatar: "👨‍🔧",
      description: "Building robust emergency response systems"
    },
    {
      name: "Data Scientist",
      role: "AI Models & Analytics",
      avatar: "👩‍🔬",
      description: "Developing predictive safety algorithms"
    }
  ];

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "team@aztech.dev",
      description: "Reach out for collaborations"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+91 98765 43210",
      description: "Direct team contact"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Smart India Hackathon",
      description: "Pan-India Innovation"
    }
  ];

  return (
    <section id="contact" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Meet Team AZtech
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Passionate innovators dedicated to revolutionizing disaster preparedness education through technology.
          </p>
        </div>

        {/* Team Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {teamMembers.map((member, index) => (
            <Card 
              key={index}
              className="p-6 text-center glass-card border-white/20 hover:scale-105 transition-all duration-300 animate-fade-in group"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {member.avatar}
              </div>
              <h3 className="text-lg font-bold text-primary mb-2">{member.name}</h3>
              <div className="text-secondary font-semibold mb-3">{member.role}</div>
              <p className="text-sm text-muted-foreground mb-4">{member.description}</p>
              <div className="flex justify-center gap-3">
                <Button variant="outline" size="sm">
                  <Github className="h-4 w-4" />
                </Button>
                <Button variant="outline" size="sm">
                  <Linkedin className="h-4 w-4" />
                </Button>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Information */}
          <div>
            <h3 className="text-3xl font-bold text-primary mb-8">Get in Touch</h3>
            <div className="space-y-6 mb-8">
              {contactInfo.map((info, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="glass-card p-3 rounded-lg">
                    <info.icon className="h-6 w-6 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-primary">{info.title}</h4>
                    <p className="text-foreground font-medium">{info.value}</p>
                    <p className="text-sm text-muted-foreground">{info.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="glass-card p-8 rounded-2xl">
              <div className="flex items-center mb-4">
                <Users className="h-8 w-8 text-primary mr-3" />
                <h4 className="text-2xl font-bold text-primary">Team AZtech</h4>
              </div>
              <p className="text-muted-foreground mb-4">
                We're a passionate team of developers and innovators participating in the Smart India Hackathon, 
                focused on creating life-saving disaster preparedness solutions for educational institutions.
              </p>
              <div className="flex gap-4">
                <Button variant="aqua">
                  <Github className="h-4 w-4 mr-2" />
                  View Project
                </Button>
                <Button variant="outline">
                  <Linkedin className="h-4 w-4 mr-2" />
                  Connect
                </Button>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div>
            <h3 className="text-3xl font-bold text-primary mb-8">Send us a Message</h3>
            <Card className="p-8 glass-card border-white/20">
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">Name</label>
                    <Input placeholder="Your name" className="border-primary/20" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-primary mb-2">Email</label>
                    <Input placeholder="your.email@example.com" className="border-primary/20" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Subject</label>
                  <Input placeholder="Subject of your message" className="border-primary/20" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-primary mb-2">Message</label>
                  <Textarea 
                    placeholder="Tell us about your requirements or questions..." 
                    rows={5}
                    className="border-primary/20"
                  />
                </div>
                <Button variant="hero" size="lg" className="w-full">
                  Send Message
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;