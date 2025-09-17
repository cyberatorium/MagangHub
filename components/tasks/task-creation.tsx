"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { id } from "date-fns/locale"
import { CalendarIcon, X, Plus } from "lucide-react"
import { cn } from "@/lib/utils"

interface TaskFormData {
  title: string
  description: string
  priority: "low" | "medium" | "high" | "urgent"
  estimatedHours: number
  deadline: Date | undefined
  assignedTo: string
  tags: string[]
}

const mockInterns = [
  { id: "1", name: "Andi Nugraha", email: "andi@example.com" },
  { id: "2", name: "Sari Rahayu", email: "sari@example.com" },
  { id: "3", name: "Budi Pratama", email: "budi@example.com" },
  { id: "4", name: "Dewi Sartika", email: "dewi@example.com" },
]

export function TaskCreation() {
  const [formData, setFormData] = useState<TaskFormData>({
    title: "",
    description: "",
    priority: "medium",
    estimatedHours: 8,
    deadline: undefined,
    assignedTo: "",
    tags: [],
  })
  const [newTag, setNewTag] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    // TODO: Implement actual task creation API call
    console.log("Creating task:", formData)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    // Reset form
    setFormData({
      title: "",
      description: "",
      priority: "medium",
      estimatedHours: 8,
      deadline: undefined,
      assignedTo: "",
      tags: [],
    })

    setIsSubmitting(false)
    alert("Tugas berhasil dibuat!")
  }

  const addTag = () => {
    if (newTag.trim() && !formData.tags.includes(newTag.trim())) {
      setFormData((prev) => ({
        ...prev,
        tags: [...prev.tags, newTag.trim()],
      }))
      setNewTag("")
    }
  }

  const removeTag = (tagToRemove: string) => {
    setFormData((prev) => ({
      ...prev,
      tags: prev.tags.filter((tag) => tag !== tagToRemove),
    }))
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Buat Tugas Baru</h1>
        <p className="text-muted-foreground">Tugaskan pekerjaan baru kepada peserta magang</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detail Tugas</CardTitle>
          <CardDescription>Isi informasi lengkap untuk tugas yang akan ditugaskan</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Title */}
            <div className="space-y-2">
              <Label htmlFor="title">Judul Tugas *</Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) => setFormData((prev) => ({ ...prev, title: e.target.value }))}
                placeholder="Masukkan judul tugas"
                required
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Deskripsi *</Label>
              <Textarea
                id="description"
                value={formData.description}
                onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                placeholder="Jelaskan detail tugas yang harus dikerjakan"
                rows={4}
                required
              />
            </div>

            {/* Assigned To */}
            <div className="space-y-2">
              <Label>Ditugaskan Kepada *</Label>
              <Select
                value={formData.assignedTo}
                onValueChange={(value) => setFormData((prev) => ({ ...prev, assignedTo: value }))}
                required
              >
                <SelectTrigger>
                  <SelectValue placeholder="Pilih peserta magang" />
                </SelectTrigger>
                <SelectContent>
                  {mockInterns.map((intern) => (
                    <SelectItem key={intern.id} value={intern.id}>
                      {intern.name} ({intern.email})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Priority */}
              <div className="space-y-2">
                <Label>Prioritas</Label>
                <Select
                  value={formData.priority}
                  onValueChange={(value: any) => setFormData((prev) => ({ ...prev, priority: value }))}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Rendah</SelectItem>
                    <SelectItem value="medium">Sedang</SelectItem>
                    <SelectItem value="high">Tinggi</SelectItem>
                    <SelectItem value="urgent">Urgent</SelectItem>
                  </SelectContent>
                </Select>
                <Badge className={getPriorityColor(formData.priority)}>
                  {formData.priority === "low"
                    ? "Rendah"
                    : formData.priority === "medium"
                      ? "Sedang"
                      : formData.priority === "high"
                        ? "Tinggi"
                        : "Urgent"}
                </Badge>
              </div>

              {/* Estimated Hours */}
              <div className="space-y-2">
                <Label htmlFor="estimatedHours">Estimasi Jam Kerja</Label>
                <Input
                  id="estimatedHours"
                  type="number"
                  min="1"
                  max="200"
                  value={formData.estimatedHours}
                  onChange={(e) =>
                    setFormData((prev) => ({ ...prev, estimatedHours: Number.parseInt(e.target.value) || 0 }))
                  }
                />
              </div>
            </div>

            {/* Deadline */}
            <div className="space-y-2">
              <Label>Deadline *</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !formData.deadline && "text-muted-foreground",
                    )}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {formData.deadline ? (
                      format(formData.deadline, "PPP", { locale: id })
                    ) : (
                      <span>Pilih tanggal deadline</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0">
                  <Calendar
                    mode="single"
                    selected={formData.deadline}
                    onSelect={(date) => setFormData((prev) => ({ ...prev, deadline: date }))}
                    disabled={(date) => date < new Date()}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            {/* Tags */}
            <div className="space-y-2">
              <Label>Tags</Label>
              <div className="flex space-x-2">
                <Input
                  value={newTag}
                  onChange={(e) => setNewTag(e.target.value)}
                  placeholder="Tambah tag"
                  onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                />
                <Button type="button" onClick={addTag} size="sm">
                  <Plus className="h-4 w-4" />
                </Button>
              </div>
              {formData.tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {formData.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="flex items-center gap-1">
                      {tag}
                      <X className="h-3 w-3 cursor-pointer" onClick={() => removeTag(tag)} />
                    </Badge>
                  ))}
                </div>
              )}
            </div>

            {/* Submit Button */}
            <div className="flex justify-end space-x-4">
              <Button type="button" variant="outline">
                Batal
              </Button>
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? "Membuat..." : "Buat Tugas"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
