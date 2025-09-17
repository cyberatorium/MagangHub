"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Bell, MessageSquare, ClipboardList, Users, Calendar, CheckCircle, X, Settings } from "lucide-react"
import { format } from "date-fns"
import { id } from "date-fns/locale"

interface Notification {
  id: string
  type: "message" | "task" | "meeting" | "announcement" | "system"
  title: string
  content: string
  senderId?: string
  senderName?: string
  senderAvatar?: string
  timestamp: Date
  isRead: boolean
  actionUrl?: string
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "message",
    title: "Pesan baru dari Dr. Sarah Johnson",
    content: "Bagaimana progress tugas database analysis?",
    senderId: "mentor1",
    senderName: "Dr. Sarah Johnson",
    timestamp: new Date(Date.now() - 30 * 60 * 1000),
    isRead: false,
    actionUrl: "/communication",
  },
  {
    id: "2",
    type: "task",
    title: "Tugas baru ditugaskan",
    content: "Dokumentasi API - Deadline: 20 Januari 2024",
    senderId: "mentor1",
    senderName: "Dr. Sarah Johnson",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    isRead: false,
    actionUrl: "/tasks",
  },
  {
    id: "3",
    type: "meeting",
    title: "Meeting reminder",
    content: "Meeting dengan mentor dalam 1 jam",
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000),
    isRead: true,
  },
  {
    id: "4",
    type: "announcement",
    title: "Workshop React Advanced Patterns",
    content: "Pendaftaran workshop telah dibuka. Silakan daftar segera!",
    senderId: "mentor1",
    senderName: "Dr. Sarah Johnson",
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
    isRead: true,
    actionUrl: "/communication/forum",
  },
  {
    id: "5",
    type: "system",
    title: "Sistem maintenance",
    content: "Sistem akan maintenance pada Minggu, 21 Januari 2024 pukul 02:00-04:00",
    timestamp: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
    isRead: true,
  },
]

export function Notifications() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [filter, setFilter] = useState<"all" | "unread">("all")

  const markAsRead = (id: string) => {
    setNotifications((prev) => prev.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((notif) => ({ ...notif, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications((prev) => prev.filter((notif) => notif.id !== id))
  }

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="h-4 w-4" />
      case "task":
        return <ClipboardList className="h-4 w-4" />
      case "meeting":
        return <Calendar className="h-4 w-4" />
      case "announcement":
        return <Users className="h-4 w-4" />
      case "system":
        return <Settings className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "message":
        return "bg-blue-100 text-blue-800"
      case "task":
        return "bg-green-100 text-green-800"
      case "meeting":
        return "bg-purple-100 text-purple-800"
      case "announcement":
        return "bg-orange-100 text-orange-800"
      case "system":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-blue-100 text-blue-800"
    }
  }

  const filteredNotifications = notifications.filter(
    (notif) => filter === "all" || (filter === "unread" && !notif.isRead),
  )

  const unreadCount = notifications.filter((notif) => !notif.isRead).length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Notifikasi</h1>
          <p className="text-muted-foreground">Kelola semua notifikasi dan update terbaru</p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="secondary">{unreadCount} belum dibaca</Badge>
          <Button variant="outline" onClick={markAllAsRead} disabled={unreadCount === 0}>
            <CheckCircle className="mr-2 h-4 w-4" />
            Tandai Semua Dibaca
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={filter} onValueChange={(value: any) => setFilter(value)}>
        <TabsList>
          <TabsTrigger value="all">Semua ({notifications.length})</TabsTrigger>
          <TabsTrigger value="unread">Belum Dibaca ({unreadCount})</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <NotificationList
            notifications={filteredNotifications}
            onMarkAsRead={markAsRead}
            onDelete={deleteNotification}
            getNotificationIcon={getNotificationIcon}
            getNotificationColor={getNotificationColor}
          />
        </TabsContent>

        <TabsContent value="unread" className="space-y-4">
          <NotificationList
            notifications={filteredNotifications}
            onMarkAsRead={markAsRead}
            onDelete={deleteNotification}
            getNotificationIcon={getNotificationIcon}
            getNotificationColor={getNotificationColor}
          />
        </TabsContent>
      </Tabs>
    </div>
  )
}

interface NotificationListProps {
  notifications: Notification[]
  onMarkAsRead: (id: string) => void
  onDelete: (id: string) => void
  getNotificationIcon: (type: string) => React.ReactNode
  getNotificationColor: (type: string) => string
}

function NotificationList({
  notifications,
  onMarkAsRead,
  onDelete,
  getNotificationIcon,
  getNotificationColor,
}: NotificationListProps) {
  if (notifications.length === 0) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center py-12">
          <div className="text-center space-y-2">
            <Bell className="h-12 w-12 text-muted-foreground mx-auto" />
            <p className="text-muted-foreground">Tidak ada notifikasi</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {notifications.map((notification) => (
        <Card
          key={notification.id}
          className={`transition-all hover:shadow-md ${!notification.isRead ? "border-primary/50 bg-primary/5" : ""}`}
        >
          <CardContent className="p-4">
            <div className="flex items-start space-x-4">
              {/* Icon */}
              <div className={`p-2 rounded-full ${getNotificationColor(notification.type)}`}>
                {getNotificationIcon(notification.type)}
              </div>

              {/* Content */}
              <div className="flex-1 space-y-2">
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <h4 className="font-medium">{notification.title}</h4>
                    <p className="text-sm text-muted-foreground">{notification.content}</p>
                    {notification.senderName && (
                      <div className="flex items-center space-x-2">
                        <Avatar className="h-6 w-6">
                          <AvatarImage src={notification.senderAvatar || "/placeholder.svg"} />
                          <AvatarFallback className="text-xs">{notification.senderName.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span className="text-xs text-muted-foreground">{notification.senderName}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {!notification.isRead && (
                      <Button variant="ghost" size="sm" onClick={() => onMarkAsRead(notification.id)}>
                        <CheckCircle className="h-4 w-4" />
                      </Button>
                    )}
                    <Button variant="ghost" size="sm" onClick={() => onDelete(notification.id)}>
                      <X className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">
                    {format(notification.timestamp, "dd MMM yyyy, HH:mm", { locale: id })}
                  </span>
                  {notification.actionUrl && (
                    <Button variant="outline" size="sm">
                      Lihat Detail
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
