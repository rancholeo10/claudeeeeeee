import { Plus, Bot, Search, Zap } from "lucide-react";

export const HowItWorksSection = () => {
  const steps = [
    {
      icon: Plus,
      title: "Add Your Chats",
      description: "Simply paste URLs from ChatGPT, Claude, Gemini, or any AI platform with custom titles."
    },
    {
      icon: Bot,
      title: "Auto-Categorization",
      description: "Our smart system automatically detects and organizes your chats by AI platform."
    },
    {
      icon: Search,
      title: "Search & Filter",
      description: "Use powerful search and filtering to find exactly what you're looking for instantly."
    },
    {
      icon: Zap,
      title: "Access Instantly",
      description: "Click any chat to open it in a new tab and continue your AI conversations seamlessly."
    }
  ];

  return (
    <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-secondary">
      <div className="container mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 mb-6">
            <Zap className="h-4 w-4 text-primary" />
            <span className="text-sm text-foreground/80">Simple Process</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-bold mb-6">
            <span className="text-foreground">How </span>
            <span className="bg-gradient-primary bg-clip-text text-transparent">
              LLM Era
            </span>
            <span className="text-foreground"> Works</span>
          </h2>
          <p className="text-xl text-foreground/70 max-w-3xl mx-auto">
            Get started in minutes with our intuitive workflow
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div 
              key={index}
              className="text-center animate-slide-up"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Step Number */}
              <div className="relative mb-6">
                <div className="w-20 h-20 mx-auto rounded-full glass border-2 border-primary/30 flex items-center justify-center group-hover:scale-110 transition-spring">
                  <step.icon className="h-8 w-8 text-primary" />
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center text-background text-sm font-bold">
                  {index + 1}
                </div>
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 text-foreground">
                {step.title}
              </h3>
              <p className="text-foreground/70 leading-relaxed">
                {step.description}
              </p>

              {/* Connector Line (except for last item) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-full w-full h-px bg-gradient-to-r from-primary/50 to-transparent transform translate-x-4"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};