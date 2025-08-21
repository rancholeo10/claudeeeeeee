import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabase'
import { useAuth } from '../contexts/AuthContext'
import type { SavedChat, SavedChatWithProvider, AIProvider } from '../types/database'

export const useChats = () => {
  const { user } = useAuth()
  const [chats, setChats] = useState<SavedChatWithProvider[]>([])
  const [providers, setProviders] = useState<AIProvider[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Fetch AI providers
  const fetchProviders = async () => {
    const { data, error } = await supabase
      .from('ai_providers')
      .select('*')
      .order('name')

    if (error) {
      console.error('Error fetching providers:', error)
    } else {
      setProviders(data || [])
    }
  }

  // Fetch user's saved chats
  const fetchChats = async () => {
    if (!user) return

    setLoading(true)
    setError(null)

    try {
      const { data, error } = await supabase
        .from('saved_chats')
        .select(`
          *,
          ai_provider:ai_providers(*)
        `)
        .eq('user_id', user.id)
        .order('created_at', { ascending: false })

      if (error) {
        setError(error.message)
      } else {
        setChats(data || [])
      }
    } catch (err) {
      setError('Failed to fetch chats')
    } finally {
      setLoading(false)
    }
  }

  // Add a new chat
  const addChat = async (title: string, chatUrl: string, aiProviderId: string) => {
    if (!user) return { error: 'Not authenticated' }

    const { data, error } = await supabase
      .from('saved_chats')
      .insert({
        user_id: user.id,
        ai_provider_id: aiProviderId,
        title,
        chat_url: chatUrl,
      })
      .select(`
        *,
        ai_provider:ai_providers(*)
      `)
      .single()

    if (error) {
      return { error: error.message }
    }

    // Add to local state
    setChats(prev => [data, ...prev])
    return { data, error: null }
  }

  // Update a chat
  const updateChat = async (chatId: string, updates: { title?: string; chat_url?: string }) => {
    if (!user) return { error: 'Not authenticated' }

    const { data, error } = await supabase
      .from('saved_chats')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', chatId)
      .eq('user_id', user.id)
      .select(`
        *,
        ai_provider:ai_providers(*)
      `)
      .single()

    if (error) {
      return { error: error.message }
    }

    // Update local state
    setChats(prev => prev.map(chat => chat.id === chatId ? data : chat))
    return { data, error: null }
  }

  // Delete a chat
  const deleteChat = async (chatId: string) => {
    if (!user) return { error: 'Not authenticated' }

    const { error } = await supabase
      .from('saved_chats')
      .delete()
      .eq('id', chatId)
      .eq('user_id', user.id)

    if (error) {
      return { error: error.message }
    }

    // Remove from local state
    setChats(prev => prev.filter(chat => chat.id !== chatId))
    return { error: null }
  }

  // Get chats by provider
  const getChatsByProvider = (providerSlug: string) => {
    return chats.filter(chat => chat.ai_provider.slug === providerSlug)
  }

  useEffect(() => {
    fetchProviders()
  }, [])

  useEffect(() => {
    if (user) {
      fetchChats()
    } else {
      setChats([])
    }
  }, [user])

  return {
    chats,
    providers,
    loading,
    error,
    addChat,
    updateChat,
    deleteChat,
    getChatsByProvider,
    refetch: fetchChats,
  }
}