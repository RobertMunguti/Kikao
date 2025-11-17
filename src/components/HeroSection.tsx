import { Button } from "@/components/ui/button";
import { ArrowRight, Users, MapPin, Star } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/tupatane-hero.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen bg-gradient-hero relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/5 pattern-dots"></div>
      
      <div className="container mx-auto px-4 py-16 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <h1 className="text-5xl lg:text-7xl font-bold text-primary-foreground leading-tight">
                TUPATANE
              </h1>
              <p className="text-xl lg:text-2xl text-primary-foreground/90 font-medium">
                Connect through Kikao
              </p>
              <div className="h-1 w-20 bg-gradient-sunset rounded-full"></div>
            </div>
            
            <p className="text-lg text-primary-foreground/80 leading-relaxed max-w-lg">
              Join temporary interest-based groups in your area. Whether it's coffee, sports, 
              music, or business networking - find your tribe with Kikao groups.
            </p>
            
            {/* Key Features */}
            <div className="grid sm:grid-cols-3 gap-4">
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Users className="w-5 h-5" />
                <span className="text-sm font-medium">Interest Groups</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <MapPin className="w-5 h-5" />
                <span className="text-sm font-medium">Location Based</span>
              </div>
              <div className="flex items-center gap-2 text-primary-foreground/90">
                <Star className="w-5 h-5" />
                <span className="text-sm font-medium">Quality Connections</span>
              </div>
            </div>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/explore">
                <Button 
                  variant="hero" 
                  size="xl" 
                  className="group"
                >
                  Join a Kikao
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </Link>
              <Link to="/create-kikao">
                <Button 
                  variant="outline" 
                  size="xl"
                  className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
                >
                  Create Group
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative">
            <div className="relative overflow-hidden rounded-3xl shadow-community">
              <img 
                src={heroImage} 
                alt="TUPATANE Community" 
                className="w-full h-auto object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
            </div>
            
            {/* Floating Elements */}
            <div className="absolute -top-4 -right-4 bg-gradient-community rounded-full p-4 shadow-glow animate-bounce">
              <Users className="w-6 h-6 text-primary-foreground" />
            </div>
            <div className="absolute -bottom-4 -left-4 bg-gradient-earth rounded-full p-4 shadow-community animate-pulse">
              <MapPin className="w-6 h-6 text-primary-foreground" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;