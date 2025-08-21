import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { LandingPage } from "@/components/LandingPage";
import { Dashboard } from "@/components/Dashboard";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

const Index = () => {
  const { user, loading, signOut } = useAuth();
  const navigate = useNavigate();
  const { toast } = useToast();

  // Redirect to dashboard if user is authenticated
  useEffect(() => {
    if (user && !loading) {
      // Optional: You can redirect to dashboard or show dashboard here
      // For now, let's show the dashboard on the same page
    }
  }, [user, loading, navigate]);

  const handleLogout = async () => {
    try {
      await signOut();
      toast({
        title: "Logged out successfully",
        description: "You've been logged out of LLM Era."
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to log out. Please try again.",
        variant: "destructive"
      });
    }
  };

  // Loading screen
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="p-4 rounded-lg bg-gradient-primary w-fit mx-auto mb-4 animate-glow">
            <div className="h-8 w-8 text-background animate-spin">⚡</div>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Loading LLM Era</h2>
          <p className="text-foreground/70">Preparing your AI workspace...</p>
        </div>
      </div>
    );
  }

  // Show dashboard if logged in, otherwise show landing page
  return user ? (
    <Dashboard onLogout={handleLogout} />
  ) : (
    <LandingPage />
  );
};

export default Index;