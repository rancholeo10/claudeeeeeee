import React, { createContext, useContext, useEffect, useState } from 'react'
import { User, Session } from '@supabase/supabase-js'
import { supabase } from '../lib/supabase'
import type { Profile } from '../types/database'

interface AuthContextType {
  user: User | null
  profile: Profile | null
  session: Session | null
  loading: boolean
  signUp: (email: string, password: string) => Promise<{ error: any }>
  signIn: (email: string, password: string) => Promise<{ error: any }>
  signOut: () => Promise<void>
  updateProfile: (updates: Partial<Profile>) => Promise<{ error: any }>
  resetPassword: (email: string) => Promise<{ error: any }>
  updatePassword: (password: string) => Promise<{ error: any }>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [profile, setProfile] = useState<Profile | null>(null)
  const [session, setSession] = useState<Session | null>(null)
  const [loading, setLoading] = useState(true)
  const [hasInitialized, setHasInitialized] = useState(false)

  useEffect(() => {
    let isMounted = true

    // Get initial session
    const initializeAuth = async () => {
      try {
        // If we've already initialized once, reduce loading time
        if (hasInitialized) {
          const quickTimeout = setTimeout(() => {
            if (isMounted) setLoading(false)
          }, 50) // Super fast for returning users - 50ms
        }

        const { data: { session }, error } = await supabase.auth.getSession()
        
        if (!isMounted) return

        if (error) {
          console.error('Error getting session:', error)
          setSession(null)
          setUser(null)
          setProfile(null)
          setLoading(false)
          setHasInitialized(true)
          return
        }

        setSession(session)
        setUser(session?.user ?? null)
        
        if (session?.user) {
          await fetchProfile(session.user.id)
        } else {
          setProfile(null)
          setLoading(false)
        }
        setHasInitialized(true)
      } catch (error) {
        console.error('Error initializing auth:', error)
        if (isMounted) {
          setSession(null)
          setUser(null)
          setProfile(null)
          setLoading(false)
          setHasInitialized(true)
        }
      }
    }

    // Listen for auth changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(async (event, session) => {
      console.log('Auth state change:', event, session?.user?.id)
      
      if (!isMounted) return

      setSession(session)
      setUser(session?.user ?? null)
      
      // Instant loading stop for auth state changes (like tab switching)
      setLoading(false)
      
      if (session?.user) {
        await fetchProfile(session.user.id)
      } else {
        setProfile(null)
      }
    })

    // Add timeout protection
    const timeoutId = setTimeout(() => {
      if (isMounted && loading) {
        console.warn('Auth initialization timed out')
        setLoading(false)
      }
    }, 500) // Reduced to 500ms (0.5 seconds)

    initializeAuth()

    return () => {
      isMounted = false
      subscription.unsubscribe()
      clearTimeout(timeoutId)
    }
  }, [])

  const fetchProfile = async (userId: string) => {
    console.log('🔍 Starting fetchProfile for userId:', userId)
    
    const timeoutId = setTimeout(() => {
      console.error('⏰ fetchProfile timed out after 3 seconds')
      setLoading(false)
    }, 500) // Reduced to 3 seconds
    
    try {
      setLoading(true) // Ensure loading is true when fetching
      console.log('📡 Fetching profile from database...')
      
      const { data, error } = await Promise.race([
        supabase
          .from('profiles')
          .select('*')
          .eq('id', userId)
          .single(),
        new Promise((_, reject) => 
          setTimeout(() => reject(new Error('Database query timeout')), 100) // Reduced to 2 seconds
        )
      ]) as any

      console.log('📊 Profile fetch result:', { data, error })

      if (error && error.code === 'PGRST116') {
        // Profile doesn't exist, create one
        console.log('❌ Profile not found, creating new profile')
        
        const { data: userData } = await supabase.auth.getUser()
        console.log('👤 Got user data:', userData)
        
        if (userData.user) {
          const newProfile = {
            id: userData.user.id,
            email: userData.user.email!,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
          }
          
          console.log('🆕 Creating new profile:', newProfile)
          
          const { data: createdProfile, error: createError } = await Promise.race([
            supabase
              .from('profiles')
              .insert(newProfile)
              .select('*')
              .single(),
            new Promise((_, reject) => 
              setTimeout(() => reject(new Error('Profile creation timeout')), 2000) // Reduced to 2 seconds
            )
          ]) as any
            
          console.log('✅ Profile creation result:', { createdProfile, createError })
            
          if (!createError && createdProfile) {
            console.log('🎉 Profile created successfully')
            setProfile(createdProfile)
          } else {
            console.error('❌ Error creating profile:', createError)
            setProfile(null)
          }
        }
      } else if (!error && data) {
        console.log('✅ Profile fetched successfully')
        setProfile(data)
      } else if (error) {
        console.error('❌ Error fetching profile:', error)
        setProfile(null)
      }
    } catch (error) {
      console.error('💥 Unexpected error in fetchProfile:', error)
      setProfile(null)
    } finally {
      clearTimeout(timeoutId)
      // Always set loading to false, regardless of success or failure
      console.log('🏁 Finished fetchProfile, setting loading to false')
      setLoading(false)
    }
  }

  const signUp = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    })
    return { error }
  }

  const signIn = async (email: string, password: string) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    })
    return { error }
  }

  const signOut = async () => {
    setLoading(true)
    try {
      await supabase.auth.signOut()
    } catch (error) {
      console.error('Error signing out:', error)
    } finally {
      setLoading(false)
    }
  }

  const updateProfile = async (updates: Partial<Profile>) => {
    if (!user) return { error: new Error('Not authenticated') }
    
    const { data, error } = await supabase
      .from('profiles')
      .update({ ...updates, updated_at: new Date().toISOString() })
      .eq('id', user.id)
      .select('*')
      .single()
      
    if (!error && data) {
      setProfile(data)
    }
    
    return { error }
  }

  const resetPassword = async (email: string) => {
  const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`,
  })
  return { error }
}

const updatePassword = async (password: string) => {
  const { data, error } = await supabase.auth.updateUser({
    password: password,
  })
  return { error }
}

  const value = {
    user,
    profile,
    session,
    loading,
    signUp,
    signIn,
    signOut,
    updateProfile,
    resetPassword,
    updatePassword,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}