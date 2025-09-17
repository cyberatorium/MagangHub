"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { id } from "date-fns/locale"
import { CalendarIcon, Plus, Users, Clock, Target, Edit, Trash2, Search } from "lucide-react"
import { cn } from "@/lib/utils"

interface Program {
  id: string
  name: string
  description: string
  department: string
  status: "active" | "inactive" | "draft" | "completed"
  startDate: Date
  endDate: Date
  maxParticipants: number
  currentParticipants: number
  mentors: string[]
  requirements: string[]
  createdAt: Date
}

const mockPrograms: Program[] = [
  {
    id: "1",
    name: "Frontend Development Internship",
    description:
      "Program magang untuk pengembangan frontend menggunakan React, TypeScript, dan modern web technologies",
    department: "Engineering",
    status: "active",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-06-30"),
    maxParticipants: 20,
    currentParticipants: 15,
    mentors: ["Dr. Sarah Johnson", "John Doe"],
    requirements: ["HTML/CSS", "JavaScript", "React basics"],
    createdAt: new Date("2023-11-01"),
  },
  {
    id: "2",
    name: "Backend Development Internship",
    description: "Program magang untuk pengembangan backend menggunakan Node.js, Express, dan database technologies",
    department: "Engineering",
    status: "active",
    startDate: new Date("2024-01-01"),
    endDate: new Date("2024-06-30"),
    maxParticipants: 15,
    currentParticipants: 12,
    mentors: ["Dr. Michael Smith"],
    requirements: ["JavaScript", "Node.js", "Database basics"],
    createdAt: new Date("2023-11-01"),
  },
  {
    id: "3",
    name: "UI/UX Design Internship",
    description: "Program magang untuk desain UI/UX menggunakan Figma, Adobe Creative Suite, dan design thinking",
    department: "Design",
    status: "draft",
    startDate: new Date("2024-03-01"),
    endDate: new Date("2024-08-31"),
    maxParticipants: 10,
    currentParticipants: 0,
    mentors: ["Jane Wilson"],
    requirements: ["Design principles", "Figma", "Portfolio"],
    createdAt: new Date("2023-12-01"),
  },
]

