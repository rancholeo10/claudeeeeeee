import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { X, Link, Type, Sparkles } from "lucide-react";

interface Chat {
  id: string;
  title: string;
  url: string;
  platform: string;
  createdAt: string;
}

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (title: string, url: string) => void;
  editingChat?: Chat | null;
}

export const ChatModal = ({ isOpen, onClose, onSave, editingChat }: ChatModalProps) => {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  // Reset form when modal opens/closes or editing chat changes
  useEffect(() => {
    if (editingChat) {
      setTitle(editingChat.title);
      setUrl(editingChat.url);
    } else {
      setTitle("");
      setUrl("");
    }
  }, [editingChat, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !url.trim()) return;

    setIsLoading(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));
    
    onSave(title.trim(), url.trim());
    setIsLoading(false);
  };

  const detectPlatform = (url: string): string => {
    if (url.includes("chat.openai.com") || url.includes("chatgpt.com")) return "ChatGPT";
    if (url.includes("claude.ai")) return "Claude";
    if (url.includes("gemini.google.com") || url.includes("bard.google.com")) return "Gemini";
    if (url.includes("perplexity.ai")) return "Perplexity";
    if (url.includes("deepseek.com") || url.includes("chat.deepseek.com")) return "DeepSeek";
    if (url.includes("anthropic.com")) return "Claude";
    if (url.includes("mistral.ai")) return "Mistral";
    if (url.includes("huggingface.co")) return "Hugging Face";
    if (url.includes("cohere.ai") || url.includes("cohere.com")) return "Cohere";
    if (url.includes("poe.com")) return "Poe";
    if (url.includes("character.ai")) return "Character.AI";
    if (url.includes("you.com")) return "You.com";
    if (url.includes("bing.com/chat")) return "Bing Chat";
    return "Other";
  };

  const detectedPlatform = url ? detectPlatform(url) : "";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-md p-8 rounded-xl glass border border-border/50 shadow-card animate-scale-in">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-lg hover:bg-muted/50 transition-smooth"
        >
          <X className="h-5 w-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="p-3 rounded-lg bg-gradient-primary w-fit mx-auto mb-4">
            <Sparkles className="h-6 w-6 text-background" />
          </div>
          <h2 className="text-2xl font-bold text-foreground mb-2">
            {editingChat ? "Edit Chat" : "Add New Chat"}
          </h2>
          <p className="text-foreground/70">
            {editingChat 
              ? "Update your AI conversation details"
              : "Save your AI conversation for easy access later"
            }
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <Label htmlFor="title" className="text-foreground">Chat Title</Label>
            <div className="relative">
              <Type className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="title"
                type="text"
                placeholder="e.g., Marketing Strategy Discussion"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="pl-10 glass"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="url" className="text-foreground">Chat URL</Label>
            <div className="relative">
              <Link className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-foreground/50" />
              <Input
                id="url"
                type="url"
                placeholder="https://chat.openai.com/..."
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                className="pl-10 glass"
                required
              />
            </div>
            {detectedPlatform && (
              <div className="flex items-center gap-2 mt-2">
                <span className="text-sm text-foreground/60">Detected platform:</span>
                <span className="px-2 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary border border-primary/20">
                  {detectedPlatform}
                </span>
              </div>
            )}
          </div>

          <div className="flex gap-3">
            <Button
              type="button"
              variant="glass"
              className="flex-1"
              onClick={onClose}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="hero"
              className="flex-1"
              disabled={isLoading || !title.trim() || !url.trim()}
            >
              {isLoading ? "Saving..." : (editingChat ? "Update" : "Save")}
            </Button>
          </div>
        </form>

        {/* Tips */}
        <div className="mt-6 p-4 rounded-lg bg-muted/20 border border-border/30">
          <h4 className="font-medium text-foreground mb-2">💡 Pro Tips:</h4>
          <ul className="text-sm text-foreground/70 space-y-1">
            <li>• Use descriptive titles to find chats easily later</li>
            <li>• Copy the full URL from your browser's address bar</li>
            <li>• Supported: ChatGPT, Claude, Gemini, Perplexity, DeepSeek and others</li>
          </ul>
        </div>
      </div>
    </div>
  );
};