import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  MapPin, 
  Star,
  Clock,
  ArrowLeft,
  Filter,
  Search,
  Coffee, 
  Dumbbell, 
  Music, 
  Briefcase,
  Heart,
  Camera,
  Utensils
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";

const Explore = () => {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [userKikaos, setUserKikaos] = useState<any[]>([]);

  useEffect(() => {
    const savedKikaos = JSON.parse(localStorage.getItem('userKikaos') || '[]');
    setUserKikaos(savedKikaos);
  }, []);

  const categoryIcons = {
    Tech: Coffee,
    Fitness: Dumbbell,
    Music: Music,
    Business: Briefcase,
    Arts: Camera,
    Food: Utensils
  };

  const sampleKikaos = [
    {
      id: 1,
      title: "Coffee & Code Meetup",
      description: "Weekly gathering for developers to work together and share knowledge",
      category: "Tech",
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
      location: "iHub Nairobi",
      distance: "4.2 km",
      participants: 18,
      maxParticipants: 25,
      date: "Next Week, 6:00 PM",
      price: "KSh 1000",
      rating: 4.6,
      tags: ["Entrepreneurship", "Pitching", "Networking"],
      gradient: "community"
    },
    {
      id: 5,
      title: "Photography Walk",
      description: "Explore the city while capturing beautiful moments together",
      category: "Arts",
      location: "Karen Blixen",
      distance: "8.5 km",
      participants: 6,
      maxParticipants: 12,
      date: "Saturday, 9:00 AM",
      price: "KSh 600",
      rating: 4.5,
      tags: ["Photography", "Walking", "Nature"],
      gradient: "sunset"
    },
    {
      id: 6,
      title: "Food Lovers Unite",
      description: "Discover local cuisines and share amazing food experiences",
      category: "Food",
      location: "City Market",
      distance: "3.8 km",
      participants: 15,
      maxParticipants: 18,
      date: "Sunday, 1:00 PM",
      price: "KSh 1200",
      rating: 4.7,
      tags: ["Food", "Culture", "Local"],
      gradient: "earth"
    }
  ];

  const categories = ["All", "Tech", "Fitness", "Music", "Business", "Food", "Arts"];
  
  // Combine sample kikaos with user-created ones
  const allKikaos = [...sampleKikaos, ...userKikaos];
  
  const filteredKikaos = selectedCategory === "All" 
    ? allKikaos 
    : allKikaos.filter(kikao => kikao.category === selectedCategory);

  const handleJoinKikao = (kikaoId: number) => {
    // TODO: Implement join functionality with Supabase
    console.log(`Joining Kikao ${kikaoId}`);
  };

  const handleFavoriteKikao = (kikaoId: number) => {
    // TODO: Implement favorite functionality with Supabase
    console.log(`Favoriting Kikao ${kikaoId}`);
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <Navbar />
      
      {/* Hero Header */}
      <div className="bg-gradient-hero border-b border-border/10">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl lg:text-5xl font-bold text-primary-foreground mb-4">
            Explore Kikao
          </h1>
          <p className="text-xl text-primary-foreground/90 max-w-2xl">
            Discover amazing communities and connect with like-minded people
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <input
                type="text"
                placeholder="Search kikaos..."
                className="w-full pl-10 pr-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring transition-colors bg-background"
              />
            </div>
            <Button variant="outline" className="gap-2">
              <Filter className="w-4 h-4" />
              Filters
            </Button>
          </div>

          {/* Category Filters */}
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <Button
                key={category}
                variant={category === selectedCategory ? "default" : "outline"}
                size="sm"
                className="rounded-full"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-muted-foreground">
            Found {filteredKikaos.length} kikao{filteredKikaos.length !== 1 ? 's' : ''} 
            {selectedCategory !== "All" && ` in ${selectedCategory}`}
          </p>
        </div>

        {/* Kikao Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {filteredKikaos.map((kikao) => {
            const Icon = categoryIcons[kikao.category as keyof typeof categoryIcons] || Coffee;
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
                  {kikao.tags.map((tag: string) => (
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
                  <Link to={`/kikao/${kikao.id}`}>
                    <Button 
                      variant="default" 
                      size="sm" 
                      className="flex-1"
                    >
                      View Details
                    </Button>
                  </Link>
                  <Button 
                    variant="outline" 
                    size="sm"
                    onClick={() => handleFavoriteKikao(kikao.id)}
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
    </div>
  );
};

export default Explore;
