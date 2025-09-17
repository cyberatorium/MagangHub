"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Clock, Calendar, CheckCircle, Play, Pause, Search, Plus, Timer } from "lucide-react"

interface Task {
  id: string
  title: string
  description: string
  status: "not-started" | "in-progress" | "completed" | "review"
  priority: "low" | "medium" | "high" | "urgent"
  deadline: string
  estimatedHours: number
  actualHours: number
  assignedBy: string
  createdAt: string
  tags: string[]
}

const mockTasks: Task[] = [
  {
    id: "1",
    title: "Analisis Sistem Database",
    description: "Melakukan analisis mendalam terhadap struktur database existing dan memberikan rekomendasi perbaikan",
    status: "in-progress",
    priority: "urgent",
    deadline: "2024-01-15",
    estimatedHours: 16,
    actualHours: 8,
    assignedBy: "Dr. Sarah Johnson",
    createdAt: "2024-01-10",
    tags: ["database", "analysis", "backend"],
  },
  {
    id: "2",
    title: "Dokumentasi API",
    description: "Membuat dokumentasi lengkap untuk semua endpoint API yang telah dikembangkan",
    status: "not-started",
    priority: "medium",
    deadline: "2024-01-20",
    estimatedHours: 12,
    actualHours: 0,
    assignedBy: "Dr. Sarah Johnson",
    createdAt: "2024-01-12",
    tags: ["documentation", "api", "backend"],
  },
  {
    id: "3",
    title: "Testing Unit",
    description: "Implementasi unit testing untuk semua fungsi core aplikasi",
    status: "not-started",
    priority: "high",
    deadline: "2024-01-25",
    estimatedHours: 20,
    actualHours: 0,
    assignedBy: "Dr. Sarah Johnson",
    createdAt: "2024-01-13",
    tags: ["testing", "quality-assurance"],
  },
  {
    id: "4",
    title: "Setup Environment",
    description: "Konfigurasi development environment dan tools yang diperlukan",
    status: "completed",
    priority: "medium",
    deadline: "2024-01-08",
    estimatedHours: 4,
    actualHours: 3,
    assignedBy: "Dr. Sarah Johnson",
    createdAt: "2024-01-05",
    tags: ["setup", "environment"],
  },
]

