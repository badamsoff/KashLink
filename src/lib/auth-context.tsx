"use client"

import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { useRouter } from "next/navigation"
import { getDemoUser, setDemoUser, clearDemoUser, DemoUser, generateId } from "./store"

interface AuthContextType {
  user: DemoUser | null
  isLoading: boolean
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>
  signup: (email: string, password: string, name: string) => Promise<{ success: boolean; error?: string }>
  logout: () => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<DemoUser | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Check for existing session
    const storedUser = getDemoUser()
    setUser(storedUser)
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    try {
      // Simulate login - in demo mode, we just create a user
      // In production, this would authenticate with Supabase
      const demoUser: DemoUser = {
        id: generateId(),
        email,
        name: email.split("@")[0]
      }

      setDemoUser(demoUser)
      setUser(demoUser)

      return { success: true }
    } catch (error) {
      return { success: false, error: "Erreur de connexion" }
    }
  }

  const signup = async (email: string, password: string, name: string) => {
    try {
      const demoUser: DemoUser = {
        id: generateId(),
        email,
        name
      }

      setDemoUser(demoUser)
      setUser(demoUser)

      return { success: true }
    } catch (error) {
      return { success: false, error: "Erreur d'inscription" }
    }
  }

  const logout = () => {
    clearDemoUser()
    setUser(null)
    router.push("/")
  }

  return (
    <AuthContext.Provider value={{ user, isLoading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
