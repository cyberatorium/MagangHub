"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Area,
  AreaChart,
} from "recharts"
import { Download, TrendingUp, Users, Clock, Target } from "lucide-react"

const taskCompletionData = [
  { month: "Jan", completed: 45, assigned: 60 },
  { month: "Feb", completed: 52, assigned: 65 },
  { month: "Mar", completed: 48, assigned: 58 },
  { month: "Apr", completed: 61, assigned: 70 },
  { month: "May", completed: 55, assigned: 62 },
  { month: "Jun", completed: 67, assigned: 75 },
]

const performanceData = [
  { name: "Sangat Baik", value: 35, color: "#10b981" },
  { name: "Baik", value: 45, color: "#3b82f6" },
  { name: "Cukup", value: 15, color: "#f59e0b" },
  { name: "Perlu Perbaikan", value: 5, color: "#ef4444" },
]

const timeTrackingData = [
  { day: "Sen", hours: 7.5 },
  { day: "Sel", hours: 8.2 },
  { day: "Rab", hours: 7.8 },
  { day: "Kam", hours: 8.5 },
  { day: "Jum", hours: 7.2 },
  { day: "Sab", hours: 4.0 },
  { day: "Min", hours: 0 },
]

const programProgressData = [
  { program: "Web Development", progress: 85 },
  { program: "Mobile App", progress: 72 },
  { program: "Data Science", progress: 91 },
  { program: "UI/UX Design", progress: 68 },
  { program: "DevOps", progress: 79 },
]

export function AnalyticsDashboard() {
  return (
    <div className="container mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-balance">Laporan & Analitik</h1>
          <p className="text-muted-foreground">Pantau kinerja dan progress program magang</p>
        </div>
        <div className="flex gap-2">
          <Select defaultValue="6months">
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1month">1 Bulan</SelectItem>
              <SelectItem value="3months">3 Bulan</SelectItem>
              <SelectItem value="6months">6 Bulan</SelectItem>
              <SelectItem value="1year">1 Tahun</SelectItem>
            </SelectContent>
          </Select>
          <Button>
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tingkat Penyelesaian</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-emerald-600">87.3%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <TrendingUp className="h-3 w-3 mr-1" />
              +5.2% dari bulan lalu
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Rata-rata Waktu</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">6.8 jam</div>
            <p className="text-xs text-muted-foreground">per hari per peserta</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Peserta Aktif</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">142</div>
            <p className="text-xs text-muted-foreground">dari 156 total</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Skor Kepuasan</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">4.6/5</div>
            <p className="text-xs text-muted-foreground">berdasarkan feedback</p>
          </CardContent>
        </Card>
      </div>

      {/* Charts Grid */}
      <div className="grid gap-6 md:grid-cols-2">
        {/* Task Completion Trend */}
        <Card>
          <CardHeader>
            <CardTitle>Tren Penyelesaian Tugas</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={taskCompletionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area
                  type="monotone"
                  dataKey="completed"
                  stackId="1"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.6}
                />
                <Area
                  type="monotone"
                  dataKey="assigned"
                  stackId="2"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.3}
                />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Performance Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Distribusi Kinerja</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={performanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {performanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-4">
              {performanceData.map((item, index) => (
                <Badge key={index} variant="outline" className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: item.color }} />
                  {item.name}: {item.value}%
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Weekly Time Tracking */}
        <Card>
          <CardHeader>
            <CardTitle>Pelacakan Waktu Mingguan</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={timeTrackingData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="hours" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Program Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Progress Program</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {programProgressData.map((program, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">{program.program}</span>
                    <span className="text-muted-foreground">{program.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-emerald-500 h-2 rounded-full transition-all duration-300"
                      style={{ width: `${program.progress}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detailed Reports Table */}
      <Card>
        <CardHeader>
          <CardTitle>Laporan Detail Peserta</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Nama</th>
                  <th className="text-left p-2">Program</th>
                  <th className="text-left p-2">Tugas Selesai</th>
                  <th className="text-left p-2">Jam Kerja</th>
                  <th className="text-left p-2">Kinerja</th>
                  <th className="text-left p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2 font-medium">Ahmad Rizki</td>
                  <td className="p-2">Web Development</td>
                  <td className="p-2">24/28</td>
                  <td className="p-2">156 jam</td>
                  <td className="p-2">
                    <Badge className="bg-emerald-100 text-emerald-800">Sangat Baik</Badge>
                  </td>
                  <td className="p-2">
                    <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                      Aktif
                    </Badge>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-medium">Sari Dewi</td>
                  <td className="p-2">UI/UX Design</td>
                  <td className="p-2">18/22</td>
                  <td className="p-2">142 jam</td>
                  <td className="p-2">
                    <Badge className="bg-blue-100 text-blue-800">Baik</Badge>
                  </td>
                  <td className="p-2">
                    <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                      Aktif
                    </Badge>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-medium">Budi Santoso</td>
                  <td className="p-2">Data Science</td>
                  <td className="p-2">31/32</td>
                  <td className="p-2">178 jam</td>
                  <td className="p-2">
                    <Badge className="bg-emerald-100 text-emerald-800">Sangat Baik</Badge>
                  </td>
                  <td className="p-2">
                    <Badge variant="outline" className="text-emerald-600 border-emerald-600">
                      Aktif
                    </Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
