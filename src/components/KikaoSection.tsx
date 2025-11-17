import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Link } from "react-router-dom";
import { 
  Users, 
  MapPin, 
  Calendar, 
  Coffee, 
  Dumbbell, 
  Music, 
  Briefcase,
  Heart,
  Star,
  Clock
} from "lucide-react";

const KikaoSection = () => {
  const sampleKikaos = [
    {
      id: 1,
      title: "Coffee & Code Meetup",
      description: "Weekly gathering for developers to work together and share knowledge",
      category: "Tech",
      icon: Coffee,
      location: "Nairobi CBD",
      distance: "2.3 km",
      participants: 12,
      maxParticipants: 15,
      date: "Tomorrow, 10:00 AM",
      price: "KSh 500",
      rating: 4.8,
      tags: ["Coding", "Networking", "Coffee"],
      gradient: "community"
    },
    {
      id: 2,
      title: "Fitness Warriors",
      description: "High-intensity outdoor workout sessions in the park",
      category: "Fitness",
      icon: Dumbbell,
      location: "Uhuru Park",
      distance: "1.8 km",
      participants: 8,
      maxParticipants: 20,
      date: "Today, 6:00 PM",
      price: "KSh 300",
      rating: 4.9,
      tags: ["HIIT", "Outdoor", "Group"],
      gradient: "earth"
    },
    {
      id: 3,
      title: "Afrobeats Jam Session",
      description: "Live music and dance celebration with local artists",
      category: "Music",
      icon: Music,
      location: "Westlands",
      distance: "3.1 km",
      participants: 25,
      maxParticipants: 30,
      date: "Friday, 7:30 PM",
      price: "KSh 800",
      rating: 4.7,
      tags: ["Live Music", "Dance", "Culture"],
      gradient: "sunset"
    },
    {
      id: 4,
      title: "Startup Pitch Night",
      description: "Monthly event for entrepreneurs to pitch ideas and network",
      category: "Business",
      icon: Briefcase,
      location: "iHub Nairobi",
      distance: "4.2 km",
      participants: 18,
      maxParticipants: 25,
      date: "Next Week, 6:00 PM",
      price: "KSh 1000",
      rating: 4.6,
      tags: ["Entrepreneurship", "Pitching", "Networking"],
      gradient: "community"
    }
  ];

  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Discover Active Kikao
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto mb-8">
            Join vibrant communities happening around you right now
          </p>
          
          {/* Filter Buttons */}
          <div className="flex flex-wrap justify-center gap-3">
            {["All", "Tech", "Fitness", "Music", "Business", "Food", "Arts"].map((category) => (
              <Button
                key={category}
                variant={category === "All" ? "default" : "outline"}
                size="sm"
                className="rounded-full"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Kikao Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-6 mb-12">
          {sampleKikaos.map((kikao) => {
            const Icon = kikao.icon;
            return (
              <Card 
                key={kikao.id} 
                className="p-6 hover:shadow-community transition-all duration-300 hover:-translate-y-1 border-border/50 bg-card/50 backdrop-blur-sm"
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 rounded-xl bg-gradient-${kikao.gradient} flex items-center justify-center shadow-md`}>
                      <Icon className="w-6 h-6 text-primary-foreground" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground text-lg">{kikao.title}</h3>
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-muted-foreground">{kikao.rating}</span>
                      </div>
                    </div>
                  </div>
                  <Badge variant="secondary" className="rounded-full">
                    {kikao.category}
                  </Badge>
                </div>

                {/* Description */}
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {kikao.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {kikao.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Info Grid */}
                <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <MapPin className="w-4 h-4" />
                    <span>{kikao.location} • {kikao.distance}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    <span>{kikao.date}</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <Users className="w-4 h-4" />
                    <span>{kikao.participants}/{kikao.maxParticipants} joined</span>
                  </div>
                  <div className="flex items-center gap-2 text-muted-foreground">
                    <span className="font-medium text-foreground">{kikao.price}</span>
                  </div>
                </div>

                {/* Progress Bar */}
                <div className="w-full bg-muted rounded-full h-2 mb-4">
                  <div 
                    className={`bg-gradient-${kikao.gradient} h-2 rounded-full transition-all duration-300`}
                    style={{ width: `${(kikao.participants / kikao.maxParticipants) * 100}%` }}
                  ></div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button 
                    variant="default" 
                    size="sm" 
                    className="flex-1"
                    onClick={() => console.log(`Joining Kikao ${kikao.id}`)}
                  >
                    Join Kikao
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => console.log(`Favoriting Kikao ${kikao.id}`)}
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>

        {/* Create Kikao CTA */}
        <div className="text-center">
          <Card className="p-8 bg-gradient-hero border-none shadow-glow max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-primary-foreground mb-4">
              Can't Find Your Perfect Kikao?
            </h3>
            <p className="text-primary-foreground/90 mb-6">
              Create your own group and bring together people who share your interests
            </p>
            <Link to="/create-kikao">
              <Button variant="outline" size="lg" className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10">
                Create New Kikao
              </Button>
            </Link>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default KikaoSection;