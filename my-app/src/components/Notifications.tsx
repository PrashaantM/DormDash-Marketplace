import { useEffect, useState } from "react";
import { MessageSquare, DollarSign, Star, Package, Bell, CheckCheck } from "lucide-react";
import { Card } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import type { NotificationType } from "../backend/types/notification_type";

export default function Notifications() {
  const [notifications, setNotifications] = useState<NotificationType[]>([]);
  const [filter, setFilter] = useState<"all" | "unread">("all");

  useEffect(() => {
    fetch("http://localhost:4000/api/notifications")
      .then((res) => res.json())
      .then((data) => setNotifications(data.data));
  }, []);

  const unreadCount = notifications.filter((n) => !n.isRead).length;
  const displayNotifications =
    filter === "unread"
      ? notifications.filter((n) => !n.isRead)
      : notifications;

  const handleMarkAsRead = (id: number) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, isRead: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, isRead: true })));
  };

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "message":
        return <MessageSquare className="w-5 h-5" />;
      case "sale":
        return <DollarSign className="w-5 h-5" />;
      case "purchase":
        return <Package className="w-5 h-5" />;
      case "review":
        return <Star className="w-5 h-5" />;
      case "system":
        return <Bell className="w-5 h-5" />;
      default:
        return <Bell className="w-5 h-5" />;
    }
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case "message":
        return "bg-blue-100 text-[#0055B7]";
      case "sale":
        return "bg-green-100 text-green-600";
      case "purchase":
        return "bg-purple-100 text-purple-600";
      case "review":
        return "bg-amber-100 text-amber-600";
      case "system":
        return "bg-slate-100 text-slate-600";
      default:
        return "bg-slate-100 text-slate-600";
    }
  };

  return (
    <div className="p-8 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <div>
            <h2 className="text-slate-900 mb-2">Notifications</h2>
            <p className="text-slate-600">
              Stay updated with your marketplace activity
              {unreadCount > 0 && (
                <Badge className="ml-2 bg-[#0055B7] text-white hover:bg-[#0055B7]">
                  {unreadCount} new
                </Badge>
              )}
            </p>
          </div>
          {unreadCount > 0 && (
            <Button
              variant="outline"
              onClick={handleMarkAllAsRead}
              className="border-slate-300 text-slate-700 hover:bg-slate-50"
            >
              <CheckCheck className="w-4 h-4 mr-2" />
              Mark all as read
            </Button>
          )}
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-2 mb-6">
        <Button
          variant={filter === "all" ? "default" : "outline"}
          onClick={() => setFilter("all")}
          className={
            filter === "all"
              ? "bg-[#0055B7] hover:bg-[#002145] text-white"
              : "border-slate-300 text-slate-700 hover:bg-slate-50"
          }
        >
          All Notifications ({notifications.length})
        </Button>
        <Button
          variant={filter === "unread" ? "default" : "outline"}
          onClick={() => setFilter("unread")}
          className={
            filter === "unread"
              ? "bg-[#0055B7] hover:bg-[#002145] text-white"
              : "border-slate-300 text-slate-700 hover:bg-slate-50"
          }
        >
          Unread ({unreadCount})
        </Button>
      </div>

      {/* Notifications List */}
      {displayNotifications.length === 0 ? (
        <Card className="p-12 border-slate-200 text-center">
          <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center mx-auto mb-4">
            <Bell className="w-8 h-8 text-slate-400" />
          </div>
          <h3 className="text-slate-900 mb-2">No notifications</h3>
          <p className="text-slate-600">You're all caught up!</p>
        </Card>
      ) : (
        <div className="space-y-3">
          {displayNotifications.map((notification) => (
            <Card
              key={notification.id}
              className={`p-4 border-slate-200 transition-all hover:shadow-md ${
                !notification.isRead
                  ? "bg-blue-50/50 border-l-4 border-l-[#0055B7]"
                  : ""
              }`}
            >
              <div className="flex gap-4">
                {/* Icon or Avatar */}
                {notification.userName ? (
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0055B7] to-[#002145] flex items-center justify-center text-white flex-shrink-0">
                    {notification.userInitials}
                  </div>
                ) : (
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${getNotificationColor(
                      notification.type
                    )}`}
                  >
                    {getNotificationIcon(notification.type)}
                  </div>
                )}

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4 mb-1">
                    <h4 className="text-slate-900">{notification.title}</h4>
                    {!notification.isRead && (
                      <div className="w-2 h-2 rounded-full bg-[#0055B7] flex-shrink-0 mt-2"></div>
                    )}
                  </div>
                  <p className="text-slate-600 mb-2">{notification.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-500">{notification.time}</p>
                    {!notification.isRead && (
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => handleMarkAsRead(notification.id)}
                        className="text-[#0055B7] hover:bg-blue-50"
                      >
                        Mark as read
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
