"use client"

import { DashboardLayout } from "@/components/layout/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import {
  Users,
  Building2,
  BarChart3,
  Settings,
  Home,
  Shield,
  Database,
  ClipboardList,
  MessageSquare,
} from "lucide-react"

export function AdminDashboard() {
  const sidebarContent = (
    <nav className="flex flex-col space-y-2 p-4">
      <Button variant="default" className="justify-start">
        <Home className="mr-2 h-4 w-4" />
        Dashboard
      </Button>
      <Link href="/admin">
        <Button variant="ghost" className="justify-start w-full">
          <Users className="mr-2 h-4 w-4" />
          Panel Admin
        </Button>
      </Link>
      <Button variant="ghost" className="justify-start">
        <Building2 className="mr-2 h-4 w-4" />
        Program Magang
      </Button>
      <Link href="/tasks">
        <Button variant="ghost" className="justify-start w-full">
          <ClipboardList className="mr-2 h-4 w-4" />
          Semua Tugas
        </Button>
      </Link>
      <Link href="/communication">
        <Button variant="ghost" className="justify-start w-full">
          <MessageSquare className="mr-2 h-4 w-4" />
          Komunikasi
        </Button>
      </Link>
      <Link href="/reports">
        <Button variant="ghost" className="justify-start w-full">
          <BarChart3 className="mr-2 h-4 w-4" />
          Laporan & Analitik
        </Button>
      </Link>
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
      <div className="container mx-auto p-6 space-y-6">
        {/* Welcome Section */}
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-balance">Dashboard Administrator</h1>
          <p className="text-muted-foreground">Kelola sistem MagangHub dan pantau seluruh program magang</p>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Peserta</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">156</div>
              <p className="text-xs text-muted-foreground">+12 bulan ini</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Mentor</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">24</div>
              <p className="text-xs text-muted-foreground">+3 bulan ini</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Program Aktif</CardTitle>
              <Building2 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">8</div>
              <p className="text-xs text-muted-foreground">2 dimulai minggu ini</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tingkat Penyelesaian</CardTitle>
              <BarChart3 className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">87%</div>
              <p className="text-xs text-muted-foreground">+5% dari bulan lalu</p>
            </CardContent>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/admin">
                <Button className="w-full justify-start">
                  <Users className="mr-2 h-4 w-4" />
                  Kelola Pengguna
                </Button>
              </Link>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Building2 className="mr-2 h-4 w-4" />
                Tambah Program Baru
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <BarChart3 className="mr-2 h-4 w-4" />
                Lihat Laporan Lengkap
              </Button>
              <Button className="w-full justify-start bg-transparent" variant="outline">
                <Settings className="mr-2 h-4 w-4" />
                Pengaturan Sistem
              </Button>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Aktivitas Terbaru</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Program "Web Development" dimulai</p>
                    <p className="text-xs text-muted-foreground">2 jam yang lalu</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">5 peserta baru terdaftar</p>
                    <p className="text-xs text-muted-foreground">4 jam yang lalu</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                  <div className="flex-1">
                    <p className="text-sm font-medium">Laporan mingguan tersedia</p>
                    <p className="text-xs text-muted-foreground">1 hari yang lalu</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* System Overview */}
        <Card>
          <CardHeader>
            <CardTitle>Ringkasan Sistem</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-emerald-600">98.5%</div>
                <p className="text-sm text-muted-foreground">Uptime Sistem</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-blue-600">1,247</div>
                <p className="text-sm text-muted-foreground">Total Tugas</p>
              </div>
              <div className="text-center p-4 border rounded-lg">
                <div className="text-2xl font-bold text-orange-600">342</div>
                <p className="text-sm text-muted-foreground">Pesan Hari Ini</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
