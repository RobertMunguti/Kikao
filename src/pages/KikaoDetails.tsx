import Navbar from "@/components/Navbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { 
  ArrowLeft, 
  MapPin, 
  Calendar, 
  Users, 
  Heart,
  Share2,
  Coffee,
  Dumbbell,
  Music,
  Briefcase,
  Camera,
  Utensils,
  Send,
  Star,
  Clock
} from "lucide-react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface Message {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  content: string;
  timestamp: Date;
}

const KikaoDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  const { toast } = useToast();
  const [kikao, setKikao] = useState<any>(null);
  const [isJoined, setIsJoined] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const categoryIcons = {
    Tech: Coffee,
    Fitness: Dumbbell,
    Music: Music,
    Business: Briefcase,
    Arts: Camera,
    Food: Utensils
  };

  useEffect(() => {
    // Get kikao details from storage (combined sample + user created)
    const userKikaos = JSON.parse(localStorage.getItem('user_kikaos') || '[]');
    const sampleKikaos = [
      {
        id: 1,
        title: "Coffee & Code Meetup",
        description: "Weekly gathering for developers to work together and share knowledge. Join us for coding sessions, tech discussions, and networking opportunities.",
        category: "Tech",
        location: "Nairobi CBD",
        distance: "2.3 km",
        participants: 12,
        maxParticipants: 15,
        price: "Free",
        date: "2024-01-25",
        time: "10:00 AM",
        tags: ["coding", "networking", "coffee"],
        rating: 4.8,
        organizerName: "Sarah Kimani",
        organizerAvatar: "https://api.dicebear.com/7.x/avatars/svg?seed=sarah"
      },
      {
        id: 2,
        title: "Fitness Warriors",
        description: "High-intensity outdoor workout sessions in the park. Suitable for all fitness levels with professional trainers.",
        category: "Fitness",
        location: "Uhuru Park",
        distance: "1.8 km",
        participants: 8,
        maxParticipants: 20,
        price: "KES 500",
        date: "2024-01-26",
        time: "6:00 AM",
        tags: ["fitness", "outdoor", "health"],
        rating: 4.9,
        organizerName: "John Mwangi",
        organizerAvatar: "https://api.dicebear.com/7.x/avatars/svg?seed=john"
      }
    ];

    const allKikaos = [...sampleKikaos, ...userKikaos];
    const foundKikao = allKikaos.find(k => k.id.toString() === id);
    
    if (foundKikao) {
      setKikao(foundKikao);
      
      // Check if user has joined this kikao
      const joinedKikaos = JSON.parse(localStorage.getItem('joined_kikaos') || '[]');
      setIsJoined(joinedKikaos.some((k: any) => k.id.toString() === id));
      
      // Load messages for this kikao
      const kikaoMessages = JSON.parse(localStorage.getItem(`kikao_messages_${id}`) || '[]');
      setMessages(kikaoMessages);
    }
  }, [id]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleJoin = () => {
    if (!user) {
      toast({
        title: "Login Required",
        description: "Please login to join this Kikao",
        variant: "destructive"
      });
      navigate('/login');
      return;
    }

    const joinedKikaos = JSON.parse(localStorage.getItem('joined_kikaos') || '[]');
    
    if (isJoined) {
      // Leave kikao
      const updatedJoined = joinedKikaos.filter((k: any) => k.id.toString() !== id);
      localStorage.setItem('joined_kikaos', JSON.stringify(updatedJoined));
      setIsJoined(false);
      toast({
        title: "Left Kikao",
        description: "You have left this Kikao"
      });
    } else {
      // Join kikao
      joinedKikaos.push(kikao);
      localStorage.setItem('joined_kikaos', JSON.stringify(joinedKikaos));
      setIsJoined(true);
      toast({
        title: "Joined Kikao!",
        description: "Welcome to the community! You can now access the chat."
      });
    }
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !user) return;

    const message: Message = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar || '',
      content: newMessage.trim(),
      timestamp: new Date()
    };

    const updatedMessages = [...messages, message];
    setMessages(updatedMessages);
    localStorage.setItem(`kikao_messages_${id}`, JSON.stringify(updatedMessages));
    setNewMessage("");
  };

  if (!kikao) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">Kikao Not Found</h2>
          <p className="text-muted-foreground mb-6">The kikao you're looking for doesn't exist.</p>
          <Link to="/explore">
            <Button>Back to Explore</Button>
          </Link>
        </Card>
      </div>
    );
  }

  const Icon = categoryIcons[kikao.category as keyof typeof categoryIcons] || Coffee;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Kikao Header */}
            <Card className="p-6">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 bg-gradient-community rounded-xl flex items-center justify-center">
                  <Icon className="w-8 h-8 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h1 className="text-2xl font-bold mb-2">{kikao.title}</h1>
                      <div className="flex items-center gap-4 text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {kikao.location}
                        </div>
                        <div className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {kikao.date}
                        </div>
                        <div className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {kikao.time}
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 text-yellow-500 mb-1">
                        <Star className="w-4 h-4 fill-current" />
                        <span className="font-medium">{kikao.rating}</span>
                      </div>
                      <Badge variant="outline">{kikao.category}</Badge>
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-muted-foreground mb-4">{kikao.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {kikao.tags?.map((tag: string) => (
                  <Badge key={tag} variant="secondary" className="text-xs">
                    {tag}
                  </Badge>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{kikao.participants}/{kikao.maxParticipants} participants</span>
                  </div>
                  <div className="text-lg font-semibold text-primary">
                    {kikao.price}
                  </div>
                </div>

                <Button 
                  onClick={handleJoin}
                  variant={isJoined ? "secondary" : "default"}
                  className="gap-2"
                >
                  {isJoined ? "Leave Kikao" : "Join Kikao"}
                </Button>
              </div>
            </Card>

            {/* Organizer Info */}
            <Card className="p-6">
              <h3 className="text-lg font-semibold mb-4">Organizer</h3>
              <div className="flex items-center gap-4">
                <Avatar className="w-12 h-12">
                  <AvatarImage src={kikao.organizerAvatar} />
                  <AvatarFallback>{kikao.organizerName?.charAt(0)}</AvatarFallback>
                </Avatar>
                <div>
                  <h4 className="font-medium">{kikao.organizerName}</h4>
                  <p className="text-sm text-muted-foreground">Event Organizer</p>
                </div>
              </div>
            </Card>
          </div>

          {/* Chat Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-0 h-[600px] flex flex-col">
              <div className="p-4 border-b border-border">
                <h3 className="font-semibold">Kikao Chat</h3>
                {!isJoined && (
                  <p className="text-sm text-muted-foreground mt-1">
                    Join the kikao to participate in chat
                  </p>
                )}
              </div>

              {isJoined ? (
                <>
                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {messages.length === 0 ? (
                      <div className="text-center text-muted-foreground">
                        <p>No messages yet</p>
                        <p className="text-sm">Be the first to say hello!</p>
                      </div>
                    ) : (
                      messages.map((message) => (
                        <div key={message.id} className="flex gap-3">
                          <Avatar className="w-8 h-8">
                            <AvatarImage src={message.userAvatar} />
                            <AvatarFallback className="text-xs">
                              {message.userName.charAt(0).toUpperCase()}
                            </AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-medium">{message.userName}</span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(message.timestamp).toLocaleTimeString([], {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                            <p className="text-sm">{message.content}</p>
                          </div>
                        </div>
                      ))
                    )}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-border">
                    <div className="flex gap-2">
                      <Input
                        value={newMessage}
                        onChange={(e) => setNewMessage(e.target.value)}
                        placeholder="Type a message..."
                        onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                        className="flex-1"
                      />
                      <Button 
                        onClick={handleSendMessage}
                        size="icon"
                        disabled={!newMessage.trim()}
                      >
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center p-4">
                  <div className="text-center">
                    <Users className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                    <p className="text-muted-foreground mb-4">Join this Kikao to access the chat</p>
                    <Button onClick={handleJoin} variant="outline">
                      Join Kikao
                    </Button>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KikaoDetails;