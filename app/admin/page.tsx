"use client"

import { useAuth } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { UserManagement } from "@/components/admin/user-management"
import { ProgramManagement } from "@/components/admin/program-management"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Home, Users, Building2, ClipboardList, BarChart3, Settings, Database, MessageSquare } from "lucide-react"

export default function AdminPage() {
  const { user } = useAuth()

  if (!user || user.type !== "admin") {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <h1 className="text-2xl font-bold">Akses Ditolak</h1>
          <p className="text-muted-foreground">Anda tidak memiliki akses ke halaman admin</p>
        </div>
      </div>
    )
  }

  const sidebarContent = (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="ghost" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Button variant="default" className="justify-start">
        <Users className="mr-2 h-4 w-4" />
        Panel Admin
      </Button>
      <Button variant="ghost" className="justify-start">
        <Building2 className="mr-2 h-4 w-4" />
        Program Magang
      </Button>
      <Button variant="ghost" className="justify-start">
        <ClipboardList className="mr-2 h-4 w-4" />
        Semua Tugas
      </Button>
      <Button variant="ghost" className="justify-start">
        <MessageSquare className="mr-2 h-4 w-4" />
        Komunikasi
      </Button>
      <Button variant="ghost" className="justify-start">
        <BarChart3 className="mr-2 h-4 w-4" />
        Laporan & Analitik
      </Button>
      <Button variant="ghost" className="justify-start">
        <Database className="mr-2 h-4 w-4" />
        Data Management
      </Button>
      <Button variant="ghost" className="justify-start">
        <Settings className="mr-2 h-4 w-4" />
        Pengaturan Sistem
      </Button>
    </nav>
  )

  return (
    <DashboardLayout sidebar={sidebarContent}>
      <div className="container mx-auto p-6">
        <Tabs defaultValue="users" className="space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold">Panel Administrator</h1>
              <p className="text-muted-foreground">Kelola sistem MagangHub secara menyeluruh</p>
            </div>
            <TabsList>
              <TabsTrigger value="users" className="flex items-center space-x-2">
                <Users className="h-4 w-4" />
                <span>Pengguna</span>
              </TabsTrigger>
              <TabsTrigger value="programs" className="flex items-center space-x-2">
                <Building2 className="h-4 w-4" />
                <span>Program</span>
              </TabsTrigger>
              <TabsTrigger value="settings" className="flex items-center space-x-2">
                <Settings className="h-4 w-4" />
                <span>Pengaturan</span>
              </TabsTrigger>
            </TabsList>
          </div>

          <TabsContent value="users">
            <UserManagement />
          </TabsContent>

          <TabsContent value="programs">
            <ProgramManagement />
          </TabsContent>

          <TabsContent value="settings">
            <div className="space-y-6">
              <div className="text-center py-12">
                <Settings className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Pengaturan Sistem</h3>
                <p className="text-muted-foreground">Fitur pengaturan sistem akan segera hadir</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  )
}
