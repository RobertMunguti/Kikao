import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Facebook, Instagram, Smartphone, MessageCircle } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const AuthSection = () => {
  const [isLogin, setIsLogin] = useState(true);

  const socialProviders = [
    { name: "Facebook", icon: Facebook, color: "bg-blue-600 hover:bg-blue-700" },
    { name: "Instagram", icon: Instagram, color: "bg-pink-600 hover:bg-pink-700" },
    { name: "WhatsApp", icon: MessageCircle, color: "bg-green-600 hover:bg-green-700" },
    { name: "SMS", icon: Smartphone, color: "bg-gray-600 hover:bg-gray-700" },
  ];

  return (
    <section className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-4">
        <div className="max-w-md mx-auto">
          <Card className="p-8 shadow-community border-border/50">
            {/* Header */}
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-foreground mb-2">
                {isLogin ? "Welcome Back" : "Join TUPATANE"}
              </h2>
              <p className="text-muted-foreground">
                {isLogin 
                  ? "Sign in to continue your Kikao journey" 
                  : "Create your account to start connecting"
                }
              </p>
            </div>

            {/* Social Login Options */}
            <div className="space-y-3 mb-6">
              {socialProviders.map((provider) => {
                const Icon = provider.icon;
                return (
                  <Button
                    key={provider.name}
                    variant="outline"
                    size="lg"
                    className="w-full justify-start gap-3 h-12 hover:shadow-md transition-all"
                  >
                    <div className={`w-8 h-8 rounded-lg ${provider.color} flex items-center justify-center`}>
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    Continue with {provider.name}
                  </Button>
                );
              })}
            </div>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border"></div>
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">Or continue with email</span>
              </div>
            </div>

            {/* Email Form */}
            <div className="space-y-4 mb-6">
              <div>
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring transition-colors bg-background"
                />
              </div>
              <div>
                <input
                  type="password"
                  placeholder="Enter your password"
                  className="w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-ring focus:border-ring transition-colors bg-background"
                />
              </div>
            </div>

            {/* Submit Button */}
            <Link to="/login">
              <Button variant="hero" size="lg" className="w-full mb-4">
                {isLogin ? "Sign In" : "Create Account"}
              </Button>
            </Link>

            {/* Toggle Login/Signup */}
            <div className="text-center">
              <p className="text-muted-foreground">
                {isLogin ? "Don't have an account? " : "Already have an account? "}
                <button
                  onClick={() => setIsLogin(!isLogin)}
                  className="text-primary hover:underline font-medium"
                >
                  {isLogin ? "Sign up" : "Sign in"}
                </button>
              </p>
            </div>

            {/* App Download CTA */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-center text-sm text-muted-foreground mb-4">
                Get the mobile app for the best experience
              </p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" className="flex-1">
                  iOS App
                </Button>
                <Button variant="outline" size="sm" className="flex-1">
                  Android
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default AuthSection;