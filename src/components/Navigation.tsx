import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Menu, X, Zap } from "lucide-react";

interface NavigationProps {
  onAuthOpen: () => void;
}

export const Navigation = ({ onAuthOpen }: NavigationProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
    setIsMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-lg bg-gradient-primary">
              <Zap className="h-6 w-6 text-background" />
            </div>
            <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              LLM Era
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <button 
              onClick={() => scrollToSection('features')}
              className="text-foreground/80 hover:text-foreground transition-smooth"
            >
              Features
            </button>
            <button 
              onClick={() => scrollToSection('how-it-works')}
              className="text-foreground/80 hover:text-foreground transition-smooth"
            >
              How it Works
            </button>
            <button 
              onClick={() => scrollToSection('pricing')}
              className="text-foreground/80 hover:text-foreground transition-smooth"
            >
              Pricing
            </button>
            <Button variant="glass" onClick={onAuthOpen}>
              Sign In
            </Button>
            <Button variant="hero" onClick={onAuthOpen}>
              Get Started
            </Button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden animate-slide-up">
            <div className="px-2 pt-2 pb-3 space-y-1 glass rounded-lg mt-2 border border-border/50">
              <button 
                onClick={() => scrollToSection('features')}
                className="block px-3 py-2 text-foreground/80 hover:text-foreground transition-smooth w-full text-left"
              >
                Features
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="block px-3 py-2 text-foreground/80 hover:text-foreground transition-smooth w-full text-left"
              >
                How it Works
              </button>
              <button 
                onClick={() => scrollToSection('pricing')}
                className="block px-3 py-2 text-foreground/80 hover:text-foreground transition-smooth w-full text-left"
              >
                Pricing
              </button>
              <div className="px-3 py-2 space-y-2">
                <Button variant="glass" className="w-full" onClick={onAuthOpen}>
                  Sign In
                </Button>
                <Button variant="hero" className="w-full" onClick={onAuthOpen}>
                  Get Started
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};