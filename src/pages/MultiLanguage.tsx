import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";
import { useState } from "react";
import { 
  Globe, 
  Users,
  Volume2,
  Eye,
  CheckCircle,
  ArrowRight,
  Headphones,
  BookOpen,
  MessageCircle,
  Accessibility
} from "lucide-react";

const MultiLanguage = () => {
  const [selectedLanguage, setSelectedLanguage] = useState('english');

  const languages = [
    {
      id: 'english',
      name: 'English',
      native: 'English',
      flag: '🇺🇸',
      progress: 100,
      users: '2.3M',
      available: true
    },
    {
      id: 'spanish',
      name: 'Spanish',
      native: 'Español',
      flag: '🇪🇸',
      progress: 95,
      users: '1.8M',
      available: true
    },
    {
      id: 'hindi',
      name: 'Hindi',
      native: 'हिंदी',
      flag: '🇮🇳',
      progress: 90,
      users: '1.5M',
      available: true
    },
    {
      id: 'mandarin',
      name: 'Mandarin',
      native: '普通话',
      flag: '🇨🇳',
      progress: 85,
      users: '1.2M',
      available: true
    },
    {
      id: 'arabic',
      name: 'Arabic',
      native: 'العربية',
      flag: '🇸🇦',
      progress: 80,
      users: '890K',
      available: true
    },
    {
      id: 'french',
      name: 'French',
      native: 'Français',
      flag: '🇫🇷',
      progress: 75,
      users: '670K',
      available: true
    },
    {
      id: 'portuguese',
      name: 'Portuguese',
      native: 'Português',
      flag: '🇧🇷',
      progress: 70,
      users: '550K',
      available: true
    },
    {
      id: 'japanese',
      name: 'Japanese',
      native: '日本語',
      flag: '🇯🇵',
      progress: 60,
      users: '420K',
      available: false
    },
    {
      id: 'german',
      name: 'German',
      native: 'Deutsch',
      flag: '🇩🇪',
      progress: 55,
      users: '380K',
      available: false
    },
    {
      id: 'russian',
      name: 'Russian',
      native: 'Русский',
      flag: '🇷🇺',
      progress: 45,
      users: '290K',
      available: false
    }
  ];

  const accessibilityFeatures = [
    {
      icon: Volume2,
      title: "Text-to-Speech",
      description: "AI-powered voice narration in native accents",
      languages: "Available in 7 languages",
      status: "active"
    },
    {
      icon: Eye,
      title: "Visual Learning",
      description: "Universal icons and visual cues",
      languages: "Language-independent",
      status: "active"
    },
    {
      icon: Headphones,
      title: "Audio Instructions", 
      description: "Clear audio guidance for emergencies",
      languages: "Multi-accent support",
      status: "active"
    },
    {
      icon: MessageCircle,
      title: "Real-time Translation",
      description: "Instant translation during emergencies",
      languages: "50+ languages",
      status: "beta"
    }
  ];

  const culturalAdaptations = [
    {
      region: "South Asia",
      flag: "🌏",
      adaptations: [
        "Monsoon-specific protocols",
        "Community-based evacuation",
        "Festival season considerations",
        "Joint family safety planning"
      ]
    },
    {
      region: "Middle East",
      flag: "🏜️", 
      adaptations: [
        "Sandstorm procedures",
        "Prayer time considerations",
        "Desert climate protocols",
        "Traditional building safety"
      ]
    },
    {
      region: "Americas",
      flag: "🌎",
      adaptations: [
        "Hurricane season planning",
        "School system integration",
        "Community shelter networks",
        "Bilingual emergency broadcasts"
      ]
    }
  ];

  const demoContent = {
    english: {
      emergency: "🚨 FIRE EMERGENCY",
      instruction: "Evacuate immediately through the nearest exit. Do not use elevators.",
      audio: "Fire emergency detected. Please evacuate the building immediately."
    },
    spanish: {
      emergency: "🚨 EMERGENCIA DE FUEGO",
      instruction: "Evacúe inmediatamente por la salida más cercana. No use ascensores.",
      audio: "Emergencia de fuego detectada. Por favor evacúe el edificio inmediatamente."
    },
    hindi: {
      emergency: "🚨 आग की आपातकाल",
      instruction: "तुरंत निकटतम निकास से निकलें। लिफ्ट का उपयोग न करें।",
      audio: "आग की आपातस्थिति का पता चला है। कृपया तुरंत इमारत से निकलें।"
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="flex justify-center mb-4">
            <Globe className="h-16 w-16 text-primary" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            Multi-Language Support
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Breaking down language barriers in disaster preparedness education for global accessibility
          </p>
        </div>

        {/* Global Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <Card className="p-6 text-center glass-card">
            <Globe className="h-8 w-8 text-primary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">10+</h3>
            <p className="text-muted-foreground">Languages</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Users className="h-8 w-8 text-secondary mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">9.8M</h3>
            <p className="text-muted-foreground">Global Users</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <BookOpen className="h-8 w-8 text-accent mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">150+</h3>
            <p className="text-muted-foreground">Countries</p>
          </Card>
          <Card className="p-6 text-center glass-card">
            <Accessibility className="h-8 w-8 text-aqua-light mx-auto mb-2" />
            <h3 className="text-2xl font-bold text-primary">99.2%</h3>
            <p className="text-muted-foreground">Accuracy</p>
          </Card>
        </div>

        {/* Language Selection */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Available Languages</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {languages.map((language) => (
              <Card 
                key={language.id}
                className={`p-4 glass-card cursor-pointer transition-all duration-300 ${
                  selectedLanguage === language.id 
                    ? 'border-primary/50 bg-primary/5 scale-105' 
                    : 'hover:scale-105'
                } ${!language.available ? 'opacity-50' : ''}`}
                onClick={() => language.available && setSelectedLanguage(language.id)}
              >
                <div className="text-center">
                  <div className="text-3xl mb-2">{language.flag}</div>
                  <h3 className="font-bold text-primary text-sm">{language.name}</h3>
                  <p className="text-xs text-muted-foreground mb-2">{language.native}</p>
                  
                  {language.available ? (
                    <>
                      <Progress value={language.progress} className="mb-2 h-1" />
                      <div className="flex justify-between text-xs text-muted-foreground">
                        <span>{language.progress}%</span>
                        <span>{language.users}</span>
                      </div>
                      {selectedLanguage === language.id && (
                        <CheckCircle className="h-4 w-4 text-primary mx-auto mt-2" />
                      )}
                    </>
                  ) : (
                    <Badge variant="outline" className="text-xs">Coming Soon</Badge>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Demo Section */}
        <Card className="p-8 mb-12 glass-card border-primary/20 bg-primary/5">
          <h3 className="text-2xl font-bold text-primary mb-6">Live Translation Demo</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {Object.entries(demoContent).map(([lang, content]) => (
              <div key={lang} className={`p-4 rounded-lg transition-all duration-300 ${
                selectedLanguage === lang 
                  ? 'bg-white/20 border-2 border-primary/30' 
                  : 'bg-muted/20'
              }`}>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl">{languages.find(l => l.id === lang)?.flag}</span>
                  <h4 className="font-bold text-primary capitalize">{lang}</h4>
                </div>
                <div className="space-y-2">
                  <div className="text-lg font-bold text-alert">{content.emergency}</div>
                  <div className="text-foreground">{content.instruction}</div>
                  <Button 
                    variant="glass" 
                    size="sm" 
                    className="w-full"
                    onClick={() => setSelectedLanguage(lang)}
                  >
                    <Volume2 className="h-4 w-4 mr-2" />
                    Play Audio
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Accessibility Features */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Accessibility Features</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {accessibilityFeatures.map((feature, index) => (
              <Card key={index} className="p-6 glass-card">
                <div className="flex items-start gap-4">
                  <feature.icon className="h-10 w-10 text-primary mt-1" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="text-lg font-bold text-primary">{feature.title}</h3>
                      <Badge variant={feature.status === 'active' ? 'default' : 'secondary'}>
                        {feature.status}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground mb-2">{feature.description}</p>
                    <p className="text-sm text-accent">{feature.languages}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Cultural Adaptations */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Cultural Adaptations</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {culturalAdaptations.map((adaptation, index) => (
              <Card key={index} className="p-6 glass-card">
                <div className="text-center mb-4">
                  <div className="text-4xl mb-2">{adaptation.flag}</div>
                  <h3 className="text-lg font-bold text-primary">{adaptation.region}</h3>
                </div>
                <ul className="space-y-2">
                  {adaptation.adaptations.map((item, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary flex-shrink-0" />
                      <span className="text-muted-foreground">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            ))}
          </div>
        </div>

        {/* Integration Section */}
        <Card className="p-8 mb-12 glass-card">
          <div className="text-center">
            <MessageCircle className="h-16 w-16 text-primary mx-auto mb-4" />
            <h3 className="text-2xl font-bold text-primary mb-4">Request New Language</h3>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Don't see your language? Submit a request and help us make disaster preparedness education accessible to more communities worldwide.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">Submit Request</Button>
              <Button variant="aqua" size="lg">Community Translation</Button>
            </div>
          </div>
        </Card>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/emergency-response">
            <Button variant="glass" size="lg">
              ← Emergency Response
            </Button>
          </Link>
          <Link to="/dashboard">
            <Button variant="hero" size="lg">
              Back to Dashboard
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default MultiLanguage;