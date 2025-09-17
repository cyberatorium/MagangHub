"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Calendar,
  Clock,
  CheckCircle,
  AlertCircle,
  TrendingUp,
  MessageSquare,
  FileText,
  Target,
  Home,
  ClipboardList,
  Users,
  BookOpen,
  BarChart3,
} from "lucide-react"

export function InternDashboard() {
  const sidebarContent = (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="default" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Link href="/tasks">
        <Button variant="ghost" className="justify-start w-full">
          <ClipboardList className="mr-2 h-4 w-4" />
          Tugas Saya
        </Button>
      </Link>
      <Link href="/communication">
        <Button variant="ghost" className="justify-start w-full">
          <MessageSquare className="mr-2 h-4 w-4" />
          Komunikasi
        </Button>
      </Link>
      <Button variant="ghost" className="justify-start">
        <Users className="mr-2 h-4 w-4" />
        Mentor
      </Button>
      <Button variant="ghost" className="justify-start">
        <BookOpen className="mr-2 h-4 w-4" />
        Materi
      </Button>
      <Link href="/reports">
        <Button variant="ghost" className="justify-start w-full">
          <BarChart3 className="mr-2 h-4 w-4" />
          Laporan Progress
        </Button>
      </Link>
    </nav>
  )

  return (
    <DashboardLayout sidebar={sidebarContent}>
      <div className="container mx-auto p-6 space-y-6">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-balance">Selamat Datang di Dashboard Peserta</h1>
          <p className="text-muted-foreground">Pantau kemajuan magang Anda dan kelola tugas-tugas yang diberikan</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tugas Selesai</CardTitle>
              <CheckCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">+2 dari minggu lalu</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tugas Aktif</CardTitle>
              <AlertCircle className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">5</div>
              <p className="text-xs text-muted-foreground">3 mendekati deadline</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Jam Kerja</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">Total jam magang</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Progress</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">78%</div>
              <p className="text-xs text-muted-foreground">Program magang</p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {/* Current Tasks */}
          <Card>
            <CardHeader>
              <CardTitle>Tugas Saat Ini</CardTitle>
              <CardDescription>Tugas yang sedang dikerjakan dan mendekati deadline</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">Analisis Sistem Database</p>
                  <p className="text-sm text-muted-foreground">Deadline: 2 hari lagi</p>
                </div>
                <Badge variant="destructive">Urgent</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">Dokumentasi API</p>
                  <p className="text-sm text-muted-foreground">Deadline: 5 hari lagi</p>
                </div>
                <Badge variant="secondary">Normal</Badge>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="space-y-1">
                  <p className="font-medium">Testing Unit</p>
                  <p className="text-sm text-muted-foreground">Deadline: 1 minggu lagi</p>
                </div>
                <Badge variant="outline">Low</Badge>
              </div>

              <Link href="/tasks">
                <Button className="w-full bg-transparent" variant="outline">
                  Lihat Semua Tugas
                </Button>
              </Link>
            </CardContent>
          </Card>

          {/* Progress Overview */}
          <Card>
            <CardHeader>
              <CardTitle>Progress Magang</CardTitle>
              <CardDescription>Kemajuan Anda dalam program magang</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Orientasi & Pengenalan</span>
                  <span>100%</span>
                </div>
                <Progress value={100} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Proyek Utama</span>
                  <span>78%</span>
                </div>
                <Progress value={78} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Dokumentasi</span>
                  <span>45%</span>
                </div>
                <Progress value={45} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Presentasi Akhir</span>
                  <span>0%</span>
                </div>
                <Progress value={0} className="h-2" />
              </div>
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
                  <p className="text-sm font-medium">Tugas "Setup Environment" selesai</p>
                  <p className="text-xs text-muted-foreground">2 jam yang lalu</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <MessageSquare className="h-4 w-4 text-blue-500 mt-1" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Pesan baru dari mentor</p>
                  <p className="text-xs text-muted-foreground">4 jam yang lalu</p>
                </div>
              </div>

              <div className="flex items-start space-x-3">
                <Target className="h-4 w-4 text-orange-500 mt-1" />
                <div className="space-y-1">
                  <p className="text-sm font-medium">Tugas baru ditugaskan</p>
                  <p className="text-xs text-muted-foreground">1 hari yang lalu</p>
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
                <Clock className="mr-2 h-4 w-4" />
                Check-in Hari Ini
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <MessageSquare className="mr-2 h-4 w-4" />
                Kirim Pesan ke Mentor
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <FileText className="mr-2 h-4 w-4" />
                Upload Laporan
              </Button>
              <Button variant="outline" className="w-full justify-start bg-transparent">
                <Calendar className="mr-2 h-4 w-4" />
                Jadwalkan Meeting
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  )
}
