import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search, LogOut, Zap, ExternalLink, Edit, Trash2, Bot } from "lucide-react";
import { ChatModal } from "./ChatModal";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import { useChats } from "@/hooks/useChats";

interface DashboardProps {
  onLogout: () => void;
}

export const Dashboard = ({ onLogout }: DashboardProps) => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingChat, setEditingChat] = useState<any>(null);
  
  const { user, profile } = useAuth();
  const { chats, providers, loading, addChat, updateChat, deleteChat, getChatsByProvider } = useChats();
  const { toast } = useToast();

  // Detect AI platform from URL
  const detectPlatform = (url: string): string => {
    if (url.includes("chat.openai.com") || url.includes("chatgpt.com")) return "chatgpt";
    if (url.includes("claude.ai")) return "claude";
    if (url.includes("gemini.google.com") || url.includes("bard.google.com")) return "gemini";
    if (url.includes("perplexity.ai")) return "perplexity";
    if (url.includes("deepseek.com") || url.includes("chat.deepseek.com")) return "deepseek";
    if (url.includes("anthropic.com")) return "claude";
    if (url.includes("mistral.ai")) return "mistral";
    if (url.includes("huggingface.co")) return "huggingface";
    if (url.includes("cohere.ai") || url.includes("cohere.com")) return "cohere";
    if (url.includes("poe.com")) return "poe";
    if (url.includes("character.ai")) return "character";
    if (url.includes("you.com")) return "you";
    if (url.includes("bing.com/chat")) return "bing";
    return "other";
  };

  // Find provider ID by platform slug, with automatic fallback to "Other"
  const findProviderBySlug = (slug: string) => {
    const provider = providers.find(p => p.slug === slug);
    if (provider) {
      return provider.id;
    }
    
    // If no specific provider found, look for an "other" provider
    const otherProvider = providers.find(p => p.slug === "other" || p.name.toLowerCase() === "other");
    if (otherProvider) {
      return otherProvider.id;
    }
    
    // If no "other" provider exists, fallback to first provider (this shouldn't happen if DB is properly set up)
    console.warn(`No provider found for slug: ${slug}, falling back to first available provider`);
    return providers[0]?.id || null;
  };

  // Add or update chat
  const handleSaveChat = async (title: string, url: string) => {
    const platformSlug = detectPlatform(url);
    const providerId = findProviderBySlug(platformSlug);

    if (!providerId) {
      toast({
        title: "Error",
        description: "Unable to determine AI provider. Please contact support.",
        variant: "destructive"
      });
      return;
    }

    try {
      if (editingChat) {
        const { error } = await updateChat(editingChat.id, { title, chat_url: url });
        if (error) {
          toast({
            title: "Error updating chat",
            description: error,
            variant: "destructive"
          });
        } else {
          toast({
            title: "Chat updated successfully",
            description: "Your AI chat has been updated."
          });
        }
      } else {
        const { error } = await addChat(title, url, providerId);
        if (error) {
          toast({
            title: "Error saving chat",
            description: error,
            variant: "destructive"
          });
        } else {
          const platformName = platformSlug === "other" ? "Other" : 
                              platformSlug.charAt(0).toUpperCase() + platformSlug.slice(1);
          toast({
            title: "Chat saved successfully",
            description: `Your ${platformName} chat has been added to your library.`
          });
        }
      }
      setIsModalOpen(false);
      setEditingChat(null);
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong. Please try again.",
        variant: "destructive"
      });
    }
  };

  // Delete chat
  const handleDeleteChat = async (id: string, title: string) => {
    if (!confirm(`Are you sure you want to delete "${title}"?`)) return;

    const { error } = await deleteChat(id);
    if (error) {
      toast({
        title: "Error deleting chat",
        description: error,
        variant: "destructive"
      });
    } else {
      toast({
        title: "Chat deleted",
        description: "The chat has been removed from your library."
      });
    }
  };

  // Open chat in new tab
  const handleOpenChat = (url: string) => {
    window.open(url, '_blank');
  };

  // Filter chats based on search and active tab
  const filteredChats = chats.filter(chat => {
    const matchesSearch = chat.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         chat.ai_provider.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTab = activeTab === "all" || chat.ai_provider.slug === activeTab;
    return matchesSearch && matchesTab;
  });

  // Get platform counts with dynamic counting
  const getUniqueProviders = () => {
    const uniqueProviders = new Set();
    chats.forEach(chat => {
      uniqueProviders.add(chat.ai_provider.slug);
    });
    return Array.from(uniqueProviders);
  };

  const platformCounts = {
    all: chats.length,
    chatgpt: chats.filter(chat => chat.ai_provider.slug === "chatgpt").length,
    claude: chats.filter(chat => chat.ai_provider.slug === "claude").length,
    gemini: chats.filter(chat => chat.ai_provider.slug === "gemini").length,
    perplexity: chats.filter(chat => chat.ai_provider.slug === "perplexity").length,
    other: chats.filter(chat => 
      !["chatgpt", "claude", "gemini", "perplexity"].includes(chat.ai_provider.slug)
    ).length,
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-hero flex items-center justify-center">
        <div className="text-center animate-fade-in">
          <div className="p-4 rounded-lg bg-gradient-primary w-fit mx-auto mb-4 animate-glow">
            <div className="h-8 w-8 text-background animate-spin">⚡</div>
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">Loading Dashboard</h2>
          <p className="text-foreground/70">Fetching your saved chats...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-hero">
      {/* Header */}
      <header className="glass border-b border-border/50 sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-2">
              <div className="p-2 rounded-lg bg-gradient-primary">
                <Zap className="h-6 w-6 text-background" />
              </div>
              <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
                LLM Era
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <span className="hidden sm:block text-foreground/70 text-sm">
                Welcome, {profile?.email || user?.email}
              </span>
              <Button 
                variant="hero" 
                onClick={() => setIsModalOpen(true)}
                className="hidden sm:flex"
              >
                <Plus className="h-4 w-4" />
                Add Chat
              </Button>
              <Button variant="ghost" size="icon" onClick={onLogout}>
                <LogOut className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
            Welcome to your AI Dashboard
          </h1>
          <p className="text-foreground/70 text-lg">
            Organize and access all your AI conversations in one place
          </p>
        </div>

        {/* Search and Actions */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
            <Input
              placeholder="Search chats, platforms, or keywords..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 glass"
            />
          </div>
          <Button 
            variant="hero" 
            onClick={() => setIsModalOpen(true)}
            className="sm:hidden"
          >
            <Plus className="h-4 w-4" />
            Add Chat
          </Button>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="glass border border-border/50 p-1">
            <TabsTrigger value="all" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              All ({platformCounts.all})
            </TabsTrigger>
            <TabsTrigger value="chatgpt" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              ChatGPT ({platformCounts.chatgpt})
            </TabsTrigger>
            <TabsTrigger value="claude" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Claude ({platformCounts.claude})
            </TabsTrigger>
            <TabsTrigger value="gemini" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Gemini ({platformCounts.gemini})
            </TabsTrigger>
            <TabsTrigger value="perplexity" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
              Perplexity ({platformCounts.perplexity})
            </TabsTrigger>
            {platformCounts.other > 0 && (
              <TabsTrigger value="other" className="data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">
                Others ({platformCounts.other})
              </TabsTrigger>
            )}
          </TabsList>

          <TabsContent value={activeTab} className="space-y-4">
            {filteredChats.length === 0 ? (
              <div className="text-center py-12">
                <Bot className="h-16 w-16 text-foreground/30 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {chats.length === 0 ? "No chats yet" : "No chats found"}
                </h3>
                <p className="text-foreground/70 mb-6">
                  {chats.length === 0 
                    ? "Start by adding your first AI conversation to get organized!"
                    : "Try adjusting your search or switching to a different tab."
                  }
                </p>
                {chats.length === 0 && (
                  <Button variant="hero" onClick={() => setIsModalOpen(true)}>
                    <Plus className="h-4 w-4" />
                    Add Your First Chat
                  </Button>
                )}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredChats.map((chat, index) => (
                  <div
                    key={chat.id}
                    className="p-6 rounded-xl glass border border-border/50 hover-lift transition-spring animate-slide-up"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground mb-2 line-clamp-2">
                          {chat.title}
                        </h3>
                        <div className="flex items-center gap-2 mb-2">
                          <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
                            {chat.ai_provider.name}
                          </span>
                        </div>
                        <p className="text-foreground/60 text-sm">
                          Added {new Date(chat.created_at).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <Button
                        variant="hero"
                        size="sm"
                        className="flex-1"
                        onClick={() => handleOpenChat(chat.chat_url)}
                      >
                        <ExternalLink className="h-4 w-4" />
                        Open
                      </Button>
                      <Button
                        variant="glass"
                        size="sm"
                        onClick={() => {
                          setEditingChat(chat);
                          setIsModalOpen(true);
                        }}
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="glass"
                        size="sm"
                        onClick={() => handleDeleteChat(chat.id, chat.title)}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Chat Modal */}
      <ChatModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingChat(null);
        }}
        onSave={handleSaveChat}
        editingChat={editingChat ? {
          id: editingChat.id,
          title: editingChat.title,
          url: editingChat.chat_url,
          platform: editingChat.ai_provider.name,
          createdAt: editingChat.created_at
        } : null}
      />
    </div>
  );
};