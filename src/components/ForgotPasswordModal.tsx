import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Mail, ArrowLeft, Check } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

interface ForgotPasswordModalProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToLogin: () => void;
}

export const ForgotPasswordModal = ({ isOpen, onClose, onBackToLogin }: ForgotPasswordModalProps) => {
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [emailSent, setEmailSent] = useState(false);
  
  const { resetPassword } = useAuth();
  const { toast } = useToast();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!email || !email.includes('@')) {
      toast({
        title: "Invalid Email",
        description: "Please enter a valid email address.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const { error } = await resetPassword(email);
      
      if (error) {
        console.error('Reset password error:', error);
        toast({
          title: "Error",
          description: error.message || "Failed to send reset email. Please try again.",
          variant: "destructive",
        });
      } else {
        setEmailSent(true);
        toast({
          title: "Reset Email Sent!",
          description: "Check your email for password reset instructions.",
        });
      }
    } catch (error) {
      console.error('Unexpected error:', error);
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleClose = () => {
    setEmail("");
    setEmailSent(false);
    onClose();
  };

  const handleBackToLogin = () => {
    setEmail("");
    setEmailSent(false);
    onBackToLogin();
  };

  if (emailSent) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
        <div className="relative w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card animate-scale-in">
          <button
            onClick={handleClose}
            className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-smooth"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="text-center">
            <div className="p-3 rounded-lg bg-green-500/10 w-fit mx-auto mb-4">
              <Check className="h-6 w-6 text-green-500" />
            </div>
            
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Check Your Email
            </h2>
            
            <p className="text-foreground/70 mb-6">
              We've sent password reset instructions to:
            </p>
            
            <p className="text-foreground font-medium mb-8 p-3 rounded-lg bg-muted/50">
              {email}
            </p>
            
            <div className="space-y-3">
              <p className="text-sm text-foreground/60">
                Didn't receive the email? Check your spam folder or try again in a few minutes.
              </p>
              
              <Button
                onClick={handleBackToLogin}
                variant="hero"
                className="w-full"
              >
                Back to Sign In
              </Button>
              
              <Button
                onClick={() => setEmailSent(false)}
                variant="outline"
                className="w-full"
              >
                Try Different Email
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card animate-scale-in">
        <button
          onClick={handleClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-smooth"
          disabled={isLoading}
        >
          <X className="h-5 w-5" />
        </button>

        <div className="text-center mb-8">
          <div className="p-3 rounded-lg bg-gradient-primary w-fit mx-auto mb-4">
            <Mail className="h-6 w-6 text-background" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Forgot Password?
          </h2>
          <p className="text-foreground/70">
            Enter your email address and we'll send you instructions to reset your password.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="reset-email" className="text-foreground">Email Address</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="reset-email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 glass"
                required
                disabled={isLoading}
                autoFocus
              />
            </div>
          </div>

          <Button
            type="submit"
            variant="hero"
            className="w-full"
            disabled={isLoading || !email}
          >
            {isLoading ? "Sending..." : "Send Reset Instructions"}
          </Button>
        </form>

        <div className="text-center mt-6">
          <button
            onClick={handleBackToLogin}
            className="inline-flex items-center text-sm text-primary hover:text-primary-glow transition-smooth font-medium disabled:opacity-50"
            disabled={isLoading}
          >
            <ArrowLeft className="h-4 w-4 mr-1" />
            Back to Sign In
          </button>
        </div>
      </div>
    </div>
  );
};