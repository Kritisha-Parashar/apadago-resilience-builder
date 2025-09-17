import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell } from "recharts";
import { TrendingUp, Users, School, Shield, Globe, BookOpen, Zap, Heart } from "lucide-react";

const Impact = () => {
  const reachData = [
    { name: "Year 1", schools: 100, students: 25000, teachers: 2500 },
    { name: "Year 2", schools: 300, students: 75000, teachers: 7500 },
    { name: "Year 3", schools: 600, students: 150000, teachers: 15000 },
    { name: "Year 4", schools: 1000, students: 250000, teachers: 25000 },
    { name: "Year 5", schools: 1500, students: 375000, teachers: 37500 }
  ];

  const adoptionData = [
    { name: "Urban Schools", value: 65, color: "hsl(var(--primary))" },
    { name: "Rural Schools", value: 25, color: "hsl(var(--secondary))" },
    { name: "Private Institutions", value: 10, color: "hsl(var(--accent))" }
  ];

  const benefitCategories = [
    {
      icon: Heart,
      title: "Social Impact",
      benefits: [
        "Reduced casualties in emergency situations by up to 70%",
        "Increased community disaster awareness and preparedness",
        "Enhanced coordination between schools and emergency services",
        "Improved mental health through reduced disaster anxiety"
      ],
      color: "text-secondary"
    },
    {
      icon: BookOpen,
      title: "Educational Benefits",
      benefits: [
        "Interactive learning increases retention by 85%",
        "Gamified modules boost student engagement",
        "Multi-language support ensures inclusive education",
        "Integration with existing curriculum frameworks"
      ],
      color: "text-primary"
    },
    {
      icon: Globe,
      title: "Environmental Impact",
      benefits: [
        "Promotes sustainable disaster management practices",
        "Reduces paper-based training materials",
        "Encourages eco-friendly emergency preparedness",
        "Digital-first approach minimizes carbon footprint"
      ],
      color: "text-accent"
    }
  ];

  const keyMetrics = [
    { icon: School, value: "1,500+", label: "Target Schools", description: "Across India by Year 5" },
    { icon: Users, value: "375K+", label: "Students Trained", description: "Direct beneficiaries" },
    { icon: Shield, value: "70%", label: "Response Time", description: "Improvement in emergencies" },
    { icon: TrendingUp, value: "85%", label: "Learning Retention", description: "Through gamification" }
  ];

  return (
    <section id="impact" className="py-20 px-4 bg-background">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
            Projected Impact & Benefits
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Measurable outcomes that demonstrate the transformative potential of ApadaGO 
            in creating safer educational environments across India.
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {keyMetrics.map((metric, index) => (
            <Card 
              key={index}
              className="p-6 text-center glass-card border-white/20 hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <metric.icon className="h-12 w-12 text-primary mx-auto mb-4" />
              <div className="text-3xl font-bold text-secondary mb-2">{metric.value}</div>
              <h4 className="font-semibold text-primary mb-1">{metric.label}</h4>
              <p className="text-xs text-muted-foreground">{metric.description}</p>
            </Card>
          ))}
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Reach & Scale Chart */}
          <Card className="p-8 glass-card border-white/20">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">Projected Reach & Scale</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={reachData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
                <YAxis stroke="hsl(var(--muted-foreground))" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: "hsl(var(--card))", 
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px"
                  }} 
                />
                <Bar dataKey="schools" fill="hsl(var(--primary))" name="Schools" />
                <Bar dataKey="students" fill="hsl(var(--secondary))" name="Students" />
              </BarChart>
            </ResponsiveContainer>
          </Card>

          {/* Adoption Distribution */}
          <Card className="p-8 glass-card border-white/20">
            <h3 className="text-2xl font-bold text-primary mb-6 text-center">Target Adoption Distribution</h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={adoptionData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, value }) => `${name}: ${value}%`}
                >
                  {adoptionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Card>
        </div>

        {/* Benefits Categories */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          {benefitCategories.map((category, index) => (
            <Card 
              key={index}
              className="p-8 glass-card border-white/20 hover:scale-105 transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <category.icon className={`h-12 w-12 ${category.color} mb-6`} />
              <h3 className="text-xl font-bold text-primary mb-6">{category.title}</h3>
              <ul className="space-y-3">
                {category.benefits.map((benefit, i) => (
                  <li key={i} className="flex items-start text-sm text-muted-foreground">
                    <div className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0" />
                    {benefit}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* Viability & Scalability */}
        <div className="glass-card p-12 rounded-3xl text-center">
          <h3 className="text-3xl font-bold text-primary mb-8">Viability & Scalability Assessment</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <Zap className="h-12 w-12 text-secondary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-primary mb-3">Technical Feasibility</h4>
              <p className="text-muted-foreground text-sm">
                Proven technologies with cloud-native architecture ensure 99.9% uptime and seamless scaling 
                across thousands of institutions.
              </p>
            </div>
            <div>
              <Users className="h-12 w-12 text-accent mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-primary mb-3">Market Readiness</h4>
              <p className="text-muted-foreground text-sm">
                Government initiatives like Digital India and National Education Policy 2020 create favorable 
                market conditions for adoption.
              </p>
            </div>
            <div>
              <TrendingUp className="h-12 w-12 text-primary mx-auto mb-4" />
              <h4 className="text-xl font-semibold text-primary mb-3">Financial Sustainability</h4>
              <p className="text-muted-foreground text-sm">
                Freemium model with government partnerships and international funding ensures long-term 
                sustainability and growth.
              </p>
            </div>
          </div>
          
          <div className="mt-12">
            <Button variant="hero" size="lg" className="mr-4">
              View Detailed Report
            </Button>
            <Button variant="aqua" size="lg">
              Request Partnership
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Impact;