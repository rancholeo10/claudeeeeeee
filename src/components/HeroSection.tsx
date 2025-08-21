import { Button } from "@/components/ui/button";
import { ArrowRight, Bot, Sparkles, Zap } from "lucide-react";

interface HeroSectionProps {
  onAuthOpen: () => void;
}

export const HeroSection = ({ onAuthOpen }: HeroSectionProps) => {
  return (
    <section className="pt-24 pb-12 px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center animate-fade-in">
          {/* Floating Icons */}
          <div className="relative mb-8">
            <div className="absolute -top-4 left-1/4 animate-float">
              <div className="p-3 rounded-full glass">
                <Bot className="h-6 w-6 text-primary" />
              </div>
            </div>
            <div className="absolute -top-8 right-1/4 animate-float" style={{ animationDelay: "1s" }}>
              <div className="p-3 rounded-full glass">
                <Sparkles className="h-6 w-6 text-accent" />
              </div>
            </div>
            <div className="absolute top-4 left-1/3 animate-float" style={{ animationDelay: "2s" }}>
              <div className="p-3 rounded-full glass">
                <Zap className="h-6 w-6 text-primary-glow" />
              </div>
            </div>
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6 animate-glow">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground/80">The Future of AI Organization</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-bold mb-6 leading-tight">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Organize Your AI
            </span>
            <br />
            <span className="text-foreground">
              Conversations Like
            </span>
            <br />
            <span className="bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">
              Never Before
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-foreground/70 mb-8 max-w-3xl mx-auto leading-relaxed">
            The ultimate AI workflow solution that transforms how you manage, organize, and access 
            your conversations across ChatGPT, Claude, Gemini, and more.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <Button 
              variant="hero" 
              size="xl" 
              onClick={onAuthOpen}
              className="group min-w-[200px]"
            >
              Start Organizing
              <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              variant="glass" 
              size="xl"
              className="min-w-[200px]"
            >
              Watch Demo
            </Button>
          </div>

          {/* Social Proof */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-foreground/60">
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[
                  "/users/user1.jpg",
                  "/users/user2.jpg", 
                  "/users/user3.jpeg",
                  "/users/user4.jpeg"
                ].map((imageSrc, i) => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-background overflow-hidden">
                    <img 
                      src={imageSrc} 
                      alt={`User ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
              <span className="text-sm">10,000+ users</span>
            </div>
            <div className="hidden sm:block w-px h-8 bg-border"></div>
            <div className="flex items-center gap-2">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((i) => (
                  <span key={i}>★</span>
                ))}
              </div>
              <span className="text-sm">4.9/5 rating</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};