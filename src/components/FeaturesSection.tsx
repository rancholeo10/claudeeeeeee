import { Bot, Search, Zap, Globe, Shield, Sparkles } from "lucide-react";

export const FeaturesSection = () => {
  const features = [
    {
      icon: Bot,
      title: "Multi-Platform Support",
      description: "Seamlessly organize chats from ChatGPT, Claude, Gemini, and any other AI platform in one unified dashboard."
    },
    {
      icon: Zap,
      title: "Smart Auto-Detection",
      description: "Our intelligent system automatically detects and categorizes AI platforms from URLs, saving you time."
    },
    {
      icon: Search,
      title: "Powerful Search & Filter",
      description: "Find any conversation instantly with advanced search and filtering capabilities across all platforms."
    },
    {
      icon: Globe,
      title: "One-Click Access",
      description: "Open any saved chat conversation in a new tab with a single click for seamless workflow."
    },
    {
      icon: Shield,
      title: "Secure & Private",
      description: "Your data is encrypted and stored securely. We never access your actual AI conversations."
    },
    {
      icon: Sparkles,
      title: "Beautiful Interface",
      description: "Enjoy a modern, intuitive interface designed for productivity and aesthetic appeal."
    }
  ];

  return (
    <section id="features" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Sparkles className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground/80">Powerful Features</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              Everything You Need
            </span>
            <br />
            <span className="text-foreground">to Master AI Organization</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Discover the features that make LLM Era the ultimate AI conversation organizer
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-6 rounded-xl glass border border-border/50 hover-lift transition-spring animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="p-3 rounded-lg bg-gradient-primary w-fit mb-4 group-hover:scale-110 transition-spring">
                <feature.icon className="h-6 w-6 text-background" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {feature.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};