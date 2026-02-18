import React from "react";

export default function Notification({ notification }) {
  if (!notification) return null;
  return (
    <div
      style={{
        position: "fixed",
        top: "20px",
        left: "50%",
        transform: "translateX(-50%)",
        background: notification.type === "error" ? "#c0392b" : "#27ae60",
        color: "#fff",
        padding: "10px 24px",
        borderRadius: "100px",
        fontSize: "14px",
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 500,
        zIndex: 9999,
        boxShadow: "0 4px 20px rgba(0,0,0,0.4)",
        animation: "notifIn 0.3s ease",
        whiteSpace: "nowrap",
      }}
    >
      {notification.msg}
    </div>
  );
}
