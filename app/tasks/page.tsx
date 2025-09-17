"use client"

import { useAuth } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { TaskList } from "@/components/tasks/task-list"
import { TaskCreation } from "@/components/tasks/task-creation"
import { Button } from "@/components/ui/button"
import { useState } from "react"
import {
  Home,
  ClipboardList,
  MessageSquare,
  Users,
  BookOpen,
  FileText,
  UserCheck,
  Building2,
  BarChart3,
  Settings,
  Database,
} from "lucide-react"

export default function TasksPage() {
  const { user } = useAuth()
  const [view, setView] = useState<"list" | "create">("list")

  if (!user) return null

  const getInternSidebar = () => (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="ghost" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Button variant="default" className="justify-start">
        <ClipboardList className="mr-2 h-4 w-4" />
        Tugas Saya
      </Button>
      <Button variant="ghost" className="justify-start">
        <MessageSquare className="mr-2 h-4 w-4" />
        Komunikasi
      </Button>
      <Button variant="ghost" className="justify-start">
        <Users className="mr-2 h-4 w-4" />
        Mentor
      </Button>
      <Button variant="ghost" className="justify-start">
        <BookOpen className="mr-2 h-4 w-4" />
        Materi
      </Button>
      <Button variant="ghost" className="justify-start">
        <FileText className="mr-2 h-4 w-4" />
        Laporan
      </Button>
    </nav>
  )

  const getMentorSidebar = () => (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="ghost" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Button variant="ghost" className="justify-start">
        <Users className="mr-2 h-4 w-4" />
        Peserta Magang
      </Button>
      <Button variant="default" className="justify-start">
        <ClipboardList className="mr-2 h-4 w-4" />
        Manajemen Tugas
      </Button>
      <Button variant="ghost" className="justify-start">
        <MessageSquare className="mr-2 h-4 w-4" />
        Komunikasi
      </Button>
      <Button variant="ghost" className="justify-start">
        <UserCheck className="mr-2 h-4 w-4" />
        Evaluasi
      </Button>
      <Button variant="ghost" className="justify-start">
        <FileText className="mr-2 h-4 w-4" />
        Laporan
      </Button>
    </nav>
  )

  const getAdminSidebar = () => (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="ghost" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Button variant="ghost" className="justify-start">
        <Users className="mr-2 h-4 w-4" />
        Manajemen User
      </Button>
      <Button variant="ghost" className="justify-start">
        <Building2 className="mr-2 h-4 w-4" />
        Program Magang
      </Button>
      <Button variant="default" className="justify-start">
        <ClipboardList className="mr-2 h-4 w-4" />
        Semua Tugas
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

  const getSidebarContent = () => {
    switch (user.type) {
      case "intern":
        return getInternSidebar()
      case "mentor":
        return getMentorSidebar()
      case "admin":
        return getAdminSidebar()
      default:
        return getInternSidebar()
    }
  }

  return (
    <DashboardLayout sidebar={getSidebarContent()}>
      <div className="container mx-auto p-6">
        {user.type === "mentor" || user.type === "admin" ? (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <Button variant={view === "list" ? "default" : "outline"} onClick={() => setView("list")}>
                  Daftar Tugas
                </Button>
                <Button variant={view === "create" ? "default" : "outline"} onClick={() => setView("create")}>
                  Buat Tugas
                </Button>
              </div>
            </div>

            {view === "list" ? <TaskList /> : <TaskCreation />}
          </div>
        ) : (
          <TaskList />
        )}
      </div>
    </DashboardLayout>
  )
}
