import { Check, Zap, Crown, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

interface PricingSectionProps {
  onAuthOpen: () => void;
}

export const PricingSection = ({ onAuthOpen }: PricingSectionProps) => {
  const plans = [
    {
      name: "Free",
      icon: Zap,
      price: "$0",
      period: "forever",
      description: "Perfect for getting started",
      features: [
        "Up to 50 saved chats",
        "Basic search functionality", 
        "3 AI platform categories",
        "Standard support"
      ],
      popular: false,
      buttonText: "Get Started Free",
      buttonVariant: "glass" as const
    },
    {
      name: "Pro",
      icon: Crown,
      price: "$9",
      period: "month",
      description: "For power users and professionals",
      features: [
        "Unlimited saved chats",
        "Advanced search & filters",
        "All AI platform categories",
        "Custom tags & labels",
        "Priority support",
        "Export functionality"
      ],
      popular: true,
      buttonText: "Start Pro Trial",
      buttonVariant: "hero" as const
    },
    {
      name: "Team",
      icon: Rocket,
      price: "$19",
      period: "month",
      description: "For teams and organizations",
      features: [
        "Everything in Pro",
        "Team collaboration",
        "Shared chat libraries",
        "Admin dashboard",
        "SSO integration",
        "24/7 support"
      ],
      popular: false,
      buttonText: "Contact Sales",
      buttonVariant: "glass" as const
    }
  ];

  return (
    <section id="pricing" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-secondary">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Crown className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground/80">Simple Pricing</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            <span className="text-foreground">Choose Your </span>
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Perfect Plan
            </span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto mb-8">
            Start free and upgrade as your AI workflow grows
          </p>

          {/* Billing Toggle - Commented out for now as requested */}
          {/* <div className="flex items-center justify-center gap-4">
            <span className="text-foreground/60">Monthly</span>
            <div className="w-12 h-6 bg-muted rounded-full p-1">
              <div className="w-4 h-4 bg-primary rounded-full"></div>
            </div>
            <span className="text-foreground/60">Yearly <span className="text-primary text-sm">(Save 20%)</span></span>
          </div> */}
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative p-8 rounded-xl border transition-spring hover-lift animate-slide-up ${
                plan.popular 
                  ? 'glass border-primary/50 shadow-glow' 
                  : 'glass border-border/50'
              }`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <div className="px-4 py-2 bg-gradient-primary rounded-full text-background text-sm font-semibold">
                    Most Popular
                  </div>
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <div className="p-3 rounded-lg bg-gradient-primary w-fit mx-auto mb-4">
                  <plan.icon className="h-6 w-6 text-background" />
                </div>
                <h3 className="text-2xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-foreground/60 mb-4">
                  {plan.description}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-foreground">
                    {plan.price}
                  </span>
                  <span className="text-foreground/60">
                    /{plan.period}
                  </span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center gap-3">
                    <Check className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground/80">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA Button */}
              <Button 
                variant={plan.buttonVariant}
                className="w-full"
                onClick={onAuthOpen}
              >
                {plan.buttonText}
              </Button>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <p className="text-foreground/60 mb-4">
            Need a custom solution? We'd love to help.
          </p>
          <Button variant="glass">
            Contact Us
          </Button>
        </div>
      </div>
    </section>
  );
};