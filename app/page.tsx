"use client"

import type React from "react"

import { useState } from "react"
import { useAuth } from "@/components/auth-provider"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { GraduationCap, Users, Building2, Mail, Lock, User } from "lucide-react"
import { InternDashboard } from "@/components/dashboards/intern-dashboard"
import { MentorDashboard } from "@/components/dashboards/mentor-dashboard"
import { AdminDashboard } from "@/components/dashboards/admin-dashboard"

export default function MagangHubAuth() {
  const { user, login, register, isLoading } = useAuth()
  const [isLoginMode, setIsLoginMode] = useState(true)
  const [userType, setUserType] = useState<"intern" | "mentor" | "admin">("intern")
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  })

  if (user) {
    switch (user.type) {
      case "intern":
        return <InternDashboard />
      case "mentor":
        return <MentorDashboard />
      case "admin":
        return <AdminDashboard />
      default:
        return <InternDashboard />
    }
  }

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      if (isLoginMode) {
        await login(formData.email, formData.password, userType)
      } else {
        if (formData.password !== formData.confirmPassword) {
          alert("Password tidak cocok!")
          return
        }
        await register(formData.name, formData.email, formData.password, userType)
      }
    } catch (error) {
      alert("Authentication failed!")
    }
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex items-center justify-center space-x-2">
            <GraduationCap className="h-8 w-8 text-primary" />
            <h1 className="text-3xl font-bold text-foreground">MagangHub</h1>
          </div>
          <p className="text-muted-foreground text-balance">
            Platform manajemen magang yang komprehensif untuk peserta, mentor, dan perusahaan
          </p>
        </div>

        {/* Auth Card */}
        <Card className="border-border shadow-lg">
          <CardHeader className="space-y-4">
            <div className="flex items-center justify-center">
              <Tabs
                value={isLoginMode ? "login" : "register"}
                onValueChange={(value) => setIsLoginMode(value === "login")}
                className="w-full"
              >
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login">Masuk</TabsTrigger>
                  <TabsTrigger value="register">Daftar</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* User Type Selection */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Pilih Tipe Pengguna</Label>
              <div className="grid grid-cols-3 gap-2">
                <Button
                  type="button"
                  variant={userType === "intern" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("intern")}
                  className="flex flex-col items-center gap-1 h-auto py-3"
                >
                  <User className="h-4 w-4" />
                  <span className="text-xs">Peserta</span>
                </Button>
                <Button
                  type="button"
                  variant={userType === "mentor" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("mentor")}
                  className="flex flex-col items-center gap-1 h-auto py-3"
                >
                  <Users className="h-4 w-4" />
                  <span className="text-xs">Mentor</span>
                </Button>
                <Button
                  type="button"
                  variant={userType === "admin" ? "default" : "outline"}
                  size="sm"
                  onClick={() => setUserType("admin")}
                  className="flex flex-col items-center gap-1 h-auto py-3"
                >
                  <Building2 className="h-4 w-4" />
                  <span className="text-xs">Admin</span>
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent>
            <form onSubmit={handleAuth} className="space-y-4">
              {!isLoginMode && (
                <div className="space-y-2">
                  <Label htmlFor="name">Nama Lengkap</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder="Masukkan nama lengkap"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    required
                  />
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="email"
                    type="email"
                    placeholder="nama@email.com"
                    className="pl-10"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="password"
                    type="password"
                    placeholder="Masukkan password"
                    className="pl-10"
                    value={formData.password}
                    onChange={(e) => handleInputChange("password", e.target.value)}
                    required
                  />
                </div>
              </div>

              {!isLoginMode && (
                <div className="space-y-2">
                  <Label htmlFor="confirmPassword">Konfirmasi Password</Label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                    <Input
                      id="confirmPassword"
                      type="password"
                      placeholder="Konfirmasi password"
                      className="pl-10"
                      value={formData.confirmPassword}
                      onChange={(e) => handleInputChange("confirmPassword", e.target.value)}
                      required
                    />
                  </div>
                </div>
              )}

              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? "Loading..." : isLoginMode ? "Masuk" : "Daftar"} sebagai{" "}
                <Badge variant="secondary" className="ml-2">
                  {userType === "intern" ? "Peserta" : userType === "mentor" ? "Mentor" : "Admin"}
                </Badge>
              </Button>
            </form>

            {isLoginMode && (
              <div className="mt-4 text-center">
                <Button variant="link" size="sm" className="text-muted-foreground">
                  Lupa password?
                </Button>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Features Preview */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-lg">Fitur Utama</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Dashboard Interaktif</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Manajemen Tugas</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Komunikasi Real-time</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-primary rounded-full" />
                <span>Laporan & Analitik</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
