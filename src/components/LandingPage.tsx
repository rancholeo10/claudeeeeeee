import { useState } from "react";
import { Navigation } from "./Navigation";
import { HeroSection } from "./HeroSection";
import { FeaturesSection } from "./FeaturesSection";
import { HowItWorksSection } from "./HowItWorksSection";
import { TestimonialsSection } from "./TestimonialsSection";
import { PricingSection } from "./PricingSection";
import { Footer } from "./Footer";
import { AuthModal } from "./AuthModal";

export const LandingPage = () => {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleAuthOpen = () => {
    setIsAuthModalOpen(true);
  };

  const handleAuthClose = () => {
    setIsAuthModalOpen(false);
  };

  return (
    <div className="min-h-screen">
      <Navigation onAuthOpen={handleAuthOpen} />
      <HeroSection onAuthOpen={handleAuthOpen} />
      <FeaturesSection />
      <HowItWorksSection />
      <TestimonialsSection />
      <PricingSection onAuthOpen={handleAuthOpen} />
      <Footer />
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={handleAuthClose}
      />
    </div>
  );
};