export function TaskList() {
  const [tasks, setTasks] = useState<Task[]>(mockTasks)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [filterPriority, setFilterPriority] = useState<string>("all")
  const [activeTimer, setActiveTimer] = useState<string | null>(null)

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800 border-red-200"
      case "high":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "medium":
        return "bg-yellow-100 text-yellow-800 border-yellow-200"
      case "low":
        return "bg-green-100 text-green-800 border-green-200"
      default:
        return "bg-gray-100 text-gray-800 border-gray-200"
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "review":
        return "bg-purple-100 text-purple-800"
      case "not-started":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "not-started":
        return "Belum Dimulai"
      case "in-progress":
        return "Sedang Dikerjakan"
      case "completed":
        return "Selesai"
      case "review":
        return "Review"
      default:
        return status
    }
  }

  const getPriorityLabel = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "Urgent"
      case "high":
        return "Tinggi"
      case "medium":
        return "Sedang"
      case "low":
        return "Rendah"
      default:
        return priority
    }
  }

  const filteredTasks = tasks.filter((task) => {
    const matchesSearch =
      task.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      task.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || task.status === filterStatus
    const matchesPriority = filterPriority === "all" || task.priority === filterPriority

    return matchesSearch && matchesStatus && matchesPriority
  })

  const toggleTimer = (taskId: string) => {
    if (activeTimer === taskId) {
      setActiveTimer(null)
    } else {
      setActiveTimer(taskId)
    }
  }

  const updateTaskStatus = (taskId: string, newStatus: Task["status"]) => {
    setTasks(tasks.map((task) => (task.id === taskId ? { ...task, status: newStatus } : task)))
  }

  const getTasksByStatus = (status: string) => {
    if (status === "all") return filteredTasks
    return filteredTasks.filter((task) => task.status === status)
  }

  return (
    <div className="space-y-6">
      {/* Header and Filters */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">Manajemen Tugas</h1>
            <p className="text-muted-foreground">Kelola dan pantau progress tugas Anda</p>
          </div>
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            Tugas Baru
          </Button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari tugas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <Select value={filterStatus} onValueChange={setFilterStatus}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Status</SelectItem>
              <SelectItem value="not-started">Belum Dimulai</SelectItem>
              <SelectItem value="in-progress">Sedang Dikerjakan</SelectItem>
              <SelectItem value="review">Review</SelectItem>
              <SelectItem value="completed">Selesai</SelectItem>
            </SelectContent>
          </Select>
          <Select value={filterPriority} onValueChange={setFilterPriority}>
            <SelectTrigger className="w-full sm:w-48">
              <SelectValue placeholder="Filter Prioritas" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">Semua Prioritas</SelectItem>
              <SelectItem value="urgent">Urgent</SelectItem>
              <SelectItem value="high">Tinggi</SelectItem>
              <SelectItem value="medium">Sedang</SelectItem>
              <SelectItem value="low">Rendah</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Task Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="all">Semua ({filteredTasks.length})</TabsTrigger>
          <TabsTrigger value="not-started">Belum Dimulai ({getTasksByStatus("not-started").length})</TabsTrigger>
          <TabsTrigger value="in-progress">Dikerjakan ({getTasksByStatus("in-progress").length})</TabsTrigger>
          <TabsTrigger value="review">Review ({getTasksByStatus("review").length})</TabsTrigger>
          <TabsTrigger value="completed">Selesai ({getTasksByStatus("completed").length})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          {filteredTasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              activeTimer={activeTimer}
              onToggleTimer={toggleTimer}
              onUpdateStatus={updateTaskStatus}
              getPriorityColor={getPriorityColor}
              getStatusColor={getStatusColor}
              getStatusLabel={getStatusLabel}
              getPriorityLabel={getPriorityLabel}
            />
          ))}
        </TabsContent>

        <TabsContent value="not-started" className="space-y-4">
          {getTasksByStatus("not-started").map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              activeTimer={activeTimer}
              onToggleTimer={toggleTimer}
              onUpdateStatus={updateTaskStatus}
              getPriorityColor={getPriorityColor}
              getStatusColor={getStatusColor}
              getStatusLabel={getStatusLabel}
              getPriorityLabel={getPriorityLabel}
            />
          ))}
        </TabsContent>

        <TabsContent value="in-progress" className="space-y-4">
          {getTasksByStatus("in-progress").map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              activeTimer={activeTimer}
              onToggleTimer={toggleTimer}
              onUpdateStatus={updateTaskStatus}
              getPriorityColor={getPriorityColor}
              getStatusColor={getStatusColor}
              getStatusLabel={getStatusLabel}
              getPriorityLabel={getPriorityLabel}
            />
          ))}
        </TabsContent>

        <TabsContent value="review" className="space-y-4">
          {getTasksByStatus("review").map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              activeTimer={activeTimer}
              onToggleTimer={toggleTimer}
              onUpdateStatus={updateTaskStatus}
              getPriorityColor={getPriorityColor}
              getStatusColor={getStatusColor}
              getStatusLabel={getStatusLabel}
              getPriorityLabel={getPriorityLabel}
            />
          ))}
        </TabsContent>

        <TabsContent value="completed" className="space-y-4">
          {getTasksByStatus("completed").map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              activeTimer={activeTimer}
              onToggleTimer={toggleTimer}
              onUpdateStatus={updateTaskStatus}
              getPriorityColor={getPriorityColor}
              getStatusColor={getStatusColor}
              getStatusLabel={getStatusLabel}
              getPriorityLabel={getPriorityLabel}
            />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface TaskCardProps {
  task: Task
  activeTimer: string | null
  onToggleTimer: (taskId: string) => void
  onUpdateStatus: (taskId: string, status: Task["status"]) => void
  getPriorityColor: (priority: string) => string
  getStatusColor: (status: string) => string
  getStatusLabel: (status: string) => string
  getPriorityLabel: (priority: string) => string
}

function TaskCard({
  task,
  activeTimer,
  onToggleTimer,
  onUpdateStatus,
  getPriorityColor,
  getStatusColor,
  getStatusLabel,
  getPriorityLabel,
}: TaskCardProps) {
  const progress = task.estimatedHours > 0 ? (task.actualHours / task.estimatedHours) * 100 : 0
  const isOverdue = new Date(task.deadline) < new Date() && task.status !== "completed"
  const daysUntilDeadline = Math.ceil(
    (new Date(task.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24),
  )

  return (
    <Card className={`transition-all hover:shadow-md ${isOverdue ? "border-red-200" : ""}`}>
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="space-y-2">
            <CardTitle className="text-lg">{task.title}</CardTitle>
            <CardDescription>{task.description}</CardDescription>
          </div>
          <div className="flex items-center space-x-2">
            <Badge className={getPriorityColor(task.priority)}>{getPriorityLabel(task.priority)}</Badge>
            <Badge className={getStatusColor(task.status)}>{getStatusLabel(task.status)}</Badge>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {/* Task Details */}
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center space-x-2">
            <Calendar className="h-4 w-4 text-muted-foreground" />
            <span className={isOverdue ? "text-red-600" : ""}>
              {isOverdue ? "Terlambat" : daysUntilDeadline > 0 ? `${daysUntilDeadline} hari lagi` : "Hari ini"}
            </span>
          </div>
          <div className="flex items-center space-x-2">
            <Clock className="h-4 w-4 text-muted-foreground" />
            <span>
              {task.actualHours}h / {task.estimatedHours}h
            </span>
          </div>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {task.tags.map((tag) => (
            <Badge key={tag} variant="outline" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          <div className="flex items-center space-x-2">
            <Button
              size="sm"
              variant={activeTimer === task.id ? "destructive" : "outline"}
              onClick={() => onToggleTimer(task.id)}
              disabled={task.status === "completed"}
            >
              {activeTimer === task.id ? (
                <>
                  <Pause className="mr-2 h-4 w-4" />
                  Stop Timer
                </>
              ) : (
                <>
                  <Play className="mr-2 h-4 w-4" />
                  Start Timer
                </>
              )}
            </Button>
            {activeTimer === task.id && (
              <Badge variant="secondary" className="animate-pulse">
                <Timer className="mr-1 h-3 w-3" />
                Recording...
              </Badge>
            )}
          </div>

          <div className="flex items-center space-x-2">
            {task.status === "not-started" && (
              <Button size="sm" onClick={() => onUpdateStatus(task.id, "in-progress")}>
                Mulai Tugas
              </Button>
            )}
            {task.status === "in-progress" && (
              <Button size="sm" onClick={() => onUpdateStatus(task.id, "review")}>
                Kirim Review
              </Button>
            )}
            {task.status === "review" && <Badge variant="secondary">Menunggu Review</Badge>}
            {task.status === "completed" && (
              <Badge variant="default">
                <CheckCircle className="mr-1 h-3 w-3" />
                Selesai
              </Badge>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
