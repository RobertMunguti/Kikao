import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Users, MapPin, CreditCard, Briefcase, Shield, Smartphone } from "lucide-react";
import kikaoIcon from "@/assets/kikao-icon.jpg";
import locationImage from "@/assets/location-discovery.jpg";

const FeaturesSection = () => {
  const features = [
    {
      icon: Users,
      title: "Interest-Based Kikao",
      description: "Create or join temporary groups based on shared interests and activities.",
      color: "community"
    },
    {
      icon: MapPin,
      title: "Location Integration",
      description: "Find groups near you using advanced location-based discovery.",
      color: "earth"
    },
    {
      icon: CreditCard,
      title: "Flexible Payments",
      description: "Group creators decide payment structure - individual or shared subscriptions.",
      color: "sunset"
    },
    {
      icon: Briefcase,
      title: "Business Profiles",
      description: "Businesses can create profiles and promote events to targeted audiences.",
      color: "community"
    },
    {
      icon: Shield,
      title: "Secure Authentication",
      description: "Multiple login options including social media and phone verification.",
      color: "earth"
    },
    {
      icon: Smartphone,
      title: "Cross-Platform",
      description: "Available on Android, iOS, and web for seamless connectivity.",
      color: "sunset"
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Why Choose TUPATANE?
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Experience community connection like never before with our innovative Kikao system
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} className="p-6 hover:shadow-community transition-all duration-300 hover:-translate-y-1 border-border/50">
                <div className={`w-12 h-12 rounded-xl bg-gradient-${feature.color} flex items-center justify-center mb-4 shadow-md`}>
                  <Icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </Card>
            );
          })}
        </div>

        {/* Showcase Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <img 
                src={kikaoIcon} 
                alt="Kikao" 
                className="w-16 h-16 rounded-xl shadow-md object-cover"
              />
              <h3 className="text-3xl font-bold text-foreground">
                Discover Kikao Near You
              </h3>
            </div>
            
            <p className="text-lg text-muted-foreground leading-relaxed">
              Browse available groups by category, location, and participant count. 
              Join conversations before committing to ensure the perfect fit for your interests.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gradient-community rounded-full"></div>
                <span className="text-foreground">Real-time group discovery</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gradient-earth rounded-full"></div>
                <span className="text-foreground">Category-based filtering</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-gradient-sunset rounded-full"></div>
                <span className="text-foreground">Distance-based matching</span>
              </div>
            </div>
            
            <Button variant="community" size="lg" className="w-full sm:w-auto">
              Start Exploring
            </Button>
          </div>
          
          <div className="relative">
            <img 
              src={locationImage} 
              alt="Location Discovery" 
              className="w-full h-auto rounded-2xl shadow-community object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;