import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Lock, Check, AlertCircle, Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";

export const ResetPasswordPage = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [hasValidSession, setHasValidSession] = useState(false);
  const [isCheckingSession, setIsCheckingSession] = useState(true);
  
  const { updatePassword, session } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    // Check if user has a valid session (came from email link)
    const checkSession = async () => {
      try {
        // Small delay to ensure auth state is settled
        setTimeout(() => {
          if (session?.user) {
            setHasValidSession(true);
          } else {
            setHasValidSession(false);
            toast({
              title: "Invalid Reset Link",
              description: "This password reset link is invalid or has expired.",
              variant: "destructive",
            });
          }
          setIsCheckingSession(false);
        }, 1000);
      } catch (error) {
        console.error('Error checking session:', error);
        setHasValidSession(false);
        setIsCheckingSession(false);
      }
    };

    checkSession();
  }, [session, toast]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!password || password.length < 6) {
      toast({
        title: "Invalid Password",
        description: "Password must be at least 6 characters long.",
        variant: "destructive",
      });
      return;
    }

    if (password !== confirmPassword) {
      toast({
        title: "Passwords Don't Match",
        description: "Please make sure both passwords are identical.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    
    try {
      const { error } = await updatePassword(password);
      
      if (error) {
        console.error('Update password error:', error);
        toast({
          title: "Error",
          description: error.message || "Failed to update password. Please try again.",
          variant: "destructive",
        });
      } else {
        setIsSuccess(true);
        toast({
          title: "Password Updated!",
          description: "Your password has been successfully updated.",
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

  const handleGoToApp = () => {
    // Redirect to your app's main page or dashboard
    window.location.href = "/"; // Adjust this based on your routing setup
  };

  // Loading state while checking session
  if (isCheckingSession) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card">
          <div className="text-center">
            <div className="p-3 rounded-lg bg-gradient-primary w-fit mx-auto mb-4 animate-pulse">
              <Zap className="h-6 w-6 text-background" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Verifying Reset Link
            </h2>
            <p className="text-foreground/70">
              Please wait while we verify your password reset request...
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Invalid session state
  if (!hasValidSession) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card">
          <div className="text-center">
            <div className="p-3 rounded-lg bg-red-500/10 w-fit mx-auto mb-4">
              <AlertCircle className="h-6 w-6 text-red-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Invalid Reset Link
            </h2>
            <p className="text-foreground/70 mb-6">
              This password reset link is invalid or has expired. Please request a new password reset.
            </p>
            <Button
              onClick={() => window.location.href = "/"}
              variant="hero"
              className="w-full"
            >
              Back to Sign In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Success state
  if (isSuccess) {
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-background">
        <div className="w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card">
          <div className="text-center">
            <div className="p-3 rounded-lg bg-green-500/10 w-fit mx-auto mb-4">
              <Check className="h-6 w-6 text-green-500" />
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Password Updated!
            </h2>
            <p className="text-foreground/70 mb-8">
              Your password has been successfully updated. You can now sign in with your new password.
            </p>
            <Button
              onClick={handleGoToApp}
              variant="hero"
              className="w-full"
            >
              Continue to App
            </Button>
          </div>
        </div>
      </div>
    );
  }

  // Reset password form
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card">
        <div className="text-center mb-8">
          <div className="p-3 rounded-lg bg-gradient-primary w-fit mx-auto mb-4">
            <Lock className="h-6 w-6 text-background" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Reset Your Password
          </h2>
          <p className="text-foreground/70">
            Enter your new password below to complete the reset process.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="new-password" className="text-foreground">New Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="new-password"
                type="password"
                placeholder="Enter your new password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 glass"
                required
                minLength={6}
                disabled={isLoading}
                autoFocus
              />
            </div>
            <p className="text-xs text-foreground/60">
              Password must be at least 6 characters long
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm-password" className="text-foreground">Confirm New Password</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="confirm-password"
                type="password"
                placeholder="Confirm your new password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="pl-10 glass"
                required
                minLength={6}
                disabled={isLoading}
              />
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="text-xs text-red-500">
                Passwords do not match
              </p>
            )}
          </div>

          <Button
            type="submit"
            variant="hero"
            className="w-full"
            disabled={
              isLoading || 
              !password || 
              !confirmPassword || 
              password.length < 6 || 
              password !== confirmPassword
            }
          >
            {isLoading ? "Updating Password..." : "Update Password"}
          </Button>
        </form>

        <div className="mt-6 p-4 rounded-lg bg-muted/50">
          <p className="text-xs text-foreground/60 text-center">
            🔒 Your password will be securely encrypted and stored. 
            Make sure to choose a strong password you haven't used elsewhere.
          </p>
        </div>
      </div>
    </div>
  );
};