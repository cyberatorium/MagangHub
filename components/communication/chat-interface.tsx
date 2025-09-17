"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { useAuth } from "@/components/auth-provider"
import { Send, Phone, Video, MoreVertical, Paperclip, Smile } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

interface Message {
  id: string
  senderId: string
  senderName: string
  senderType: "intern" | "mentor" | "admin"
  content: string
  timestamp: Date
  type: "text" | "file" | "system"
  fileUrl?: string
  fileName?: string
}

interface ChatUser {
  id: string
  name: string
  type: "intern" | "mentor" | "admin"
  avatar?: string
  isOnline: boolean
  lastSeen?: Date
}

const mockUsers: ChatUser[] = [
  {
    id: "mentor1",
    name: "Dr. Sarah Johnson",
    type: "mentor",
    isOnline: true,
  },
  {
    id: "intern1",
    name: "Andi Nugraha",
    type: "intern",
    isOnline: true,
  },
  {
    id: "intern2",
    name: "Sari Rahayu",
    type: "intern",
    isOnline: false,
    lastSeen: new Date(Date.now() - 30 * 60 * 1000), // 30 minutes ago
  },
  {
    id: "admin1",
    name: "Admin System",
    type: "admin",
    isOnline: true,
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "mentor1",
    senderName: "Dr. Sarah Johnson",
    senderType: "mentor",
    content: "Selamat pagi! Bagaimana progress tugas database analysis?",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    type: "text",
  },
  {
    id: "2",
    senderId: "1",
    senderName: "Anda",
    senderType: "intern",
    content:
      "Pagi Bu! Sudah sekitar 70% selesai. Saya menemukan beberapa issue di struktur tabel yang ingin saya diskusikan.",
    timestamp: new Date(Date.now() - 1.5 * 60 * 60 * 1000),
    type: "text",
  },
  {
    id: "3",
    senderId: "mentor1",
    senderName: "Dr. Sarah Johnson",
    senderType: "mentor",
    content: "Bagus! Bisa kita schedule meeting untuk membahas issue tersebut? Bagaimana kalau jam 2 siang nanti?",
    timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
    type: "text",
  },
  {
    id: "4",
    senderId: "1",
    senderName: "Anda",
    senderType: "intern",
    content: "Siap Bu! Saya akan prepare dokumentasi issue-nya dulu.",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    type: "text",
  },
]

export function ChatInterface() {
  const { user } = useAuth()
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(mockUsers[0])
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedUser || !user) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: user.id,
      senderName: "Anda",
      senderType: user.type,
      content: newMessage.trim(),
      timestamp: new Date(),
      type: "text",
    }

    setMessages((prev) => [...prev, message])
    setNewMessage("")

    // Simulate typing indicator and response
    setIsTyping(true)
    setTimeout(() => {
      setIsTyping(false)
      if (selectedUser.type === "mentor") {
        const response: Message = {
          id: (Date.now() + 1).toString(),
          senderId: selectedUser.id,
          senderName: selectedUser.name,
          senderType: selectedUser.type,
          content: "Terima kasih atas updatenya! Saya akan review dan berikan feedback segera.",
          timestamp: new Date(),
          type: "text",
        }
        setMessages((prev) => [...prev, response])
      }
    }, 2000)
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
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

  const getUserTypeLabel = (type: string) => {
    switch (type) {
      case "mentor":
        return "Mentor"
      case "admin":
        return "Admin"
      case "intern":
        return "Peserta"
      default:
        return "User"
    }
  }

  return (
    <div className="flex h-[600px] border rounded-lg overflow-hidden">
      {/* Users List */}
      <div className="w-80 border-r bg-muted/30">
        <div className="p-4 border-b">
          <h3 className="font-semibold">Pesan</h3>
        </div>
        <ScrollArea className="h-[calc(600px-73px)]">
          <div className="p-2 space-y-1">
            {mockUsers.map((chatUser) => (
              <div
                key={chatUser.id}
                className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedUser?.id === chatUser.id ? "bg-primary/10" : "hover:bg-muted/50"
                }`}
                onClick={() => setSelectedUser(chatUser)}
              >
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={chatUser.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{chatUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {chatUser.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-medium truncate">{chatUser.name}</p>
                    <Badge className={`text-xs ${getUserTypeColor(chatUser.type)}`}>
                      {getUserTypeLabel(chatUser.type)}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    {chatUser.isOnline
                      ? "Online"
                      : chatUser.lastSeen
                        ? `Terakhir dilihat ${format(chatUser.lastSeen, "HH:mm")}`
                        : "Offline"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedUser ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="relative">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={selectedUser.avatar || "/placeholder.svg"} />
                    <AvatarFallback>{selectedUser.name.charAt(0)}</AvatarFallback>
                  </Avatar>
                  {selectedUser.isOnline && (
                    <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-green-500 border-2 border-background rounded-full" />
                  )}
                </div>
                <div>
                  <h4 className="font-semibold">{selectedUser.name}</h4>
                  <p className="text-sm text-muted-foreground">{selectedUser.isOnline ? "Online" : "Offline"}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Phone className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <Video className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.senderId === user?.id ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[70%] rounded-lg p-3 ${
                        message.senderId === user?.id ? "bg-primary text-primary-foreground" : "bg-muted"
                      }`}
                    >
                      {message.senderId !== user?.id && (
                        <p className="text-xs font-medium mb-1">{message.senderName}</p>
                      )}
                      <p className="text-sm">{message.content}</p>
                      <p
                        className={`text-xs mt-1 ${
                          message.senderId === user?.id ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {format(message.timestamp, "HH:mm", { locale: id })}
                      </p>
                    </div>
                  </div>
                ))}
                {isTyping && (
                  <div className="flex justify-start">
                    <div className="bg-muted rounded-lg p-3">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <div
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t">
              <div className="flex items-center space-x-2">
                <Button variant="ghost" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <div className="flex-1 relative">
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Ketik pesan..."
                    className="pr-10"
                  />
                  <Button variant="ghost" size="sm" className="absolute right-1 top-1/2 -translate-y-1/2">
                    <Smile className="h-4 w-4" />
                  </Button>
                </div>
                <Button onClick={sendMessage} disabled={!newMessage.trim()}>
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-muted-foreground">Pilih kontak untuk memulai percakapan</p>
          </div>
        )}
      </div>
    </div>
  )
}
