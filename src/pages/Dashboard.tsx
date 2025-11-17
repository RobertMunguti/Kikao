import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Settings, 
  Calendar, 
  MapPin, 
  Users, 
  Coffee,
  Dumbbell,
  Music,
  Briefcase,
  Camera,
  Utensils,
  MessageCircle,
  Star,
  Bell,
  BarChart3,
  Heart,
  LogOut
} from "lucide-react";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "@/hooks/useAuth";

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [joinedKikaos, setJoinedKikaos] = useState<any[]>([]);
  const [stats, setStats] = useState({
    totalJoined: 0,
    upcomingEvents: 0,
    messagesUnread: 0
  });

  useEffect(() => {
    // Get joined kikaos from localStorage
    const joined = JSON.parse(localStorage.getItem('joined_kikaos') || '[]');
    setJoinedKikaos(joined);
    
    // Calculate stats
    setStats({
      totalJoined: joined.length,
      upcomingEvents: joined.filter((k: any) => new Date(k.date) > new Date()).length,
      messagesUnread: Math.floor(Math.random() * 10) // Mock data
    });
  }, []);

  const categoryIcons = {
    Tech: Coffee,
    Fitness: Dumbbell,
    Music: Music,
    Business: Briefcase,
    Arts: Camera,
    Food: Utensils
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Please Login</h2>
          <p className="text-muted-foreground mb-6">You need to be logged in to access your dashboard.</p>
          <Link to="/login">
            <Button>Go to Login</Button>
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6">
              <div className="text-center mb-6">
                <Avatar className="w-20 h-20 mx-auto mb-4">
                  <AvatarImage src={user.avatar} />
                  <AvatarFallback className="text-xl">{user.name.charAt(0).toUpperCase()}</AvatarFallback>
                </Avatar>
                <h2 className="text-xl font-semibold">{user.name}</h2>
                <p className="text-muted-foreground">{user.email}</p>
              </div>

              <nav className="space-y-2">
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <BarChart3 className="w-4 h-4" />
                  Dashboard
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <Calendar className="w-4 h-4" />
                  My Events
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Messages
                </Button>
                <Button variant="ghost" className="w-full justify-start gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </Button>
                <Button 
                  variant="ghost" 
                  className="w-full justify-start gap-2 text-destructive hover:text-destructive"
                  onClick={logout}
                >
                  <LogOut className="w-4 h-4" />
                  Logout
                </Button>
              </nav>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-community rounded-lg flex items-center justify-center">
                    <Users className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Joined Kikaos</p>
                    <p className="text-2xl font-bold">{stats.totalJoined}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-earth rounded-lg flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Upcoming Events</p>
                    <p className="text-2xl font-bold">{stats.upcomingEvents}</p>
                  </div>
                </div>
              </Card>

              <Card className="p-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gradient-sunset rounded-lg flex items-center justify-center">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">Unread Messages</p>
                    <p className="text-2xl font-bold">{stats.messagesUnread}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Quick Actions */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
              <div className="flex flex-wrap gap-4">
                <Link to="/explore">
                  <Button variant="outline" className="gap-2">
                    <MapPin className="w-4 h-4" />
                    Explore Kikaos
                  </Button>
                </Link>
                <Link to="/create-kikao">
                  <Button variant="outline" className="gap-2">
                    <Users className="w-4 h-4" />
                    Create Kikao
                  </Button>
                </Link>
                <Button variant="outline" className="gap-2">
                  <Heart className="w-4 h-4" />
                  My Favorites
                </Button>
              </div>
            </Card>

            {/* Joined Kikaos */}
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">My Joined Kikaos</h3>
                <Link to="/explore">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              </div>

              {joinedKikaos.length === 0 ? (
                <div className="text-center py-8">
                  <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                  <p className="text-muted-foreground">You haven't joined any Kikaos yet</p>
                  <Link to="/explore" className="mt-2 inline-block">
                    <Button variant="outline" size="sm">Explore Kikaos</Button>
                  </Link>
                </div>
              ) : (
                <div className="grid md:grid-cols-2 gap-4">
                  {joinedKikaos.slice(0, 4).map((kikao) => {
                    const Icon = categoryIcons[kikao.category as keyof typeof categoryIcons] || Coffee;
                    return (
                      <Card key={kikao.id} className="p-4 hover:shadow-md transition-shadow">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 bg-gradient-community rounded-lg flex items-center justify-center flex-shrink-0">
                            <Icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium truncate">{kikao.title}</h4>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {kikao.location}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <Badge variant="outline" className="text-xs">
                                {kikao.category}
                              </Badge>
                              <Link to={`/kikao/${kikao.id}`}>
                                <Button variant="ghost" size="sm" className="gap-1 h-6 px-2 text-xs">
                                  <MessageCircle className="w-3 h-3" />
                                  Chat
                                </Button>
                              </Link>
                            </div>
                          </div>
                        </div>
                      </Card>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;