"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/components/auth-provider"
import { MessageSquare, ThumbsUp, Eye, Plus, Search, Pin, Clock } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

interface ForumPost {
  id: string
  title: string
  content: string
  authorId: string
  authorName: string
  authorType: "intern" | "mentor" | "admin"
  category: string
  tags: string[]
  createdAt: Date
  updatedAt: Date
  likes: number
  replies: number
  views: number
  isPinned: boolean
  isResolved: boolean
}

interface Reply {
  id: string
  postId: string
  content: string
  authorId: string
  authorName: string
  authorType: "intern" | "mentor" | "admin"
  createdAt: Date
  likes: number
}

const mockPosts: ForumPost[] = [
  {
    id: "1",
    title: "Tips untuk Optimasi Database Query",
    content:
      "Halo semuanya! Saya ingin berbagi beberapa tips yang saya pelajari tentang optimasi database query selama magang. Semoga bermanfaat untuk teman-teman yang sedang mengerjakan proyek database.",
    authorId: "intern1",
    authorName: "Andi Nugraha",
    authorType: "intern",
    category: "Tips & Tricks",
    tags: ["database", "optimization", "sql"],
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
    likes: 15,
    replies: 8,
    views: 45,
    isPinned: true,
    isResolved: false,
  },
  {
    id: "2",
    title: "Bantuan: Error saat Setup Development Environment",
    content:
      "Saya mengalami error saat setup development environment. Sudah mengikuti dokumentasi tapi masih ada issue. Ada yang pernah mengalami hal serupa?",
    authorId: "intern2",
    authorName: "Sari Rahayu",
    authorType: "intern",
    category: "Help & Support",
    tags: ["setup", "environment", "error"],
    createdAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 3,
    replies: 12,
    views: 28,
    isPinned: false,
    isResolved: true,
  },
  {
    id: "3",
    title: "Pengumuman: Workshop React Advanced Patterns",
    content:
      "Akan ada workshop tentang React Advanced Patterns minggu depan. Silakan daftar jika berminat. Materi akan mencakup Custom Hooks, Context API, dan Performance Optimization.",
    authorId: "mentor1",
    authorName: "Dr. Sarah Johnson",
    authorType: "mentor",
    category: "Announcements",
    tags: ["workshop", "react", "learning"],
    createdAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    updatedAt: new Date(Date.now() - 6 * 60 * 60 * 1000),
    likes: 22,
    replies: 5,
    views: 67,
    isPinned: true,
    isResolved: false,
  },
]

const categories = ["General Discussion", "Help & Support", "Tips & Tricks", "Project Showcase", "Announcements", "Q&A"]

