import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Mail, Lock, User, Zap } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useToast } from "@/hooks/use-toast";
import { ForgotPasswordModal } from "./ForgotPasswordModal";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal = ({ isOpen, onClose }: AuthModalProps) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { signIn, signUp } = useAuth();
  const { toast } = useToast();

  const [showForgotPassword, setShowForgotPassword] = useState(false);

  if (!isOpen) return null;

  // Show forgot password modal if needed
  if (showForgotPassword) {
    return (
      <ForgotPasswordModal
        isOpen={true}
        onClose={onClose}
        onBackToLogin={() => setShowForgotPassword(false)}
      />
    );
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (isLogin) {
        const { error } = await signIn(email, password);
        if (error) {
          toast({
            title: "Sign In Failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Welcome back!",
            description: "You have successfully signed in.",
          });
          onClose();
        }
      } else {
        const { error } = await signUp(email, password);
        if (error) {
          toast({
            title: "Sign Up Failed",
            description: error.message,
            variant: "destructive",
          });
        } else {
          toast({
            title: "Account Created!",
            description: "Please check your email to verify your account.",
          });
          // Don't close modal, let user know to check email
          setIsLogin(true); // Switch to login mode
        }
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  // const handleDemoLogin = async () => {
  //   setIsLoading(true);
  //   const { error } = await signIn("demo@example.com", "demo123456");

  //   if (error) {
  //     toast({
  //       title: "Demo Login Failed",
  //       description:
  //         "Demo account not available. Please create your own account.",
  //       variant: "destructive",
  //     });
  //   } else {
  //     toast({
  //       title: "Demo Login Successful!",
  //       description: "Welcome to the demo account.",
  //     });
  //     onClose();
  //   }
  //   setIsLoading(false);
  // };

  const resetForm = () => {
    setEmail("");
    setPassword("");
    setName("");
  };

  const switchMode = () => {
    setIsLogin(!isLogin);
    resetForm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-smooth"
          disabled={isLoading}
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="p-3 rounded-lg bg-gradient-primary w-fit mx-auto mb-4">
            <Zap className="h-6 w-6 text-background" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {isLogin ? "Welcome Back" : "Create Account"}
          </h2>
          <p className="text-foreground/70">
            {isLogin
              ? "Sign in to access your AI conversation organizer"
              : "Join thousands of users organizing their AI workflows"}
          </p>
        </div>

        {/* Demo Login Button */}
        {/* <Button
          onClick={handleDemoLogin}
          variant="hero"
          className="w-full mb-6"
          disabled={isLoading}
        >
          {isLoading ? "Loading..." : "Try Demo Login"}
        </Button> */}

        {/* <div className="relative mb-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-border/50"></div>
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="px-4 bg-card text-foreground/60">
              Or continue with email
            </span>
          </div>
        </div> */}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {!isLogin && (
            <div className="space-y-2">
              <Label htmlFor="name" className="text-foreground">
                Full Name
              </Label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
                <Input
                  id="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="pl-10 glass"
                  required
                  disabled={isLoading}
                />
              </div>
            </div>
          )}

          <div className="space-y-2">
            <Label htmlFor="email" className="text-foreground">
              Email
            </Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="pl-10 glass"
                required
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password" className="text-foreground">
              Password
            </Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="password"
                type="password"
                placeholder={
                  isLogin
                    ? "Enter your password"
                    : "Create a password (min 6 characters)"
                }
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="pl-10 glass"
                required
                minLength={6}
                disabled={isLoading}
              />
            </div>
          </div>

          {isLogin && (
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  className="rounded border-border"
                  disabled={isLoading}
                />
                <span className="text-foreground/70">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setShowForgotPassword(true)}
                className="text-primary hover:text-primary-glow transition-smooth disabled:opacity-50"
                disabled={isLoading}
              >
                Forgot password?
              </button>
            </div>
          )}

          <Button
            type="submit"
            variant="hero"
            className="w-full"
            disabled={isLoading || !email || !password || password.length < 6}
          >
            {isLoading ? "Loading..." : isLogin ? "Sign In" : "Create Account"}
          </Button>
        </form>

        {/* Switch Mode */}
        <div className="text-center mt-6">
          <p className="text-foreground/60">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={switchMode}
              className="ml-1 text-primary hover:text-primary-glow transition-smooth font-medium disabled:opacity-50"
              disabled={isLoading}
            >
              {isLogin ? "Sign up" : "Sign in"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
