import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";
import { 
  Shield, 
  Brain, 
  CheckCircle, 
  Play,
  ArrowRight,
  AlertTriangle,
  Lightbulb,
  Target,
  Award
} from "lucide-react";

const AiSafety = () => {
  const [currentLevel, setCurrentLevel] = useState(1);
  const [completedLevels, setCompletedLevels] = useState([]);

  const levels = [
    {
      id: 1,
      title: "AI Basics in Safety",
      description: "Learn how AI can predict and prevent disasters",
      difficulty: "Beginner",
      duration: "5 min",
      points: 100,
      scenarios: 3,
      completed: true
    },
    {
      id: 2,
      title: "Emergency Detection",
      description: "AI systems for early disaster warning",
      difficulty: "Beginner", 
      duration: "8 min",
      points: 150,
      scenarios: 4,
      completed: true
    },
    {
      id: 3,
      title: "Response Optimization",
      description: "AI-powered emergency response strategies",
      difficulty: "Intermediate",
      duration: "12 min", 
      points: 200,
      scenarios: 5,
      completed: false
    },
    {
      id: 4,
      title: "Predictive Analytics",
      description: "Using AI to predict disaster patterns",
      difficulty: "Advanced",
      duration: "15 min",
      points: 300,
      scenarios: 6,
      completed: false
    }
  ];

  const aiFeatures = [
    {
      icon: Brain,
      title: "Smart Learning",
      description: "AI adapts to your learning pace and style"
    },
    {
      icon: AlertTriangle,
      title: "Risk Assessment",
      description: "Real-time evaluation of safety conditions"
    },
    {
      icon: Target,
      title: "Precision Guidance",
      description: "Accurate, location-specific safety instructions"
    },
    {
      icon: Lightbulb,
      title: "Intelligent Insights",
      description: "Learn from AI-analyzed disaster scenarios"
    }
  ];

  const handleStartLevel = (levelId) => {
    setCurrentLevel(levelId);
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="flex justify-center mb-4">
            <Shield className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            AI-Powered Safety
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master disaster safety with artificial intelligence guidance and personalized learning experiences
          </p>
        </div>

        {/* Progress Overview */}
        <Card className="p-8 mb-12 glass-card">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <h3 className="text-2xl font-bold text-primary">65%</h3>
              <p className="text-muted-foreground">Course Progress</p>
              <Progress value={65} className="mt-2" />
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-secondary">2/4</h3>
              <p className="text-muted-foreground">Levels Completed</p>
            </div>
            <div className="text-center">
              <h3 className="text-2xl font-bold text-accent">450</h3>
              <p className="text-muted-foreground">Points Earned</p>
            </div>
          </div>
        </Card>

        {/* AI Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8 text-center">AI Safety Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {aiFeatures.map((feature, index) => (
              <Card key={index} className="p-6 text-center glass-card hover:scale-105 transition-all duration-300 animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <feature.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                <h3 className="font-bold text-primary mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>

        {/* Learning Levels */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Learning Levels</h2>
          <div className="space-y-6">
            {levels.map((level, index) => (
              <Card key={level.id} className={`p-6 glass-card transition-all duration-300 ${
                level.completed ? 'border-primary/50 bg-primary/5' : 'hover:scale-102'
              }`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-start gap-6 flex-1">
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                      level.completed 
                        ? 'bg-primary text-white' 
                        : currentLevel === level.id 
                        ? 'bg-secondary text-white'
                        : 'bg-muted text-muted-foreground'
                    }`}>
                      {level.completed ? (
                        <CheckCircle className="h-6 w-6" />
                      ) : (
                        <span className="font-bold">{level.id}</span>
                      )}
                    </div>
                    
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-primary">{level.title}</h3>
                        <Badge variant={level.completed ? "default" : "outline"}>
                          {level.difficulty}
                        </Badge>
                        {level.completed && <Award className="h-5 w-5 text-accent" />}
                      </div>
                      
                      <p className="text-muted-foreground mb-3">{level.description}</p>
                      
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <span>🕒 {level.duration}</span>
                        <span>⭐ {level.points} points</span>
                        <span>🎯 {level.scenarios} scenarios</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex gap-2">
                    {level.completed ? (
                      <Button variant="outline" size="sm">
                        <CheckCircle className="h-4 w-4 mr-2" />
                        Completed
                      </Button>
                    ) : currentLevel === level.id ? (
                      <Button 
                        variant="hero" 
                        size="sm"
                        onClick={() => handleStartLevel(level.id)}
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Continue
                      </Button>
                    ) : (
                      <Button 
                        variant="glass" 
                        size="sm"
                        onClick={() => handleStartLevel(level.id)}
                        disabled={index > 0 && !levels[index - 1].completed}
                      >
                        <Play className="h-4 w-4 mr-2" />
                        Start
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Interactive Demo */}
        <Card className="p-8 mb-12 glass-card">
          <div className="text-center">
            <Brain className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-4">Try AI Safety Assistant</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Experience our AI-powered safety guidance system. Ask questions about emergency scenarios and get intelligent, personalized responses.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                <Play className="h-5 w-5 mr-2" />
                Start AI Demo
              </Button>
              <Button variant="aqua" size="lg">
                View Examples
              </Button>
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/dashboard">
            <Button variant="glass" size="lg">
              ← Back to Dashboard
            </Button>
          </Link>
          <Link to="/interactive-learning">
            <Button variant="hero" size="lg">
              Next: Interactive Learning
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default AiSafety;