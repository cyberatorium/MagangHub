"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import Link from "next/link"
import {
  Users,
  ClipboardList,
  MessageSquare,
  TrendingUp,
  Calendar,
  CheckCircle,
  AlertTriangle,
  Home,
  UserCheck,
  FileText,
  BarChart3,
} from "lucide-react"

export function MentorDashboard() {
  const sidebarContent = (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="default" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Button variant="ghost" className="justify-start">
        <Users className="mr-2 h-4 w-4" />
        Peserta Magang
      </Button>
      <Link href="/tasks">
        <Button variant="ghost" className="justify-start w-full">
          <ClipboardList className="mr-2 h-4 w-4" />
          Manajemen Tugas
        </Button>
      </Link>
      <Link href="/communication">
        <Button variant="ghost" className="justify-start w-full">
          <MessageSquare className="mr-2 h-4 w-4" />
          Komunikasi
        </Button>
      </Link>
      <Button variant="ghost" className="justify-start">
        <UserCheck className="mr-2 h-4 w-4" />
        Evaluasi
      </Button>
      <Link href="/reports">
        <Button variant="ghost" className="justify-start w-full">
          <BarChart3 className="mr-2 h-4 w-4" />
          Laporan & Analitik
        </Button>
      </Link>
    </nav>
  )

  return (
    <DashboardLayout sidebar={sidebarContent}>
      <div className="container mx-auto p-6 space-y-6">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-balance">Dashboard Mentor</h1>
          <p className="text-muted-foreground">Kelola dan pantau kemajuan peserta magang yang Anda bimbing</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Peserta</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">+2 peserta baru</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tugas Aktif</CardTitle>
              <ClipboardList className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">Across all interns</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Perlu Review</CardTitle>
              <AlertTriangle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">6</div>
              <p className="text-xs text-muted-foreground">Tugas menunggu review</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Rata-rata Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">72%</div>
              <p className="text-xs text-muted-foreground">+5% dari bulan lalu</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Intern Progress */}
          <Card>
            <CardHeader>
              <CardTitle>Progress Peserta Magang</CardTitle>
              <CardDescription>Kemajuan terkini dari peserta yang Anda bimbing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>AN</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Andi Nugraha</p>
                    <p className="text-sm text-muted-foreground">Frontend Development</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="default">85%</Badge>
                  <p className="text-xs text-muted-foreground mt-1">Excellent</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>SR</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Sari Rahayu</p>
                    <p className="text-sm text-muted-foreground">Backend Development</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="secondary">78%</Badge>
                  <p className="text-xs text-muted-foreground mt-1">Good</p>
                </div>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center space-x-3">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback>BP</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">Budi Pratama</p>
                    <p className="text-sm text-muted-foreground">UI/UX Design</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant="destructive">45%</Badge>
                  <p className="text-xs text-muted-foreground mt-1">Needs Help</p>
                </div>
              </div>

              <Button className="w-full bg-transparent" variant="outline">
                Lihat Semua Peserta
              </Button>
            </CardContent>
          </Card>

          {/* Tasks Requiring Review */}
          <Card>
            <CardHeader>
              <CardTitle>Tugas Perlu Review</CardTitle>
              <CardDescription>Tugas yang telah diselesaikan dan menunggu feedback</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">Database Design - Andi</p>
                  <p className="text-sm text-muted-foreground">Diselesaikan 2 jam lalu</p>
                </div>
                <Button size="sm">Review</Button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">API Documentation - Sari</p>
                  <p className="text-sm text-muted-foreground">Diselesaikan 4 jam lalu</p>
                </div>
                <Button size="sm">Review</Button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">Wireframe Design - Budi</p>
                  <p className="text-sm text-muted-foreground">Diselesaikan 1 hari lalu</p>
                </div>
                <Button size="sm">Review</Button>
              </div>

              <Button className="w-full bg-transparent" variant="outline">
                Lihat Semua Review
              </Button>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-start space-x-3">
                <CheckCircle className="h-4 w-4 text-green-500 mt-1" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Andi menyelesaikan tugas "Setup Environment"</p>
                  <p className="text-xs text-muted-foreground">1 jam yang lalu</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MessageSquare className="h-4 w-4 text-blue-500 mt-1" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Pesan baru dari Sari</p>
                  <p className="text-xs text-muted-foreground">3 jam yang lalu</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <AlertTriangle className="h-4 w-4 text-orange-500 mt-1" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Budi meminta bantuan untuk tugas</p>
                  <p className="text-xs text-muted-foreground">5 jam yang lalu</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full justify-start">
                <ClipboardList className="mr-2 h-4 w-4" />
                Buat Tugas Baru
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <MessageSquare className="mr-2 h-4 w-4" />
                Kirim Pengumuman
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Calendar className="mr-2 h-4 w-4" />
                Jadwalkan Meeting
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <FileText className="mr-2 h-4 w-4" />
                Generate Laporan
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
