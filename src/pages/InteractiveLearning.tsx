import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { useState } from "react";
import { 
  BookOpen, 
  Gamepad2, 
  Trophy,
  Star,
  Play,
  ArrowRight,
  Target,
  Zap,
  Award,
  Users,
  Clock,
  CheckCircle
} from "lucide-react";

const InteractiveLearning = () => {
  const [activeGame, setActiveGame] = useState(null);

  const games = [
    {
      id: 1,
      title: "Earthquake Escape Room",
      description: "Navigate through a virtual building during an earthquake",
      type: "VR Simulation",
      difficulty: "Beginner",
      duration: "10 min",
      points: 200,
      players: "1-4",
      completed: true,
      rating: 4.8,
      thumbnail: "🏢"
    },
    {
      id: 2, 
      title: "Fire Safety Challenge",
      description: "Learn proper fire evacuation procedures through gameplay",
      type: "AR Game",
      difficulty: "Intermediate", 
      duration: "15 min",
      points: 350,
      players: "1-6",
      completed: false,
      rating: 4.9,
      thumbnail: "🔥"
    },
    {
      id: 3,
      title: "Flood Response Mission",
      description: "Coordinate rescue operations in flood-affected areas",
      type: "Strategy Game",
      difficulty: "Advanced",
      duration: "20 min",
      points: 500,
      players: "2-8", 
      completed: false,
      rating: 4.7,
      thumbnail: "🌊"
    },
    {
      id: 4,
      title: "Disaster Preparedness Quiz",
      description: "Test your knowledge with interactive quizzes",
      type: "Quiz Game",
      difficulty: "All Levels",
      duration: "5 min",
      points: 150,
      players: "1",
      completed: true,
      rating: 4.6,
      thumbnail: "🧠"
    }
  ];

  const achievements = [
    { title: "First Responder", icon: "🚑", description: "Completed first simulation", earned: true },
    { title: "Team Leader", icon: "👑", description: "Led a team mission", earned: true },
    { title: "Speed Runner", icon: "⚡", description: "Completed under time limit", earned: false },
    { title: "Perfect Score", icon: "💯", description: "Achieved 100% in any game", earned: false },
    { title: "Helpful Helper", icon: "🤝", description: "Helped teammates", earned: true },
    { title: "Knowledge Master", icon: "🎓", description: "Aced all quizzes", earned: false }
  ];

  const leaderboard = [
    { rank: 1, name: "Alex Chen", points: 2350, avatar: "👨‍🎓" },
    { rank: 2, name: "Sarah Wilson", points: 2180, avatar: "👩‍🎓" },
    { rank: 3, name: "You", points: 1950, avatar: "🎯", current: true },
    { rank: 4, name: "Mike Johnson", points: 1820, avatar: "👨‍💼" },
    { rank: 5, name: "Lisa Brown", points: 1760, avatar: "👩‍💼" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="flex justify-center mb-4">
            <Gamepad2 className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            Interactive Learning
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Master disaster preparedness through gamified experiences and immersive simulations
          </p>
        </div>

        {/* Player Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center glass-card">
            <Target className="h-8 w-8 text-primary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">1,950</h3>
            <p className="text-muted-foreground">XP Points</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Trophy className="h-8 w-8 text-secondary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">3rd</h3>
            <p className="text-muted-foreground">Leaderboard</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Award className="h-8 w-8 text-accent mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">3/6</h3>
            <p className="text-muted-foreground">Achievements</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Clock className="h-8 w-8 text-aqua-light mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">45m</h3>
            <p className="text-muted-foreground">Play Time</p>
          </Card>
        </div>

        {/* Game Library */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Game Library</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {games.map((game) => (
              <Card key={game.id} className="p-6 glass-card hover:scale-105 transition-all duration-300 group">
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl mb-2">{game.thumbnail}</div>
                  <div className="flex gap-2">
                    <Badge variant={game.completed ? "default" : "outline"}>
                      {game.type}
                    </Badge>
                    {game.completed && <CheckCircle className="h-5 w-5 text-primary" />}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-primary mb-2">{game.title}</h3>
                <p className="text-muted-foreground mb-4">{game.description}</p>
                
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-muted-foreground">
                  <div>🎯 {game.difficulty}</div>
                  <div>⭐ {game.points} XP</div>
                  <div>🕒 {game.duration}</div>
                  <div>👥 {game.players} players</div>
                </div>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium">{game.rating}</span>
                  </div>
                  {game.completed && (
                    <Progress value={100} className="flex-1 mx-4 h-2" />
                  )}
                </div>
                
                <Button 
                  variant={game.completed ? "aqua" : "hero"} 
                  className="w-full"
                  onClick={() => setActiveGame(game.id)}
                >
                  <Play className="h-4 w-4 mr-2" />
                  {game.completed ? 'Play Again' : 'Start Game'}
                </Button>
              </Card>
            ))}
          </div>
        </div>

        {/* Achievements */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Achievements</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {achievements.map((achievement, index) => (
              <Card key={index} className={`p-4 text-center glass-card transition-all duration-300 ${
                achievement.earned 
                  ? 'border-primary/50 bg-primary/5 hover:scale-105' 
                  : 'opacity-50 grayscale hover:opacity-75'
              }`}>
                <div className="text-2xl mb-2">{achievement.icon}</div>
                <h4 className="font-semibold text-primary text-sm mb-1">{achievement.title}</h4>
                <p className="text-xs text-muted-foreground">{achievement.description}</p>
                {achievement.earned && (
                  <Badge variant="default" className="mt-2 text-xs">Earned</Badge>
                )}
              </Card>
            ))}
          </div>
        </div>

        {/* Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="p-6 glass-card">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <Trophy className="h-6 w-6" />
              Leaderboard
            </h3>
            <div className="space-y-3">
              {leaderboard.map((player) => (
                <div key={player.rank} className={`flex items-center justify-between p-3 rounded-lg transition-colors ${
                  player.current ? 'bg-primary/10 border border-primary/20' : 'bg-muted/20'
                }`}>
                  <div className="flex items-center gap-3">
                    <span className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                      player.rank <= 3 ? 'bg-accent text-white' : 'bg-muted text-muted-foreground'
                    }`}>
                      {player.rank}
                    </span>
                    <span className="text-2xl">{player.avatar}</span>
                    <span className={`font-medium ${player.current ? 'text-primary' : 'text-foreground'}`}>
                      {player.name}
                    </span>
                  </div>
                  <span className="font-bold text-primary">{player.points.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 glass-card">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <Zap className="h-6 w-6" />
              Daily Challenges
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-muted/20 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">🔥 Fire Safety Speedrun</h4>
                <p className="text-sm text-muted-foreground mb-3">Complete fire evacuation in under 3 minutes</p>
                <div className="flex justify-between items-center">
                  <Badge variant="secondary">+500 XP</Badge>
                  <Button size="sm" variant="aqua">Start</Button>
                </div>
              </div>
              <div className="p-4 bg-muted/20 rounded-lg">
                <h4 className="font-semibold text-primary mb-2">🧠 Knowledge Quiz</h4>
                <p className="text-sm text-muted-foreground mb-3">Answer 10 questions correctly</p>
                <div className="flex justify-between items-center">
                  <Badge variant="secondary">+200 XP</Badge>
                  <Button size="sm" variant="aqua">Start</Button>
                </div>
              </div>
              <div className="p-4 bg-muted/20 rounded-lg opacity-50">
                <h4 className="font-semibold text-muted-foreground mb-2">👥 Team Challenge</h4>
                <p className="text-sm text-muted-foreground mb-3">Complete with friends (Coming Soon)</p>
                <Badge variant="outline">+1000 XP</Badge>
              </div>
            </div>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/ai-safety">
            <Button variant="glass" size="lg">
              ← AI Safety Learning
            </Button>
          </Link>
          <Link to="/emergency-response">
            <Button variant="hero" size="lg">
              Emergency Response
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default InteractiveLearning;