export function Forum() {
  const { user } = useAuth()
  const [posts, setPosts] = useState<ForumPost[]>(mockPosts)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)
  const [newPost, setNewPost] = useState({
    title: "",
    content: "",
    category: "",
    tags: "",
  })

  const filteredPosts = posts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      post.content.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || post.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const sortedPosts = filteredPosts.sort((a, b) => {
    if (a.isPinned && !b.isPinned) return -1
    if (!a.isPinned && b.isPinned) return 1
    return b.updatedAt.getTime() - a.updatedAt.getTime()
  })

  const handleCreatePost = () => {
    if (!newPost.title.trim() || !newPost.content.trim() || !user) return

    const post: ForumPost = {
      id: Date.now().toString(),
      title: newPost.title.trim(),
      content: newPost.content.trim(),
      authorId: user.id,
      authorName: user.name,
      authorType: user.type,
      category: newPost.category || "General Discussion",
      tags: newPost.tags
        .split(",")
        .map((tag) => tag.trim())
        .filter(Boolean),
      createdAt: new Date(),
      updatedAt: new Date(),
      likes: 0,
      replies: 0,
      views: 0,
      isPinned: false,
      isResolved: false,
    }

    setPosts((prev) => [post, ...prev])
    setNewPost({ title: "", content: "", category: "", tags: "" })
    setIsCreateDialogOpen(false)
  }

  const getUserTypeColor = (type: string) => {
    switch (type) {
      case "mentor":
        return "bg-green-100 text-green-800"
      case "admin":
        return "bg-purple-100 text-purple-800"
      case "intern":
        return "bg-blue-100 text-blue-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Announcements":
        return "bg-red-100 text-red-800"
      case "Help & Support":
        return "bg-orange-100 text-orange-800"
      case "Tips & Tricks":
        return "bg-green-100 text-green-800"
      case "Project Showcase":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Forum Diskusi</h1>
          <p className="text-muted-foreground">Berbagi pengetahuan dan diskusi dengan sesama peserta magang</p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Buat Post Baru
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Buat Post Baru</DialogTitle>
              <DialogDescription>Bagikan pertanyaan, tips, atau diskusi dengan komunitas</DialogDescription>
            </DialogHeader>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="title">Judul</Label>
                <Input
                  id="title"
                  value={newPost.title}
                  onChange={(e) => setNewPost((prev) => ({ ...prev, title: e.target.value }))}
                  placeholder="Masukkan judul post"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Kategori</Label>
                <Select
                  value={newPost.category}
                  onValueChange={(value) => setNewPost((prev) => ({ ...prev, category: value }))}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Pilih kategori" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => (
                      <SelectItem key={category} value={category}>
                        {category}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="content">Konten</Label>
                <Textarea
                  id="content"
                  value={newPost.content}
                  onChange={(e) => setNewPost((prev) => ({ ...prev, content: e.target.value }))}
                  placeholder="Tulis konten post Anda..."
                  rows={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="tags">Tags (pisahkan dengan koma)</Label>
                <Input
                  id="tags"
                  value={newPost.tags}
                  onChange={(e) => setNewPost((prev) => ({ ...prev, tags: e.target.value }))}
                  placeholder="react, javascript, tips"
                />
              </div>
              <div className="flex justify-end space-x-2">
                <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                  Batal
                </Button>
                <Button onClick={handleCreatePost}>Buat Post</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari post..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
        <Select value={selectedCategory} onValueChange={setSelectedCategory}>
          <SelectTrigger className="w-full sm:w-48">
            <SelectValue placeholder="Semua Kategori" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Semua Kategori</SelectItem>
            {categories.map((category) => (
              <SelectItem key={category} value={category}>
                {category}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {sortedPosts.map((post) => (
          <Card key={post.id} className={`transition-all hover:shadow-md ${post.isPinned ? "border-primary/50" : ""}`}>
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <div className="flex items-center space-x-2">
                    {post.isPinned && <Pin className="h-4 w-4 text-primary" />}
                    <CardTitle className="text-lg">{post.title}</CardTitle>
                    {post.isResolved && (
                      <Badge variant="default" className="bg-green-100 text-green-800">
                        Resolved
                      </Badge>
                    )}
                  </div>
                  <CardDescription className="line-clamp-2">{post.content}</CardDescription>
                </div>
                <Badge className={getCategoryColor(post.category)}>{post.category}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {post.tags.map((tag) => (
                    <Badge key={tag} variant="outline" className="text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>

                {/* Author and Stats */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <Avatar className="h-8 w-8">
                      <AvatarFallback>{post.authorName.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium">{post.authorName}</span>
                      <Badge className={`text-xs ${getUserTypeColor(post.authorType)}`}>
                        {post.authorType === "intern" ? "Peserta" : post.authorType === "mentor" ? "Mentor" : "Admin"}
                      </Badge>
                    </div>
                    <div className="flex items-center space-x-1 text-muted-foreground">
                      <Clock className="h-3 w-3" />
                      <span className="text-xs">{format(post.createdAt, "dd MMM yyyy, HH:mm", { locale: id })}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                    <div className="flex items-center space-x-1">
                      <ThumbsUp className="h-4 w-4" />
                      <span>{post.likes}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MessageSquare className="h-4 w-4" />
                      <span>{post.replies}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Eye className="h-4 w-4" />
                      <span>{post.views}</span>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm">
                    <ThumbsUp className="mr-2 h-4 w-4" />
                    Like
                  </Button>
                  <Button variant="ghost" size="sm">
                    <MessageSquare className="mr-2 h-4 w-4" />
                    Reply
                  </Button>
                  <Button variant="ghost" size="sm">
                    Share
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
