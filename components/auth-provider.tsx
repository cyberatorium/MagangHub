"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

interface User {
  id: string
  name: string
  email: string
  type: "intern" | "mentor" | "admin"
  avatar?: string
  company?: string
  position?: string
  department?: string
  startDate?: string
  phone?: string
}

interface AuthContextType {
  user: User | null
  login: (email: string, password: string, userType: "intern" | "mentor" | "admin") => Promise<void>
  register: (name: string, email: string, password: string, userType: "intern" | "mentor" | "admin") => Promise<void>
  logout: () => void
  isLoading: boolean
  updateProfile: (updates: Partial<User>) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for existing session
    const savedUser = localStorage.getItem("maganghub-user")
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string, userType: "intern" | "mentor" | "admin") => {
    setIsLoading(true)
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call

      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name: email.split("@")[0].replace(/[0-9]/g, "").replace(/\./g, " "),
        email,
        type: userType,
        company:
          userType === "admin" ? "PT. Tech Indonesia" : userType === "mentor" ? "PT. Digital Solutions" : undefined,
        position: userType === "admin" ? "HR Manager" : userType === "mentor" ? "Senior Developer" : "Intern",
        department: userType === "admin" ? "Human Resources" : "Technology",
        startDate: new Date().toISOString().split("T")[0],
        phone: "+62 812-3456-7890",
      }

      setUser(mockUser)
      localStorage.setItem("maganghub-user", JSON.stringify(mockUser))
    } catch (error) {
      throw new Error("Login failed")
    } finally {
      setIsLoading(false)
    }
  }

  const register = async (name: string, email: string, password: string, userType: "intern" | "mentor" | "admin") => {
    setIsLoading(true)
    try {
      // TODO: Replace with actual API call
      await new Promise((resolve) => setTimeout(resolve, 1000)) // Simulate API call

      const mockUser: User = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        email,
        type: userType,
        company:
          userType === "admin" ? "PT. Tech Indonesia" : userType === "mentor" ? "PT. Digital Solutions" : undefined,
        position: userType === "admin" ? "HR Manager" : userType === "mentor" ? "Senior Developer" : "Intern",
        department: userType === "admin" ? "Human Resources" : "Technology",
        startDate: new Date().toISOString().split("T")[0],
        phone: "+62 812-3456-7890",
      }

      setUser(mockUser)
      localStorage.setItem("maganghub-user", JSON.stringify(mockUser))
    } catch (error) {
      throw new Error("Registration failed")
    } finally {
      setIsLoading(false)
    }
  }

  const updateProfile = (updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates }
      setUser(updatedUser)
      localStorage.setItem("maganghub-user", JSON.stringify(updatedUser))
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("maganghub-user")
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading, updateProfile }}>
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
