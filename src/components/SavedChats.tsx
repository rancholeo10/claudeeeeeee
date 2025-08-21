import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Plus, ExternalLink, Trash2, Edit, MessageSquare } from 'lucide-react';
import { useChats } from '@/hooks/useChats';
import { useToast } from '@/hooks/use-toast';

export const SavedChats: React.FC = () => {
  const { chats, providers, loading, addChat, updateChat, deleteChat, getChatsByProvider } = useChats();
  const { toast } = useToast();
  
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [selectedProviderId, setSelectedProviderId] = useState('');
  const [chatTitle, setChatTitle] = useState('');
  const [chatUrl, setChatUrl] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleAddChat = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedProviderId || !chatTitle || !chatUrl) return;

    setIsSubmitting(true);
    const { error } = await addChat(chatTitle, chatUrl, selectedProviderId);
    
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Chat Saved!",
        description: "Your chat has been saved successfully.",
      });
      setIsAddDialogOpen(false);
      setChatTitle('');
      setChatUrl('');
      setSelectedProviderId('');
    }
    setIsSubmitting(false);
  };

  const handleDeleteChat = async (chatId: string, chatTitle: string) => {
    if (!confirm(`Are you sure you want to delete "${chatTitle}"?`)) return;

    const { error } = await deleteChat(chatId);
    if (error) {
      toast({
        title: "Error",
        description: error,
        variant: "destructive",
      });
    } else {
      toast({
        title: "Chat Deleted",
        description: "The chat has been removed.",
      });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Saved Chats</h1>
          <p className="text-foreground/70 mt-2">
            Organize and access your AI conversations across different platforms
          </p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              Add Chat
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Save New Chat</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleAddChat} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="provider">AI Provider</Label>
                <select
                  id="provider"
                  value={selectedProviderId}
                  onChange={(e) => setSelectedProviderId(e.target.value)}
                  className="w-full p-2 border border-border rounded-md bg-background"
                  required
                >
                  <option value="">Select AI Provider</option>
                  {providers.map((provider) => (
                    <option key={provider.id} value={provider.id}>
                      {provider.name}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="title">Chat Title</Label>
                <Input
                  id="title"
                  value={chatTitle}
                  onChange={(e) => setChatTitle(e.target.value)}
                  placeholder="Enter a descriptive title"
                  required
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="url">Chat URL</Label>
                <Input
                  id="url"
                  type="url"
                  value={chatUrl}
                  onChange={(e) => setChatUrl(e.target.value)}
                  placeholder="https://..."
                  required
                />
              </div>
              
              <div className="flex justify-end gap-2">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setIsAddDialogOpen(false)}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>
                <Button type="submit" disabled={isSubmitting}>
                  {isSubmitting ? "Saving..." : "Save Chat"}
                </Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <Tabs defaultValue={providers[0]?.slug || 'chatgpt'} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {providers.map((provider) => (
            <TabsTrigger key={provider.id} value={provider.slug}>
              {provider.name}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {providers.map((provider) => {
          const providerChats = getChatsByProvider(provider.slug);
          
          return (
            <TabsContent key={provider.id} value={provider.slug} className="mt-6">
              {providerChats.length === 0 ? (
                <Card>
                  <CardContent className="flex flex-col items-center justify-center py-12">
                    <MessageSquare className="h-12 w-12 text-muted-foreground mb-4" />
                    <h3 className="text-lg font-medium text-foreground mb-2">
                      No {provider.name} chats saved yet
                    </h3>
                    <p className="text-foreground/70 text-center mb-4">
                      Start by saving your first {provider.name} conversation
                    </p>
                    <Button onClick={() => setIsAddDialogOpen(true)}>
                      <Plus className="h-4 w-4 mr-2" />
                      Add {provider.name} Chat
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {providerChats.map((chat) => (
                    <Card key={chat.id} className="group">
                      <CardHeader className="pb-3">
                        <CardTitle className="text-lg line-clamp-2">
                          {chat.title}
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="flex items-center justify-between">
                          <span className="text-sm text-foreground/60">
                            {new Date(chat.created_at).toLocaleDateString()}
                          </span>
                          <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => window.open(chat.chat_url, '_blank')}
                            >
                              <ExternalLink className="h-4 w-4" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => handleDeleteChat(chat.id, chat.title)}
                            >
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </TabsContent>
          );
        })}
      </Tabs>
    </div>
  );
};