import Navigation from "@/components/Navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Link } from "react-router-dom";
import { useState } from "react";
import { 
  AlertTriangle, 
  Phone,
  MapPin,
  Clock,
  Shield,
  Zap,
  Heart,
  Navigation as NavIcon,
  Users,
  Megaphone,
  CheckCircle,
  ArrowRight,
  Info
} from "lucide-react";

const EmergencyResponse = () => {
  const [selectedEmergency, setSelectedEmergency] = useState(null);
  const [emergencyStatus, setEmergencyStatus] = useState('ready'); // ready, active, resolved

  const emergencyTypes = [
    {
      id: 'fire',
      title: 'Fire Emergency',
      icon: '🔥',
      color: 'bg-red-500',
      priority: 'Critical',
      responseTime: '< 2 min',
      description: 'Building fire or smoke detected'
    },
    {
      id: 'earthquake',
      title: 'Earthquake',
      icon: '🏢',
      color: 'bg-orange-500', 
      priority: 'Critical',
      responseTime: '< 1 min',
      description: 'Ground shaking detected'
    },
    {
      id: 'flood',
      title: 'Flood Warning', 
      icon: '🌊',
      color: 'bg-blue-500',
      priority: 'High',
      responseTime: '< 5 min',
      description: 'Water level rising rapidly'
    },
    {
      id: 'medical',
      title: 'Medical Emergency',
      icon: '🚑',
      color: 'bg-red-600',
      priority: 'Critical', 
      responseTime: '< 1 min',
      description: 'Medical assistance required'
    },
    {
      id: 'lockdown',
      title: 'Security Lockdown',
      icon: '🔒',
      color: 'bg-purple-600',
      priority: 'Critical',
      responseTime: 'Immediate',
      description: 'Security threat detected'
    },
    {
      id: 'storm',
      title: 'Severe Weather',
      icon: '⛈️',
      color: 'bg-gray-600',
      priority: 'Medium',
      responseTime: '< 10 min', 
      description: 'Severe weather approaching'
    }
  ];

  const emergencyProtocols = {
    fire: [
      "🚨 FIRE ALARM ACTIVATED",
      "1. Remain calm and alert others",
      "2. Evacuate immediately via nearest exit",
      "3. Do not use elevators",
      "4. Proceed to assembly point",
      "5. Account for all personnel"
    ],
    earthquake: [
      "🏃‍♂️ EARTHQUAKE PROTOCOL",
      "1. DROP to hands and knees",
      "2. COVER head and neck",
      "3. HOLD ON until shaking stops",
      "4. Evacuate when safe",
      "5. Stay away from buildings"
    ],
    flood: [
      "🌊 FLOOD RESPONSE",
      "1. Move to higher ground immediately",
      "2. Avoid walking in moving water",
      "3. Shut off utilities if safe",
      "4. Do not drive through flooded roads",
      "5. Wait for rescue if trapped"
    ]
  };

  const quickActions = [
    { icon: Phone, title: "Emergency Call", action: "Call 911", variant: "destructive" as const },
    { icon: MapPin, title: "Share Location", action: "Send GPS", variant: "secondary" as const },
    { icon: Megaphone, title: "Mass Alert", action: "Alert All", variant: "alert" as const },
    { icon: Users, title: "Headcount", action: "Check In", variant: "aqua" as const }
  ];

  const nearbyResources = [
    { name: "Fire Station 12", distance: "0.8 miles", eta: "3 min", type: "Fire Department" },
    { name: "Metro Hospital", distance: "1.2 miles", eta: "5 min", type: "Medical Center" },
    { name: "Police Precinct", distance: "0.5 miles", eta: "2 min", type: "Police Station" },
    { name: "Emergency Shelter", distance: "2.1 miles", eta: "8 min", type: "Safe Zone" }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <main className="pt-24 px-4 max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 animate-slide-up">
          <div className="flex justify-center mb-4">
            <AlertTriangle className="h-16 w-16 text-alert" />
          </div>
          <h1 className="text-4xl md:text-6xl font-bold text-primary mb-4">
            Emergency Response
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real-time emergency guidance and response protocols powered by AI
          </p>
        </div>

        {/* Emergency Status */}
        <Alert className="mb-8 border-primary/20 bg-primary/5">
          <CheckCircle className="h-4 w-4 text-primary" />
          <AlertDescription className="text-primary font-medium">
            All systems operational. Ready for emergency response. Last drill: 2 days ago.
          </AlertDescription>
        </Alert>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {quickActions.map((action, index) => (
            <Button 
              key={index}
              variant={action.variant}
              size="lg"
              className="h-20 flex-col gap-2"
            >
              <action.icon className="h-6 w-6" />
              <span className="text-sm">{action.action}</span>
            </Button>
          ))}
        </div>

        {/* Emergency Types */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-8">Emergency Protocols</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {emergencyTypes.map((emergency) => (
              <Card 
                key={emergency.id}
                className="p-6 glass-card hover:scale-105 transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedEmergency(emergency)}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="text-4xl">{emergency.icon}</div>
                  <div className="flex gap-2">
                    <Badge 
                      variant={emergency.priority === 'Critical' ? 'destructive' : 'secondary'}
                    >
                      {emergency.priority}
                    </Badge>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-primary mb-2">{emergency.title}</h3>
                <p className="text-muted-foreground mb-4">{emergency.description}</p>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-1 text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {emergency.responseTime}
                  </div>
                  <Button variant="outline" size="sm">
                    View Protocol
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Selected Emergency Protocol */}
        {selectedEmergency && (
          <Card className="p-8 mb-12 glass-card border-alert/50 bg-alert/5">
            <div className="flex items-center gap-4 mb-6">
              <div className="text-6xl">{selectedEmergency.icon}</div>
              <div>
                <h3 className="text-3xl font-bold text-primary">{selectedEmergency.title}</h3>
                <p className="text-muted-foreground">Response Time: {selectedEmergency.responseTime}</p>
              </div>
            </div>
            
            {emergencyProtocols[selectedEmergency.id] && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-xl font-bold text-primary mb-4">Step-by-Step Protocol</h4>
                  <div className="space-y-3">
                    {emergencyProtocols[selectedEmergency.id].map((step, index) => (
                      <div key={index} className={`p-3 rounded-lg ${
                        index === 0 
                          ? 'bg-alert/20 text-alert font-bold text-lg' 
                          : 'bg-muted/20 text-foreground'
                      }`}>
                        {step}
                      </div>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-xl font-bold text-primary mb-4">AI Assistance</h4>
                  <div className="space-y-3">
                    <Alert>
                      <Info className="h-4 w-4" />
                      <AlertDescription>
                        Real-time guidance will be provided based on your location and situation.
                      </AlertDescription>
                    </Alert>
                    <Button variant="hero" className="w-full" size="lg">
                      <Zap className="h-5 w-5 mr-2" />
                      Activate AI Assistant
                    </Button>
                    <Button variant="alert" className="w-full" size="lg">
                      <Phone className="h-5 w-5 mr-2" />
                      Emergency Services
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </Card>
        )}

        {/* Real-time Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="p-6 glass-card">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <MapPin className="h-6 w-6" />
              Nearby Resources
            </h3>
            <div className="space-y-4">
              {nearbyResources.map((resource, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
                  <div>
                    <h4 className="font-semibold text-primary">{resource.name}</h4>
                    <p className="text-sm text-muted-foreground">{resource.type}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-medium">{resource.distance}</div>
                    <div className="text-xs text-muted-foreground">ETA: {resource.eta}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 glass-card">
            <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
              <Shield className="h-6 w-6" />
              Safety Checklist
            </h3>
            <div className="space-y-3">
              {[
                "Emergency exits clearly marked",
                "Fire extinguishers checked",
                "First aid kits stocked",
                "Emergency contacts updated",
                "Evacuation routes practiced",
                "Communication systems tested"
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3 p-2">
                  <CheckCircle className="h-5 w-5 text-primary" />
                  <span className="text-foreground">{item}</span>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Link to="/interactive-learning">
            <Button variant="glass" size="lg">
              ← Interactive Learning
            </Button>
          </Link>
          <Link to="/multi-language">
            <Button variant="hero" size="lg">
              Multi-Language Support
              <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </Link>
        </div>
      </main>
    </div>
  );
};

export default EmergencyResponse;