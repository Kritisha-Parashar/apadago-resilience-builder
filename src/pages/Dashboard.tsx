import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Shield, 
  BookOpen, 
  Users, 
  AlertTriangle, 
  Trophy, 
  Clock,
  Star,
  Play,
  Target,
  Zap
} from "lucide-react";

const Dashboard = () => {
  const learningModules = [
    {
      id: 1,
      title: "AI-Powered Safety",
      description: "Learn emergency response with AI guidance",
      progress: 65,
      icon: Shield,
      difficulty: "Beginner",
      duration: "15 min",
      points: 250,
      link: "/ai-safety"
    },
    {
      id: 2,
      title: "Interactive Learning",
      description: "Gamified disaster preparedness modules",
      progress: 30,
      icon: BookOpen,
      difficulty: "Intermediate", 
      duration: "25 min",
      points: 400,
      link: "/interactive-learning"
    },
    {
      id: 3,
      title: "Emergency Response",
      description: "Real-time emergency protocols",
      progress: 0,
      icon: AlertTriangle,
      difficulty: "Advanced",
      duration: "20 min", 
      points: 350,
      link: "/emergency-response"
    },
    {
      id: 4,
      title: "Multi-Language Support",
      description: "Learn in your preferred language",
      progress: 80,
      icon: Users,
      difficulty: "All Levels",
      duration: "10 min",
      points: 200,
      link: "/multi-language"
    }
  ];

  const achievements = [
    { title: "First Responder", icon: Shield, earned: true },
    { title: "Safety Champion", icon: Trophy, earned: true },
    { title: "Quick Learner", icon: Zap, earned: false },
    { title: "Team Player", icon: Users, earned: false }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 px-4 max-w-7xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-12 animate-slide-up">
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            Welcome to ApadaGO Dashboard
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Your personalized disaster preparedness learning journey starts here
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center glass-card">
            <Target className="h-8 w-8 text-primary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">1,250</h3>
            <p className="text-muted-foreground">Total Points</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Clock className="h-8 w-8 text-secondary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">8h 30m</h3>
            <p className="text-muted-foreground">Learning Time</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Trophy className="h-8 w-8 text-accent mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">12</h3>
            <p className="text-muted-foreground">Achievements</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Star className="h-8 w-8 text-aqua-light mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">Gold</h3>
            <p className="text-muted-foreground">Current Rank</p>
          </Card>
        </div>

        {/* Learning Modules */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Learning Modules</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {learningModules.map((module) => (
              <Card key={module.id} className="p-6 glass-card hover:scale-105 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <module.icon className="h-12 w-12 text-primary group-hover:scale-110 transition-transform" />
                  <div className="flex gap-2">
                    <Badge variant="outline">{module.difficulty}</Badge>
                    <Badge variant="secondary">{module.duration}</Badge>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-primary mb-2">{module.title}</h3>
                <p className="text-muted-foreground mb-4">{module.description}</p>
                
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm text-muted-foreground">Progress</span>
                    <span className="text-sm font-medium text-primary">{module.progress}%</span>
                  </div>
                  <Progress value={module.progress} className="h-2" />
                </div>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Star className="h-4 w-4 text-accent" />
                    <span className="text-sm font-medium">{module.points} pts</span>
                  </div>
                  <Link to={module.link}>
                    <Button variant="hero" size="sm">
                      <Play className="h-4 w-4 mr-2" />
                      {module.progress > 0 ? 'Continue' : 'Start'}
                    </Button>
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {achievements.map((achievement, index) => (
              <Card key={index} className={`p-6 text-center glass-card transition-all duration-300 ${
                achievement.earned 
                  ? 'border-primary/50 bg-primary/5' 
                  : 'opacity-50 grayscale hover:opacity-75'
              }`}>
                <achievement.icon className={`h-10 w-10 mx-auto mb-3 ${
                  achievement.earned ? 'text-primary' : 'text-muted-foreground'
                }`} />
                <h4 className="font-semibold text-primary">{achievement.title}</h4>
                {achievement.earned && (
                  <Badge variant="default" className="mt-2">Earned</Badge>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="text-center mb-12">
          <Card className="p-8 glass-card">
            <h3 className="text-2xl font-bold text-primary mb-4">Quick Actions</h3>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/emergency-response">
                <Button variant="alert" size="lg">Emergency Guide</Button>
              </Link>
              <Link to="/interactive-learning">
                <Button variant="aqua" size="lg">Start Learning</Button>
              </Link>
              <Link to="/">
                <Button variant="glass" size="lg">Back to Home</Button>
              </Link>
            </div>
          </Card>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;