export function ProgramManagement() {
  const [programs, setPrograms] = useState<Program[]>(mockPrograms)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<string>("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newProgram, setNewProgram] = useState({
    name: "",
    description: "",
    department: "",
    maxParticipants: 10,
    startDate: undefined as Date | undefined,
    endDate: undefined as Date | undefined,
    requirements: "",
  })

  const filteredPrograms = programs.filter((program) => {
    const matchesSearch =
      program.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      program.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesStatus = filterStatus === "all" || program.status === filterStatus

    return matchesSearch && matchesStatus
  })

  const handleCreateProgram = () => {
    if (!newProgram.name.trim() || !newProgram.description.trim() || !newProgram.startDate || !newProgram.endDate)
      return

    const program: Program = {
      id: Date.now().toString(),
      name: newProgram.name.trim(),
      description: newProgram.description.trim(),
      department: newProgram.department.trim() || "General",
      status: "draft",
      startDate: newProgram.startDate,
      endDate: newProgram.endDate,
      maxParticipants: newProgram.maxParticipants,
      currentParticipants: 0,
      mentors: [],
      requirements: newProgram.requirements
        .split(",")
        .map((req) => req.trim())
        .filter(Boolean),
      createdAt: new Date(),
    }

    setPrograms((prev) => [program, ...prev])
    setNewProgram({
      name: "",
      description: "",
      department: "",
      maxParticipants: 10,
      startDate: undefined,
      endDate: undefined,
      requirements: "",
    })
    setIsCreateDialogOpen(false)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "inactive":
        return "bg-gray-100 text-gray-800"
      case "draft":
        return "bg-yellow-100 text-yellow-800"
      case "completed":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "active":
        return "Aktif"
      case "inactive":
        return "Tidak Aktif"
      case "draft":
        return "Draft"
      case "completed":
        return "Selesai"
      default:
        return status
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Manajemen Program</h1>
          <p className="text-muted-foreground">Kelola program magang dan kurikulum</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Buat Program Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Buat Program Baru</DialogTitle>
              <DialogDescription>Buat program magang baru dengan detail lengkap</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Nama Program</Label>
                <Input
                  id="name"
                  value={newProgram.name}
                  onChange={(e) => setNewProgram((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Frontend Development Internship"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="description">Deskripsi</Label>
                <Textarea
                  id="description"
                  value={newProgram.description}
                  onChange={(e) => setNewProgram((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Jelaskan detail program magang..."
                  rows={3}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="department">Departemen</Label>
                  <Input
                    id="department"
                    value={newProgram.department}
                    onChange={(e) => setNewProgram((prev) => ({ ...prev, department: e.target.value }))}
                    placeholder="Engineering"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="maxParticipants">Maksimal Peserta</Label>
                  <Input
                    id="maxParticipants"
                    type="number"
                    min="1"
                    value={newProgram.maxParticipants}
                    onChange={(e) =>
                      setNewProgram((prev) => ({ ...prev, maxParticipants: Number.parseInt(e.target.value) || 10 }))
                    }
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Tanggal Mulai</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !newProgram.startDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newProgram.startDate ? (
                          format(newProgram.startDate, "PPP", { locale: id })
                        ) : (
                          <span>Pilih tanggal</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={newProgram.startDate}
                        onSelect={(date) => setNewProgram((prev) => ({ ...prev, startDate: date }))}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
                <div className="space-y-2">
                  <Label>Tanggal Selesai</Label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant="outline"
                        className={cn(
                          "w-full justify-start text-left font-normal",
                          !newProgram.endDate && "text-muted-foreground",
                        )}
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {newProgram.endDate ? (
                          format(newProgram.endDate, "PPP", { locale: id })
                        ) : (
                          <span>Pilih tanggal</span>
                        )}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                      <Calendar
                        mode="single"
                        selected={newProgram.endDate}
                        onSelect={(date) => setNewProgram((prev) => ({ ...prev, endDate: date }))}
                        disabled={(date) => (newProgram.startDate ? date < newProgram.startDate : false)}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="requirements">Requirements (pisahkan dengan koma)</Label>
                <Input
                  id="requirements"
                  value={newProgram.requirements}
                  onChange={(e) => setNewProgram((prev) => ({ ...prev, requirements: e.target.value }))}
                  placeholder="HTML/CSS, JavaScript, React basics"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Batal
                </Button>
                <Button onClick={handleCreateProgram}>Buat Program</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Program</CardTitle>
            <Target className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{programs.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Program Aktif</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{programs.filter((p) => p.status === "active").length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Peserta</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{programs.reduce((sum, p) => sum + p.currentParticipants, 0)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Tingkat Okupansi</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {Math.round(
                (programs.reduce((sum, p) => sum + p.currentParticipants, 0) /
                  programs.reduce((sum, p) => sum + p.maxParticipants, 1)) *
                  100,
              )}
              %
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari program..."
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
            <SelectItem value="active">Aktif</SelectItem>
            <SelectItem value="inactive">Tidak Aktif</SelectItem>
            <SelectItem value="draft">Draft</SelectItem>
            <SelectItem value="completed">Selesai</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Programs Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredPrograms.map((program) => (
          <Card key={program.id} className="transition-all hover:shadow-md">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-1">
                  <CardTitle className="text-lg">{program.name}</CardTitle>
                  <CardDescription className="line-clamp-2">{program.description}</CardDescription>
                </div>
                <Badge className={getStatusColor(program.status)}>{getStatusLabel(program.status)}</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>Peserta</span>
                  <span>
                    {program.currentParticipants}/{program.maxParticipants}
                  </span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div
                    className="bg-primary h-2 rounded-full transition-all"
                    style={{
                      width: `${(program.currentParticipants / program.maxParticipants) * 100}%`,
                    }}
                  />
                </div>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Departemen:</span>
                  <span>{program.department}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Periode:</span>
                  <span>
                    {format(program.startDate, "MMM yyyy", { locale: id })} -{" "}
                    {format(program.endDate, "MMM yyyy", { locale: id })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Mentor:</span>
                  <span>{program.mentors.length} orang</span>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-sm font-medium">Requirements:</p>
                <div className="flex flex-wrap gap-1">
                  {program.requirements.slice(0, 3).map((req, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {req}
                    </Badge>
                  ))}
                  {program.requirements.length > 3 && (
                    <Badge variant="outline" className="text-xs">
                      +{program.requirements.length - 3} lainnya
                    </Badge>
                  )}
                </div>
              </div>

              <div className="flex items-center justify-between pt-2">
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
                <Button size="sm">Lihat Detail</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
