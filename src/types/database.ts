export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          created_at: string
          updated_at: string
          username?: string
          avatar_url?: string
        }
        Insert: {
          id: string
          email: string
          created_at?: string
          updated_at?: string
          username?: string
          avatar_url?: string
        }
        Update: {
          id?: string
          email?: string
          created_at?: string
          updated_at?: string
          username?: string
          avatar_url?: string
        }
      }
      ai_providers: {
        Row: {
          id: string
          name: string
          slug: string
          icon_url?: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          slug: string
          icon_url?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          slug?: string
          icon_url?: string
          created_at?: string
        }
      }
      saved_chats: {
        Row: {
          id: string
          user_id: string
          ai_provider_id: string
          title: string
          chat_url: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id: string
          ai_provider_id: string
          title: string
          chat_url: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          ai_provider_id?: string
          title?: string
          chat_url?: string
          created_at?: string
          updated_at?: string
        }
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
  }
}

// Helper types for easier use
export type Profile = Database['public']['Tables']['profiles']['Row']
export type AIProvider = Database['public']['Tables']['ai_providers']['Row']
export type SavedChat = Database['public']['Tables']['saved_chats']['Row']
export type SavedChatWithProvider = SavedChat & {
  ai_provider: AIProvider
}