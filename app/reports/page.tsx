"use client"

import { useAuth } from "@/components/auth-provider"
import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { AnalyticsDashboard } from "@/components/reports/analytics-dashboard"
import { Button } from "@/components/ui/button"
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

export default function ReportsPage() {
  const { user } = useAuth()

  if (!user) return null

  const getInternSidebar = () => (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="ghost" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Button variant="ghost" className="justify-start">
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
      <Button variant="default" className="justify-start">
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
      <Button variant="ghost" className="justify-start">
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
      <Button variant="default" className="justify-start">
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
      <Button variant="ghost" className="justify-start">
        <ClipboardList className="mr-2 h-4 w-4" />
        Semua Tugas
      </Button>
      <Button variant="default" className="justify-start">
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
      <AnalyticsDashboard />
    </DashboardLayout>
  )
}
