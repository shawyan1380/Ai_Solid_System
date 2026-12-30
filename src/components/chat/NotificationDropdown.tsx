"use client";

import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import {
  NotificationItem,
  useNotificationStore,
} from "@/features/notifications/notificationStore";
import {
  Notification,
  TickCircle,
  CloseCircle,
  Trash,
  Flash,
  ShieldSecurity,
  Cpu,
  InfoCircle,
} from "iconsax-react";

interface NotificationDropdownProps {
  onClose: () => void;
}

type FilterTab = "all" | "unread" | "model" | "system";

export function NotificationDropdown({ onClose }: NotificationDropdownProps) {
  const { i18n } = useTranslation();
  const isFa = (i18n.language || "fa").startsWith("fa");
  const [activeTab, setActiveTab] = useState<FilterTab>("all");

  const {
    notifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    clearAll,
    resetDefaultNotifications,
  } = useNotificationStore();

  const unreadCount = notifications.filter((n) => !n.read).length;

  const filteredNotifications = notifications.filter((item) => {
    if (activeTab === "unread") return !item.read;
    if (activeTab === "model") return item.type === "model";
    if (activeTab === "system") return item.type === "system" || item.type === "security";
    return true;
  });

  const getCategoryIcon = (type: NotificationItem["type"]) => {
    switch (type) {
      case "model":
        return <Cpu size="18" color="#a855f7" variant="Bold" />;
      case "token":
        return <Flash size="18" color="#f59e0b" variant="Bold" />;
      case "security":
        return <ShieldSecurity size="18" color="#10b981" variant="Bold" />;
      case "system":
      default:
        return <InfoCircle size="18" color="#6366f1" variant="Bold" />;
    }
  };

  const getCategoryThemeClass = (type: NotificationItem["type"]) => {
    switch (type) {
      case "model":
        return "theme-model";
      case "token":
        return "theme-token";
      case "security":
        return "theme-security";
      case "system":
      default:
        return "theme-system";
    }
  };

  return (
    <div
      className="notification-dropdown-panel"
      dir={isFa ? "rtl" : "ltr"}
      onClick={(e) => e.stopPropagation()}
    >
      {/* Top Header */}
      <div className="notif-header">
        <div className="notif-header-title-wrap">
          <div className="notif-bell-icon-glow">
            <Notification size="18" color="#818cf8" variant="Bold" />
          </div>
          <span className="notif-title-text">
            {isFa ? "مرکز اعلان‌ها" : "Notifications"}
          </span>
          {unreadCount > 0 && (
            <span className="notif-unread-pill">
              {isFa ? `${unreadCount} جدید` : `${unreadCount} New`}
            </span>
          )}
        </div>

        <div className="notif-header-actions">
          {unreadCount > 0 && (
            <button
              type="button"
              className="notif-icon-action-btn"
              onClick={markAllAsRead}
              title={isFa ? "علامت‌گذاری همه به عنوان خوانده‌شده" : "Mark all as read"}
            >
              <TickCircle size="16" color="#34d399" variant="Linear" />
              <span className="notif-action-label">
                {isFa ? "خواندن همه" : "Mark all read"}
              </span>
            </button>
          )}

          <button
            type="button"
            className="notif-close-btn"
            onClick={onClose}
            aria-label="Close notifications"
          >
            <CloseCircle size="18" color="currentColor" variant="Linear" />
          </button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="notif-filter-tabs">
        <button
          type="button"
          className={`notif-tab-chip ${activeTab === "all" ? "active" : ""}`}
          onClick={() => setActiveTab("all")}
        >
          {isFa ? "همه" : "All"} ({notifications.length})
        </button>
        <button
          type="button"
          className={`notif-tab-chip ${activeTab === "unread" ? "active" : ""}`}
          onClick={() => setActiveTab("unread")}
        >
          {isFa ? "خوانده‌نشده" : "Unread"} ({unreadCount})
        </button>
        <button
          type="button"
          className={`notif-tab-chip ${activeTab === "model" ? "active" : ""}`}
          onClick={() => setActiveTab("model")}
        >
          {isFa ? "مدل‌ها" : "Models"}
        </button>
        <button
          type="button"
          className={`notif-tab-chip ${activeTab === "system" ? "active" : ""}`}
          onClick={() => setActiveTab("system")}
        >
          {isFa ? "سیستم" : "System"}
        </button>
      </div>

      {/* Notification List */}
      <div className="notif-list-scroll">
        {filteredNotifications.length === 0 ? (
          <div className="notif-empty-state">
            <div className="empty-bell-icon">
              <Notification size="36" color="#64748b" variant="Bulk" />
            </div>
            <strong className="empty-title">
              {activeTab === "unread"
                ? isFa
                  ? "هیچ اعلان خوانده‌نشده‌ای ندارید"
                  : "No unread notifications"
                : isFa
                ? "اعلان جدیدی وجود ندارد"
                : "No notifications found"}
            </strong>
            <p className="empty-subtitle">
              {isFa
                ? "رویدادها، آپدیت‌های مدل و شارژ کیف پول اینجا نمایش داده می‌شوند."
                : "System updates, model releases, and bonuses will appear here."}
            </p>
            {notifications.length === 0 && (
              <button
                type="button"
                className="notif-restore-btn"
                onClick={resetDefaultNotifications}
              >
                {isFa ? "بازیابی اعلان‌های نمونه" : "Restore Sample Notifications"}
              </button>
            )}
          </div>
        ) : (
          filteredNotifications.map((item) => (
            <div
              key={item.id}
              className={`notif-item-card ${!item.read ? "is-unread" : "is-read"}`}
              onClick={() => markAsRead(item.id)}
            >
              {/* Category Icon */}
              <div className={`notif-item-icon-box ${getCategoryThemeClass(item.type)}`}>
                {getCategoryIcon(item.type)}
              </div>

              {/* Text Info */}
              <div className="notif-item-body">
                <div className="notif-item-title-row">
                  <h4 className="notif-item-title">
                    {isFa ? item.titleFa : item.titleEn}
                  </h4>
                  {!item.read && <span className="notif-unread-dot" title="خوانده‌نشده" />}
                </div>

                <p className="notif-item-desc">
                  {isFa ? item.descFa : item.descEn}
                </p>

                <div className="notif-item-meta">
                  <span className={`notif-tag-pill ${getCategoryThemeClass(item.type)}`}>
                    {isFa ? item.tagFa : item.tagEn}
                  </span>
                  <span className="notif-time-text">
                    {isFa ? item.timeFa : item.timeEn}
                  </span>

                  {item.actionUrl && (
                    <span className="notif-inline-action">
                      {isFa ? item.actionTextFa : item.actionTextEn} &rarr;
                    </span>
                  )}
                </div>
              </div>

              {/* Single Delete Action */}
              <button
                type="button"
                className="notif-delete-single-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteNotification(item.id);
                }}
                title={isFa ? "حذف این اعلان" : "Dismiss"}
              >
                <Trash size="13" color="currentColor" variant="Linear" />
              </button>
            </div>
          ))
        )}
      </div>

      {/* Footer */}
      {notifications.length > 0 && (
        <div className="notif-footer">
          <button
            type="button"
            className="notif-clear-all-btn"
            onClick={clearAll}
          >
            <Trash size="14" color="currentColor" variant="Linear" />
            <span>{isFa ? "پاکسازی همه اعلان‌ها" : "Clear all notifications"}</span>
          </button>
        </div>
      )}
    </div>
  );
}
